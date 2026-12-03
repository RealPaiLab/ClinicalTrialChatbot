import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, Navigate, useNavigate } from 'react-router';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import AuthPanel from '@/components/auth/AuthPanel/AuthPanel';
import BrandTitle from '@/components/layout/BrandTitle/BrandTitle';
import CamilleIcon from '@/components/layout/CamilleIcon/CamilleIcon';
import CornerMark from '@/components/layout/CornerMark/CornerMark';
import OicrLogo from '@/components/layout/OicrLogo/OicrLogo';
import { AGENT_NAME } from '@/constants/chat';
import { useSession } from '@/services/auth';
import { useAppStore } from '@/store/appStore';

function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: session } = useSession();
  const chooseAnonymous = useAppStore((state) => state.chooseAnonymous);

  if (session && !session.user.isAnonymous) return <Navigate to="/" replace />;

  return (
    <main className="bg-background grain flex min-h-dvh items-center justify-center p-4">
      <section className="bg-card border-border relative isolate flex w-full max-w-md flex-col overflow-hidden rounded-xl border p-5 shadow-xl sm:p-6">
        <CornerMark className="top-0 right-0" />
        <CornerMark className="bottom-0 left-0 rotate-180" />

        <header className="flex items-center gap-2 pb-3 sm:gap-3">
          <OicrLogo className="h-9 sm:h-11" />
          <span aria-hidden className="bg-border h-8 w-px shrink-0" />
          <div className="group flex min-w-0 items-center gap-2">
            <CamilleIcon className="h-8 sm:h-10" />
            <BrandTitle />
          </div>
        </header>
        <Separator />

        <div className="flex flex-col gap-1.5 pt-6 pb-5">
          <h1 className="text-subhead font-display leading-snug">
            {t('auth.title', { agent: AGENT_NAME })}
          </h1>
          <p className="text-muted-foreground text-sm">
            {t('auth.description', { agent: AGENT_NAME })}
          </p>
        </div>

        <AuthPanel onSuccess={() => navigate('/', { replace: true })} />

        <Separator className="mt-6" />
        <Button variant="ghost" className="text-muted-foreground mt-3 self-start" asChild>
          <Link to="/" onClick={chooseAnonymous}>
            <ArrowLeft data-icon="inline-start" />
            {t('auth.continueAnonymously')}
          </Link>
        </Button>
      </section>
    </main>
  );
}

export default LoginPage;
