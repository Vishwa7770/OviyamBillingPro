import React, { createContext, useContext, useEffect, useState } from 'react';
import type { User, RoleName, ModuleName, PermissionAction } from '../types';
import type { AuthSession } from '../services/authService';
import { authService } from '../services/authService';

interface AuthContextType {
  user: User | null;
  session: AuthSession | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password?: string, rememberMe?: boolean) => Promise<void>;
  switchRole: (role: RoleName) => Promise<void>;
  logout: () => void;
  hasPermission: (module: ModuleName, action?: PermissionAction) => boolean;
  requestPasswordReset: (email: string) => Promise<{ success: boolean; resetToken: string }>;
  resetPassword: (token: string, newPassword: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const current = authService.getCurrentSession();
    if (current) {
      setSession(current);
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password?: string, rememberMe: boolean = false) => {
    setIsLoading(true);
    try {
      const newSession = await authService.login(email, password, rememberMe);
      setSession(newSession);
    } finally {
      setIsLoading(false);
    }
  };

  const switchRole = async (roleName: RoleName) => {
    setIsLoading(true);
    try {
      const newSession = await authService.switchRole(roleName);
      setSession(newSession);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    authService.logout();
    setSession(null);
  };

  const hasPermission = (module: ModuleName, action: PermissionAction = 'read'): boolean => {
    if (!session || !session.user) return false;
    return authService.hasPermission(session.user.role, module, action);
  };

  const requestPasswordReset = (email: string) => {
    return authService.requestPasswordReset(email);
  };

  const resetPassword = (token: string, newPassword: string) => {
    return authService.resetPassword(token, newPassword);
  };

  return (
    <AuthContext.Provider
      value={{
        user: session?.user || null,
        session,
        isAuthenticated: !!session,
        isLoading,
        login,
        switchRole,
        logout,
        hasPermission,
        requestPasswordReset,
        resetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
