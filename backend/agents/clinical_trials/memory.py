"""Rendering the conversation scratchpad into the agent's instructions."""

from __future__ import annotations

from schemas.memory import ConversationMemory

_MEMORY_HEADER = """\
# Your notes on this patient

Facts you recorded earlier in this conversation, oldest first, with the turn they \
came from. Treat them as things the patient has already told you: never ask again \
for anything here. Where two notes conflict, the LATER one is current. If the \
patient's newest message contradicts a note, the message wins and you record the \
correction."""


_SUMMARY_HEADER = """\
# Earlier in this conversation

The older turns of this conversation were condensed into the summary below; only the \
most recent turns follow in full. Treat it as things already said: do not ask again \
for anything here, and cite a trial from it only after fetching it again this turn."""


def render_summary(memory: ConversationMemory) -> str | None:
    """Render the condensed earlier turns, or None while nothing was condensed."""
    if not memory.summary:
        return None
    return "\n\n".join([_SUMMARY_HEADER, memory.summary])


def render_title_lock(memory: ConversationMemory) -> str | None:
    """Tell the agent the title is already set, so it stops producing one."""
    if memory.title is None:
        return None
    return (
        f'This conversation already has its title ("{memory.title}"). '
        "Leave `conversation_title` null."
    )


def render_memory(memory: ConversationMemory) -> str | None:
    """Render the scratchpad as an instruction block, or None while it is empty."""
    if not memory.notes:
        return None
    lines = [
        f"{i}. (turn {note.turn}) {note.text}"
        for i, note in enumerate(memory.notes, start=1)
    ]
    return "\n\n".join([_MEMORY_HEADER, "\n".join(lines)])
