"""Who is making a request: a Better Auth user, anonymous visitors included."""

from __future__ import annotations

from pydantic import BaseModel


class Viewer(BaseModel, frozen=True):
    """The caller's auth user; every visitor has one, anonymous or signed in."""

    user_id: str
    is_anonymous: bool = False

    def conversation_id(self, session_id: str) -> str:
        """Scope a client session id to this user, so ids never cross users."""
        return f"{self.user_id}:{session_id}"
