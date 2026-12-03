import { LogOut, UserRound, UserRoundCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import ActionTooltip from '@/components/common/ActionTooltip/ActionTooltip';
import { LOGIN_PATH } from '@/constants/auth';
import { signOut, useSession } from '@/services/auth';

/** Header account control: a sign-in button when signed out, an account menu when signed in. */
function AccountMenu() {
  const { t } = useTranslation();
  const { data: session } = useSession();

  if (!session || session.user.isAnonymous) {
    return (
      <ActionTooltip label={t('auth.signIn')}>
        <Button variant="action" size="icon" aria-label={t('auth.signIn')} asChild>
          <Link to={LOGIN_PATH}>
            <UserRound />
          </Link>
        </Button>
      </ActionTooltip>
    );
  }

  return (
    <DropdownMenu>
      <ActionTooltip label={t('auth.account')}>
        <DropdownMenuTrigger asChild>
          <Button variant="action" size="icon" aria-label={t('auth.account')}>
            <UserRoundCheck />
          </Button>
        </DropdownMenuTrigger>
      </ActionTooltip>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel className="flex flex-col gap-0.5">
          <span className="truncate">{session.user.name}</span>
          <span className="text-muted-foreground truncate text-xs font-normal">
            {session.user.email}
          </span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => void signOut()}>
          <LogOut />
          {t('auth.signOut')}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default AccountMenu;
