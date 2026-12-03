import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { TabsTrigger } from '@/components/ui/tabs';
import type { AuthMode } from '@/constants/auth';

interface ModeTabProps {
  value: AuthMode;
  active: AuthMode;
  children: ReactNode;
}

const PILL_TRANSITION = { type: 'spring', bounce: 0.15, duration: 0.35 } as const;

/** A tab whose selected background is one pill that slides between the tabs. */
function ModeTab({ value, active, children }: ModeTabProps) {
  return (
    <TabsTrigger
      value={value}
      className="isolate data-active:bg-transparent group-data-[variant=default]/tabs-list:data-active:shadow-none dark:data-active:border-transparent dark:data-active:bg-transparent"
    >
      {value === active && (
        <motion.span
          layoutId="auth-mode-pill"
          transition={PILL_TRANSITION}
          className="bg-background dark:border-input dark:bg-input/30 absolute inset-0 -z-10 rounded-md border border-transparent shadow-sm"
        />
      )}
      {children}
    </TabsTrigger>
  );
}

export default ModeTab;
