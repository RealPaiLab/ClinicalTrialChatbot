import { useEffect, useEffectEvent } from 'react';
import { useSession } from '@/services/auth';
import { useAppStore } from '@/store/appStore';

/** Starts a fresh conversation when the session's user changes; a first session keeps the chat. */
export function useViewerReset(reset: () => void): void {
  const { data: session, isPending } = useSession();
  const userId = session?.user.id ?? null;
  const onViewerChange = useEffectEvent(() => reset());

  useEffect(() => {
    if (isPending) return;
    const { viewerId, setViewerId } = useAppStore.getState();
    if (viewerId && viewerId !== userId) onViewerChange();
    setViewerId(userId);
  }, [isPending, userId]);
}
