"""Per-route access policy; tests/test_access_policy.py enforces it on every route."""

from __future__ import annotations

from enum import StrEnum

ACCESS_KEY = "x-access"


class Access(StrEnum):
    PUBLIC = "public"
    AUTH_SESSION = "auth-session"
    # Requires an account (not anonymous) and serves only that caller's own data.
    SIGNED_IN = "signed-in"
    SHARED_SECRET = "shared-secret"
    DEV_ONLY = "dev-only"


def access(policy: Access) -> dict[str, str]:
    """Route `openapi_extra` that records who may call it."""
    return {ACCESS_KEY: policy.value}
