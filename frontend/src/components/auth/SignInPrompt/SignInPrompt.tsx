import { LogIn, UserRoundX } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { AGENT_NAME } from '@/constants/chat';

interface SignInPromptProps {
  open: boolean;
  onSignIn: () => void;
  onContinueAnonymously: () => void;
}

/** Asked once, on a signed-out visitor's first message: sign in, or keep chatting anonymously. */
function SignInPrompt({ open, onSignIn, onContinueAnonymously }: SignInPromptProps) {
  const { t } = useTranslation();

  return (
    <Dialog open={open}>
      <DialogContent
        className="gap-5 rounded-2xl p-6 shadow-xl sm:max-w-sm"
        showCloseButton={false}
        onEscapeKeyDown={(event) => event.preventDefault()}
        onInteractOutside={(event) => event.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle className="text-title font-display">{t('auth.prompt.title')}</DialogTitle>
          <DialogDescription>
            {t('auth.prompt.description', { agent: AGENT_NAME })}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex-col gap-2 sm:flex-col">
          <Button onClick={onSignIn}>
            <LogIn data-icon="inline-start" />
            {t('auth.signIn')}
          </Button>
          <Button variant="outline" onClick={onContinueAnonymously}>
            <UserRoundX data-icon="inline-start" />
            {t('auth.continueAnonymously')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default SignInPrompt;
