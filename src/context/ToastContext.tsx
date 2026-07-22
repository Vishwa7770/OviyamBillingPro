import React, { createContext, useContext, useState, useCallback } from 'react';
import type { ToastMessage } from '../components/common/Toast';
import { ToastContainer } from '../components/common/Toast';

interface ToastContextType {
  showToast: (title: string, message: string, type?: 'success' | 'warning' | 'danger' | 'info') => void;
  success: (title: string, message?: string) => void;
  error: (title: string, message?: string) => void;
  warning: (title: string, message?: string) => void;
  info: (title: string, message?: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (title: string, message: string = '', type: 'success' | 'warning' | 'danger' | 'info' = 'info') => {
      const id = `toast_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
      setToasts((prev) => [...prev, { id, title, message, type }]);

      setTimeout(() => {
        removeToast(id);
      }, 4000);
    },
    [removeToast]
  );

  const success = useCallback((title: string, message?: string) => showToast(title, message || '', 'success'), [showToast]);
  const error = useCallback((title: string, message?: string) => showToast(title, message || '', 'danger'), [showToast]);
  const warning = useCallback((title: string, message?: string) => showToast(title, message || '', 'warning'), [showToast]);
  const info = useCallback((title: string, message?: string) => showToast(title, message || '', 'info'), [showToast]);

  return (
    <ToastContext.Provider value={{ showToast, success, error, warning, info }}>
      {children}
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within ToastProvider');
  return context;
};
