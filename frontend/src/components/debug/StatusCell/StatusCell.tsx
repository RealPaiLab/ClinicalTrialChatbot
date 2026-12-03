import StatusLabel from '@/components/trial/StatusLabel/StatusLabel';
import { deriveTrialStatus } from '@/lib/trial';
import type { Trial } from '@/types/trial';

interface StatusCellProps {
  trial: Trial;
}

function StatusCell({ trial }: StatusCellProps) {
  const status = deriveTrialStatus(trial);
  if (status) return <StatusLabel status={status} className="text-xs" />;
  const raw = trial.sites[0]?.state;
  return <span className="text-muted-foreground text-xs">{raw ?? '—'}</span>;
}

export default StatusCell;
