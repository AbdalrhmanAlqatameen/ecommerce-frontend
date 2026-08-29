import { createContext, useCallback, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { demoUsers, findUserByCredentials, findUserByEmail } from '../data/users.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useLocalStorage('ecommerce_session', null);
  // registeredUsers holds accounts created via the Register page for this browser only.
  const [registeredUsers, setRegisteredUsers] = useLocalStorage('ecommerce_registered_users', []);

  const login = useCallback(
    (email, password) => {
      const account =
        findUserByCredentials(email, password) ||
        registeredUsers.find(
          (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
        );
      if (!account) {
        return { success: false, message: 'Incorrect email or password.' };
      }
      const { password: _pw, ...safeUser } = account;
      setSession(safeUser);
      return { success: true, user: safeUser };
    },
    [registeredUsers, setSession]
  );

  const register = useCallback(
    ({ fullName, email, phone, password }) => {
      const exists = findUserByEmail(email) || registeredUsers.find((u) => u.email === email);
      if (exists) {
        return { success: false, message: 'An account with this email already exists.' };
      }
      const newUser = {
        id: `u${Date.now()}`,
        role: 'customer',
        fullName,
        email,
        phone,
        password,
      };
      setRegisteredUsers((current) => [...current, newUser]);
      return { success: true };
    },
    [registeredUsers, setRegisteredUsers]
  );

  const logout = useCallback(() => setSession(null), [setSession]);

  const updateProfile = useCallback(
    (updates) => {
      setSession((current) => (current ? { ...current, ...updates } : current));
    },
    [setSession]
  );

  const value = useMemo(
    () => ({
      user: session,
      isAuthenticated: Boolean(session),
      isAdmin: session?.role === 'admin',
      login,
      register,
      logout,
      updateProfile,
      demoAccounts: demoUsers.map((u) => ({ role: u.role, email: u.email, password: u.password })),
    }),
    [session, login, register, logout, updateProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
