import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import useMeasure from 'react-use-measure';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList } from '@/components/ui/tabs';
import AuthForm from '@/components/auth/AuthForm/AuthForm';
import ModeTab from '@/components/auth/ModeTab/ModeTab';
import SocialButtons from '@/components/auth/SocialButtons/SocialButtons';
import { AUTH_MODE, type AuthMode } from '@/constants/auth';

interface AuthPanelProps {
  onSuccess: () => void;
}

const FORM_TRANSITION = { duration: 0.2, ease: 'easeOut' } as const;
const SLIDE_PX = 16;

/** Sign in / create account tabs, then the third-party providers. */
function AuthPanel({ onSuccess }: AuthPanelProps) {
  const { t } = useTranslation();
  const [mode, setMode] = useState<AuthMode>(AUTH_MODE.signIn);
  const [measureRef, bounds] = useMeasure();
  const slideFrom = mode === AUTH_MODE.signUp ? SLIDE_PX : -SLIDE_PX;

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-col gap-5">
        <Tabs value={mode} onValueChange={(value) => setMode(value as AuthMode)} className="gap-4">
          <TabsList className="w-full">
            <ModeTab value={AUTH_MODE.signIn} active={mode}>
              {t('auth.signIn')}
            </ModeTab>
            <ModeTab value={AUTH_MODE.signUp} active={mode}>
              {t('auth.createAccount')}
            </ModeTab>
          </TabsList>
          <motion.div
            className="-m-1 overflow-hidden"
            animate={bounds.height ? { height: bounds.height } : undefined}
            transition={FORM_TRANSITION}
          >
            <div ref={measureRef} className="relative p-1">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={mode}
                  initial={{ opacity: 0, x: slideFrom }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={FORM_TRANSITION}
                >
                  <TabsContent value={mode} forceMount>
                    <AuthForm mode={mode} onSuccess={onSuccess} />
                  </TabsContent>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </Tabs>
        <div className="text-muted-foreground flex items-center gap-3 text-xs">
          <Separator className="flex-1" />
          {t('auth.or')}
          <Separator className="flex-1" />
        </div>
        <SocialButtons />
      </div>
    </MotionConfig>
  );
}

export default AuthPanel;
