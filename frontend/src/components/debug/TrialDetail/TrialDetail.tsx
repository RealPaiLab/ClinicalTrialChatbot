import { MessageResponse } from '@/components/ai-elements/message';
import SitesList from '@/components/debug/SitesList/SitesList';
import TrialCriteria from '@/components/summary/TrialCriteria/TrialCriteria';
import TrialFacts from '@/components/summary/TrialFacts/TrialFacts';
import type { Trial } from '@/types/trial';

interface TrialDetailProps {
  trial: Trial;
}

function TrialDetail({ trial }: TrialDetailProps) {
  return (
    <div className="bg-muted/30 flex flex-col gap-5 p-4 break-words whitespace-normal">
      <TrialFacts trial={trial} />
      {trial.descriptionEn && (
        <MessageResponse className="text-muted-foreground text-sm leading-relaxed">
          {trial.descriptionEn}
        </MessageResponse>
      )}
      <TrialCriteria trial={trial} />
      {trial.sites.length > 0 && <SitesList trial={trial} />}
    </div>
  );
}

export default TrialDetail;
