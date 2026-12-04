"""Resolves a Better Auth session cookie by asking the auth service."""

from __future__ import annotations

import httpx2
from pydantic import BaseModel, Field, ValidationError

from core.logger import get_logger
from schemas.viewer import Viewer

logger = get_logger(__name__)

SESSION_COOKIE_NAMES = (
    "better-auth.session_token",
    "__Secure-better-auth.session_token",
)
_SESSION_PATH = "/api/auth/get-session"


class _SessionUser(BaseModel):
    id: str
    is_anonymous: bool | None = Field(default=None, alias="isAnonymous")


class _SessionPayload(BaseModel):
    user: _SessionUser


class AuthSessionRepository:
    """Forwards the caller's cookies to the auth service; any failure means none."""

    def __init__(self, client: httpx2.AsyncClient) -> None:
        self._client = client

    async def viewer_for(self, cookie_header: str) -> Viewer | None:
        try:
            response = await self._client.get(
                _SESSION_PATH, headers={"cookie": cookie_header}
            )
            response.raise_for_status()
        except httpx2.HTTPError as exc:
            logger.warning("Auth session lookup failed: %s", exc)
            return None
        if response.content in (b"", b"null"):
            return None
        try:
            user = _SessionPayload.model_validate_json(response.content).user
        except ValidationError:
            logger.warning("Auth session lookup returned an unexpected payload")
            return None
        return Viewer(user_id=user.id, is_anonymous=bool(user.is_anonymous))

    async def aclose(self) -> None:
        await self._client.aclose()
