import React, { FC, ReactNode, useEffect, useState, createContext, useContext } from 'react';
import { createPortal } from 'react-dom';
import { StyledToast, StyledToastContainer, StyledToastContent, StyledToastCloseButton } from './Toast.style';
import { ThemeColor } from '../../types';

type ToastType = 'success' | 'error' | 'warning' | 'info';

type ToastProps = {
  type?: ToastType;
  message: string;
  title?: string;
  duration?: number;
  onClose?: () => void;
  showCloseButton?: boolean;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'top-center' | 'bottom-center';
  className?: string;
  'data-testid'?: string;
};

type ToastContextType = {
  showToast: (toast: Omit<ToastProps, 'onClose'>) => void;
  hideToast: (id: string) => void;
  hideAllToasts: () => void;
};

type ToastProviderProps = {
  children: ReactNode;
  position?: ToastProps['position'];
  maxToasts?: number;
};

type ToastItem = ToastProps & {
  id: string;
  timestamp: number;
};

const ToastContext = createContext<ToastContextType | null>(null);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export const ToastProvider: FC<ToastProviderProps> = ({
  children,
  position = 'top-right',
  maxToasts = 5,
}) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = (toast: Omit<ToastProps, 'onClose'>) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newToast: ToastItem = {
      ...toast,
      id,
      timestamp: Date.now(),
    };

    setToasts(prev => {
      const updated = [...prev, newToast];
      return updated.slice(-maxToasts);
    });
  };

  const hideToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const hideAllToasts = () => {
    setToasts([]);
  };

  return (
    <ToastContext.Provider value={{ showToast, hideToast, hideAllToasts }}>
      {children}
      <ToastContainer toasts={toasts} position={position} onHide={hideToast} />
    </ToastContext.Provider>
  );
};

type ToastContainerProps = {
  toasts: ToastItem[];
  position: ToastProps['position'];
  onHide: (id: string) => void;
};

const ToastContainer: FC<ToastContainerProps> = ({ toasts, position, onHide }) => {
  return createPortal(
    <StyledToastContainer $position={position}>
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          {...toast}
          onClose={() => onHide(toast.id)}
        />
      ))}
    </StyledToastContainer>,
    document.body
  );
};

export const Toast: FC<ToastProps> = ({
  type = 'info',
  message,
  title,
  duration = 5000,
  onClose,
  showCloseButton = true,
  position = 'top-right',
  className,
  'data-testid': dataTestId = 'Toast',
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger entrance animation
    const timer = setTimeout(() => setIsVisible(true), 10);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        handleClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      onClose?.();
    }, 300); // Wait for exit animation
  };

  const getIcon = () => {
    switch (type) {
      case 'success':
        return '✓';
      case 'error':
        return '✕';
      case 'warning':
        return '⚠';
      case 'info':
      default:
        return 'ℹ';
    }
  };

  return (
    <StyledToast
      $type={type}
      $isVisible={isVisible}
      $position={position}
      className={className}
      data-testid={dataTestId}
      role="alert"
      aria-live="polite"
    >
      <StyledToastContent>
        <div className="toast-icon" data-testid={`${dataTestId}-icon`}>
          {getIcon()}
        </div>
        <div className="toast-body">
          {title && (
            <div className="toast-title" data-testid={`${dataTestId}-title`}>
              {title}
            </div>
          )}
          <div className="toast-message" data-testid={`${dataTestId}-message`}>
            {message}
          </div>
        </div>
        {showCloseButton && (
          <StyledToastCloseButton
            onClick={handleClose}
            aria-label="Close notification"
            data-testid={`${dataTestId}-close`}
          >
            ×
          </StyledToastCloseButton>
        )}
      </StyledToastContent>
    </StyledToast>
  );
};

export default Toast;
