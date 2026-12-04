from __future__ import annotations

from functools import lru_cache, partial
from typing import Annotated

import httpx2
from fastapi import Depends, HTTPException, Request, status

from core.config import get_settings
from core.conversation_store import get_durable_conversation_store
from core.database import ReadOnlySessionFactory, create_isolated_session_factory
from core.embeddings import get_embedder
from core.http_retry import get_retrying_client
from core.kv.factory import get_key_value_store
from core.redis import get_redis_client
from repository.auth_session_repository import (
    SESSION_COOKIE_NAMES,
    AuthSessionRepository,
)
from repository.conversation.repository import ConversationRepository
from repository.translation.cache import TranslationCache
from repository.translation.factory import get_translation_provider
from schemas.viewer import Viewer
from services.chat_service import ChatService
from services.conversation_compaction_service import ConversationCompactionService
from services.conversation_history_service import ConversationHistoryService
from services.conversation_service import ConversationService
from services.data_freshness_service import DataFreshnessService
from services.translation_service import TranslationService
from services.trial_search_service import TrialSearchService
from services.turnstile_service import TurnstileService
from services.vocabulary_service import VocabularyService


@lru_cache
def get_vocabulary_service() -> VocabularyService:
    return VocabularyService(ReadOnlySessionFactory)


@lru_cache
def get_data_freshness_service() -> DataFreshnessService:
    return DataFreshnessService(ReadOnlySessionFactory)


@lru_cache
def get_conversation_repository() -> ConversationRepository:
    return ConversationRepository(
        get_key_value_store(), ttl_seconds=get_settings().conversation_ttl_seconds
    )


@lru_cache
def get_conversation_service() -> ConversationService:
    return ConversationService(
        get_conversation_repository(), get_durable_conversation_store()
    )


def get_conversation_history_service() -> ConversationHistoryService:
    return ConversationHistoryService(get_conversation_service(), get_trial_search())


@lru_cache
def get_auth_session_repository() -> AuthSessionRepository:
    settings = get_settings()
    return AuthSessionRepository(
        httpx2.AsyncClient(
            base_url=settings.auth_service_url,
            timeout=settings.auth_session_timeout_seconds,
        )
    )


async def aclose_auth_session_repository() -> None:
    """Close the auth service client (call on app shutdown). No-op if never built."""
    if get_auth_session_repository.cache_info().currsize:
        await get_auth_session_repository().aclose()
        get_auth_session_repository.cache_clear()


async def get_viewer(
    request: Request,
    sessions: Annotated[AuthSessionRepository, Depends(get_auth_session_repository)],
) -> Viewer:
    """The caller's auth session (anonymous ones included); 401 without one."""
    has_cookie = any(name in request.cookies for name in SESSION_COOKIE_NAMES)
    viewer = (
        await sessions.viewer_for(request.headers.get("cookie", ""))
        if has_cookie
        else None
    )
    if viewer is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED)
    return viewer


async def get_signed_in_viewer(
    viewer: Annotated[Viewer, Depends(get_viewer)],
) -> Viewer:
    """The caller, or 401 unless they signed in with an account."""
    if viewer.is_anonymous:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED)
    return viewer


@lru_cache
def get_chat_service() -> ChatService:
    settings = get_settings()
    return ChatService(
        get_conversation_service(),
        trial_search=get_trial_search(),
        vocabulary=get_vocabulary_service(),
        compaction=ConversationCompactionService(
            token_threshold=settings.compaction_token_threshold,
            keep_turns=settings.compaction_keep_turns,
        ),
    )


@lru_cache
def get_turnstile_service() -> TurnstileService:
    settings = get_settings()
    return TurnstileService(
        enabled=settings.is_production and bool(settings.turnstile_secret_key),
        secret_key=settings.turnstile_secret_key,
        client=get_retrying_client(),
        ttl_seconds=settings.turnstile_verify_ttl_seconds,
    )


@lru_cache
def get_translation_service() -> TranslationService:
    settings = get_settings()
    return TranslationService(
        get_trial_search(),
        provider_factory=get_translation_provider,
        cache=TranslationCache(
            get_redis_client(),
            ttl_seconds=settings.translation_cache_ttl_seconds,
        ),
    )


async def aclose_translation_provider() -> None:
    """Close the provider transport (call on app shutdown). No-op if never built."""
    if get_translation_provider.cache_info().currsize:
        await get_translation_provider().aclose()
        get_translation_provider.cache_clear()


def get_trial_search() -> TrialSearchService:
    return TrialSearchService(ReadOnlySessionFactory, embedder=get_embedder())


def get_isolated_trial_search() -> TrialSearchService:
    """Trial search on a private pool, for callers running in their own event loop."""
    return TrialSearchService(
        create_isolated_session_factory(), embedder=get_embedder()
    )


def get_isolated_vocabulary_service() -> VocabularyService:
    """Vocabulary on a private pool, for callers running in their own event loop."""
    return VocabularyService(create_isolated_session_factory())


def get_debug_trial_search() -> TrialSearchService:
    return TrialSearchService(
        ReadOnlySessionFactory,
        embedder=get_embedder(instrument=False),
        embedder_for=partial(get_embedder, instrument=False),
    )
