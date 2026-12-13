import useAuthStore from '#store/auth';
import React from 'react';
import { Loader2 } from 'lucide-react';

/**
 * Higher-Order Component that protects an admin view behind authenticated
 * admin session state and renders LoginComponent when unauthenticated.
 */
const withAdminAuth = (ProtectedComponent, LoginComponent) => {
  const ProtectedView = ProtectedComponent;
  const LoginView = LoginComponent;

  const AuthGuarded = (props) => {
    const { user, isAuthenticated, isCheckingAuth, logout } = useAuthStore();

    if (isCheckingAuth) {
      return (
        <div className="flex flex-col items-center justify-center p-12 bg-white dark:bg-[#1c1c1e] text-gray-600 dark:text-neutral-300 gap-3">
          <Loader2 className="size-6 animate-spin text-blue-500" />
          <p className="text-sm font-medium">Verifying admin session...</p>
        </div>
      );
    }

    if (!isAuthenticated || user?.role !== 'ADMIN') {
      return <LoginView {...props} />;
    }

    return <ProtectedView {...props} user={user} onLogout={logout} />;
  };

  AuthGuarded.displayName = `withAdminAuth(${ProtectedView.displayName || ProtectedView.name || 'Component'
    })`;

  return AuthGuarded;
};

export default withAdminAuth;
