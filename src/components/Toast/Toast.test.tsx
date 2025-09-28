import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { renderWithTheme } from '../../../jest.utils';
import { Toast, ToastProvider, useToast } from './Toast';

// Test component that uses the toast hook
const TestComponent = () => {
  const { showToast, hideToast, hideAllToasts } = useToast();

  return (
    <div>
      <button onClick={() => showToast({ message: 'Test message', type: 'success' })}>
        Show Success Toast
      </button>
      <button onClick={() => showToast({ message: 'Error message', type: 'error' })}>
        Show Error Toast
      </button>
      <button onClick={() => hideToast('test-id')}>
        Hide Toast
      </button>
      <button onClick={hideAllToasts}>
        Hide All Toasts
      </button>
    </div>
  );
};

describe('Toast', () => {
  it('renders with default props', () => {
    renderWithTheme(<Toast message="Test message" />);
    
    const toast = screen.getByTestId('Toast');
    const message = screen.getByTestId('Toast-message');
    const icon = screen.getByTestId('Toast-icon');
    const closeButton = screen.getByTestId('Toast-close');
    
    expect(toast).toBeInTheDocument();
    expect(message).toHaveTextContent('Test message');
    expect(icon).toHaveTextContent('ℹ');
    expect(closeButton).toBeInTheDocument();
    expect(toast).toHaveAttribute('role', 'alert');
    expect(toast).toHaveAttribute('aria-live', 'polite');
  });

  it('renders with different types', () => {
    const { rerender } = renderWithTheme(<Toast message="Test" type="success" />);
    let icon = screen.getByTestId('Toast-icon');
    expect(icon).toHaveTextContent('✓');

    rerender(<Toast message="Test" type="error" />);
    icon = screen.getByTestId('Toast-icon');
    expect(icon).toHaveTextContent('✕');

    rerender(<Toast message="Test" type="warning" />);
    icon = screen.getByTestId('Toast-icon');
    expect(icon).toHaveTextContent('⚠');

    rerender(<Toast message="Test" type="info" />);
    icon = screen.getByTestId('Toast-icon');
    expect(icon).toHaveTextContent('ℹ');
  });

  it('renders with title and message', () => {
    renderWithTheme(<Toast message="Test message" title="Test Title" />);
    
    const title = screen.getByTestId('Toast-title');
    const message = screen.getByTestId('Toast-message');
    
    expect(title).toHaveTextContent('Test Title');
    expect(message).toHaveTextContent('Test message');
  });

  it('calls onClose when close button is clicked', () => {
    const onClose = jest.fn();
    renderWithTheme(<Toast message="Test message" onClose={onClose} />);
    
    const closeButton = screen.getByTestId('Toast-close');
    fireEvent.click(closeButton);
    
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('does not show close button when showCloseButton is false', () => {
    renderWithTheme(<Toast message="Test message" showCloseButton={false} />);
    
    const closeButton = screen.queryByTestId('Toast-close');
    expect(closeButton).not.toBeInTheDocument();
  });

  it('auto-closes after duration', async () => {
    const onClose = jest.fn();
    renderWithTheme(<Toast message="Test message" duration={100} onClose={onClose} />);
    
    await waitFor(() => {
      expect(onClose).toHaveBeenCalledTimes(1);
    }, { timeout: 200 });
  });

  it('does not auto-close when duration is 0', async () => {
    const onClose = jest.fn();
    renderWithTheme(<Toast message="Test message" duration={0} onClose={onClose} />);
    
    // Wait longer than the test duration
    await new Promise(resolve => setTimeout(resolve, 100));
    
    expect(onClose).not.toHaveBeenCalled();
  });

  it('applies custom className', () => {
    renderWithTheme(<Toast message="Test message" className="custom-toast" />);
    
    const toast = screen.getByTestId('Toast');
    expect(toast).toHaveClass('custom-toast');
  });

  it('applies custom data-testid', () => {
    renderWithTheme(<Toast message="Test message" data-testid="custom-toast" />);
    
    const toast = screen.getByTestId('custom-toast');
    expect(toast).toBeInTheDocument();
  });
});

describe('ToastProvider', () => {
  it('provides toast context', () => {
    renderWithTheme(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    );
    
    const showButton = screen.getByText('Show Success Toast');
    expect(showButton).toBeInTheDocument();
  });

  it('shows toast when showToast is called', () => {
    renderWithTheme(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    );
    
    const showButton = screen.getByText('Show Success Toast');
    fireEvent.click(showButton);
    
    expect(screen.getByText('Test message')).toBeInTheDocument();
  });

  it('shows multiple toasts', () => {
    renderWithTheme(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    );
    
    const showSuccessButton = screen.getByText('Show Success Toast');
    const showErrorButton = screen.getByText('Show Error Toast');
    
    fireEvent.click(showSuccessButton);
    fireEvent.click(showErrorButton);
    
    expect(screen.getByText('Test message')).toBeInTheDocument();
    expect(screen.getByText('Error message')).toBeInTheDocument();
  });

  it('hides all toasts when hideAllToasts is called', () => {
    renderWithTheme(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    );
    
    const showSuccessButton = screen.getByText('Show Success Toast');
    const showErrorButton = screen.getByText('Show Error Toast');
    const hideAllButton = screen.getByText('Hide All Toasts');
    
    fireEvent.click(showSuccessButton);
    fireEvent.click(showErrorButton);
    
    expect(screen.getByText('Test message')).toBeInTheDocument();
    expect(screen.getByText('Error message')).toBeInTheDocument();
    
    fireEvent.click(hideAllButton);
    
    expect(screen.queryByText('Test message')).not.toBeInTheDocument();
    expect(screen.queryByText('Error message')).not.toBeInTheDocument();
  });
});

describe('useToast hook', () => {
  it('throws error when used outside provider', () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
    
    expect(() => {
      renderWithTheme(<TestComponent />);
    }).toThrow('useToast must be used within a ToastProvider');
    
    consoleError.mockRestore();
  });
});
