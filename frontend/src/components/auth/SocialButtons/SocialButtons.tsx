import type { IconType } from 'react-icons';
import { FaGoogle, FaMicrosoft } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const PROVIDERS: readonly { id: string; label: string; Icon: IconType }[] = [
  { id: 'google', label: 'Google', Icon: FaGoogle },
  { id: 'microsoft', label: 'Microsoft', Icon: FaMicrosoft },
];

/** Third-party sign-in placeholders until the providers are wired in the auth service. */
function SocialButtons() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-2">
      {PROVIDERS.map(({ id, label, Icon }) => (
        <Button key={id} type="button" variant="outline" disabled className="justify-start gap-3">
          <Icon aria-hidden data-icon="inline-start" />
          {t('auth.continueWith', { provider: label })}
          <Badge variant="secondary" className="ml-auto">
            {t('auth.comingSoon')}
          </Badge>
        </Button>
      ))}
    </div>
  );
}

export default SocialButtons;
