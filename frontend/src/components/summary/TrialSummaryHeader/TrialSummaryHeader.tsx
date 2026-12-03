import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import ActionTooltip from '@/components/common/ActionTooltip/ActionTooltip';
import TrialSummaryActions, {
  type TrialSummaryActionsProps,
} from '@/components/summary/TrialSummaryActions/TrialSummaryActions';
import TrialTitle from '@/components/summary/TrialTitle/TrialTitle';
import { useAppLanguage } from '@/hooks/useAppLanguage';
import { publicTrialId, trialFullTitle } from '@/lib/trial';

interface TrialSummaryHeaderProps extends Omit<TrialSummaryActionsProps, 'labelled'> {
  onClose: () => void;
  /** Leaves the actions out, for layouts that render them as a separate bar. */
  hideActions?: boolean;
}

function TrialSummaryHeader({ onClose, hideActions, ...actions }: TrialSummaryHeaderProps) {
  const { t } = useTranslation();
  const { language } = useAppLanguage();
  const { trial } = actions;
  const title = trialFullTitle(trial);
  const id = publicTrialId(trial);

  return (
    <div className="border-border flex items-start justify-between gap-3 border-b p-4">
      <div className="flex min-w-0 flex-col gap-1">
        {id && <span className="text-eyebrow text-primary font-mono">{id}</span>}
        <TrialTitle key={title} title={title} lang={language} />
      </div>
      <div className="flex shrink-0 items-center gap-1">
        {!hideActions && <TrialSummaryActions {...actions} />}
        <ActionTooltip label={t('summary.close')}>
          <Button variant="action" size="icon" aria-label={t('summary.close')} onClick={onClose}>
            <X />
          </Button>
        </ActionTooltip>
      </div>
    </div>
  );
}

export default TrialSummaryHeader;
