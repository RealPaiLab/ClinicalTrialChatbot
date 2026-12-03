import { Badge } from '@/components/ui/badge';
import { uniqueCancerTypes } from '@/lib/trial';
import type { Trial } from '@/types/trial';

interface CancerTypesCellProps {
  trial: Trial;
}

function CancerTypesCell({ trial }: CancerTypesCellProps) {
  const types = uniqueCancerTypes(trial);
  if (types.length === 0) return <span className="text-muted-foreground">—</span>;
  const shown = types.slice(0, 2);
  return (
    <div className="flex flex-wrap gap-1">
      {shown.map((type) => (
        <Badge key={type} variant="secondary" className="max-w-[10rem] truncate">
          {type}
        </Badge>
      ))}
      {types.length > shown.length && (
        <Badge variant="outline">+{types.length - shown.length}</Badge>
      )}
    </div>
  );
}

export default CancerTypesCell;
