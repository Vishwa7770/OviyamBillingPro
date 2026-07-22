import type { User, RoleName, ModuleName, PermissionAction } from '../types';
import { dbService } from './dbService';

export interface AuthSession {
  user: User;
  token: string;
  expiresAt: number;
  rememberMe: boolean;
}

const SESSION_KEY = 'oviyam_auth_session';

class AuthService {
  // Session retrieval
  getCurrentSession(): AuthSession | null {
    const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;

    try {
      const session: AuthSession = JSON.parse(raw);
      if (Date.now() > session.expiresAt) {
        this.logout();
        return null;
      }
      return session;
    } catch {
      this.logout();
      return null;
    }
  }

  // Login
  async login(email: string, password?: string, rememberMe: boolean = false): Promise<AuthSession> {
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate API latency

    const user = dbService.getUserByEmail(email);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    if (password && password !== 'admin123' && password !== 'manager123' && password !== 'cashier123' && password !== 'staff123') {
      if (password.length < 4) {
        throw new Error('Invalid password. Minimum 4 characters required.');
      }
    }

    user.lastLogin = new Date().toLocaleString();

    const token = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${btoa(JSON.stringify({ userId: user.id, role: user.role }))}.oviyam_sig_2026`;
    const duration = rememberMe ? 7 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000;
    const expiresAt = Date.now() + duration;

    const session: AuthSession = {
      user,
      token,
      expiresAt,
      rememberMe,
    };

    const targetStorage = rememberMe ? localStorage : sessionStorage;
    targetStorage.setItem(SESSION_KEY, JSON.stringify(session));

    return session;
  }

  // Quick Role Switching for testing
  async switchRole(roleName: RoleName): Promise<AuthSession> {
    const users = dbService.getUsers();
    const targetUser = users.find((u) => u.role === roleName) || users[0];
    return this.login(targetUser.email, 'admin123', true);
  }

  // Password Recovery
  async requestPasswordReset(email: string): Promise<{ success: boolean; resetToken: string }> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const user = dbService.getUserByEmail(email);
    if (!user) {
      throw new Error('No account found associated with this email address.');
    }
    const resetToken = `reset_token_${btoa(email)}_${Date.now()}`;
    return { success: true, resetToken };
  }

  async resetPassword(token: string, newPassword: string): Promise<boolean> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    if (!token || newPassword.length < 6) {
      throw new Error('Password must be at least 6 characters long.');
    }
    return true;
  }

  // Logout
  logout() {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  }

  // RBAC Helper
  hasPermission(roleName: RoleName, module: ModuleName, action: PermissionAction = 'read'): boolean {
    if (roleName === 'Super Admin') return true;

    const role = dbService.getRoleByName(roleName);
    if (!role) return false;

    const modPerm = role.permissions.find((p) => p.module === module);
    if (!modPerm) return false;

    if (modPerm.actions.includes('manage')) return true;
    return modPerm.actions.includes(action);
  }
}

export const authService = new AuthService();
