from __future__ import annotations

from functools import lru_cache

import httpx2
from pydantic_ai.retries import (
    AsyncHTTPX2TenacityTransport,
    RetryConfig,
    wait_retry_after,
)
from tenacity import retry_if_exception, stop_after_attempt, wait_exponential

from core.config import get_settings

_RETRYABLE_STATUS = {408, 429, 502, 503, 504}
_RETRYABLE_NETWORK = (
    httpx2.TimeoutException,
    httpx2.ConnectError,
    httpx2.ReadError,
    httpx2.RemoteProtocolError,
)


def _should_retry(exc: BaseException) -> bool:
    if isinstance(exc, httpx2.HTTPStatusError):
        return exc.response.status_code in _RETRYABLE_STATUS
    return isinstance(exc, _RETRYABLE_NETWORK)


def build_retrying_client(
    *,
    max_retries: int,
    max_wait: float,
    read_timeout: float,
    wrapped: httpx2.AsyncBaseTransport | None = None,
) -> httpx2.AsyncClient:
    """An httpx2.AsyncClient that retries transient failures with backoff."""
    transport = AsyncHTTPX2TenacityTransport(
        config=RetryConfig(
            retry=retry_if_exception(_should_retry),
            wait=wait_retry_after(
                fallback_strategy=wait_exponential(multiplier=1, max=max_wait),
                max_wait=max_wait,
            ),
            stop=stop_after_attempt(max_retries + 1),
            reraise=True,
        ),
        wrapped=wrapped,
        validate_response=lambda response: response.raise_for_status(),
    )
    return httpx2.AsyncClient(
        transport=transport,
        timeout=httpx2.Timeout(read_timeout, connect=10.0),
    )


@lru_cache
def get_retrying_client() -> httpx2.AsyncClient:
    """Process-wide shared retrying client (injected into all model providers)."""
    settings = get_settings()
    return build_retrying_client(
        max_retries=settings.llm_max_retries,
        max_wait=settings.llm_retry_max_wait,
        read_timeout=settings.llm_request_timeout,
    )


async def aclose_retrying_client() -> None:
    """Close the shared client (call on app shutdown). No-op if never created."""
    if get_retrying_client.cache_info().currsize:
        await get_retrying_client().aclose()
        get_retrying_client.cache_clear()
