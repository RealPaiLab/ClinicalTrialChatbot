import { Badge } from '@/components/ui/badge';
import StatusLabel from '@/components/trial/StatusLabel/StatusLabel';
import { normalizeStatus } from '@/lib/trial';

interface SiteStatusBadgeProps {
  state: string;
}

function SiteStatusBadge({ state }: SiteStatusBadgeProps) {
  const status = normalizeStatus(state);
  return (
    <Badge variant="secondary" className="gap-1.5">
      {status ? (
        <StatusLabel status={status} />
      ) : (
        <>
          <span className="bg-muted-foreground size-2 rounded-full" />
          {state}
        </>
      )}
    </Badge>
  );
}

export default SiteStatusBadge;
