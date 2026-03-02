import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from './ui/button';
import { LogIn, LogOut, Shield, Zap } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import { usePageName } from '../hooks/useQueries';

interface HeaderProps {
  showAdminPanel: boolean;
  automationEnabled?: boolean;
}

export default function Header({ showAdminPanel, automationEnabled }: HeaderProps) {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const { data: pageName } = usePageName();

  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === 'logging-in';

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      queryClient.clear();
    } else {
      try {
        await login();
      } catch (error: any) {
        console.error('Login error:', error);
        if (error.message === 'User is already authenticated') {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  const displayName = pageName || 'Bitcoin Club';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/assets/generated/bitcoin-icon-transparent.dim_200x200.png"
            alt={displayName}
            className="w-10 h-10"
          />
          <h1 className="text-xl font-bold bg-gradient-to-r from-bitcoin-primary to-bitcoin-secondary bg-clip-text text-transparent">
            {displayName}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {automationEnabled && !showAdminPanel && (
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20">
              <Zap className="w-4 h-4 text-green-500 animate-pulse" />
              <span className="text-sm font-medium text-green-500">Auto Mode</span>
            </div>
          )}

          {showAdminPanel && (
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-bitcoin-primary/10 border border-bitcoin-primary/20">
              <Shield className="w-4 h-4 text-bitcoin-primary" />
              <span className="text-sm font-medium text-bitcoin-primary">Admin Mode</span>
            </div>
          )}

          <Button
            onClick={handleAuth}
            disabled={isLoggingIn}
            variant={isAuthenticated ? 'outline' : 'default'}
            className={isAuthenticated ? '' : 'bg-bitcoin-primary hover:bg-bitcoin-primary/90 text-white'}
          >
            {isLoggingIn ? (
              'Logging in...'
            ) : isAuthenticated ? (
              <>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4 mr-2" />
                Admin Login
              </>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
