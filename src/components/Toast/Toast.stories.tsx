import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { Toast, ToastProvider, useToast } from './Toast';

// Demo component that uses the toast hook
const ToastDemo = () => {
  const { showToast, hideAllToasts } = useToast();

  const showSuccessToast = () => {
    showToast({
      type: 'success',
      title: 'Success!',
      message: 'Your action was completed successfully.',
    });
  };

  const showErrorToast = () => {
    showToast({
      type: 'error',
      title: 'Error',
      message: 'Something went wrong. Please try again.',
    });
  };

  const showWarningToast = () => {
    showToast({
      type: 'warning',
      title: 'Warning',
      message: 'Please review your input before proceeding.',
    });
  };

  const showInfoToast = () => {
    showToast({
      type: 'info',
      title: 'Information',
      message: 'Here is some helpful information for you.',
    });
  };

  const showLongToast = () => {
    showToast({
      type: 'info',
      title: 'Long Message',
      message: 'This is a longer message that demonstrates how the toast handles text that might wrap to multiple lines and still maintains proper formatting and readability.',
    });
  };

  const showToastWithoutTitle = () => {
    showToast({
      type: 'success',
      message: 'Simple message without a title.',
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '300px' }}>
      <h3>Toast Examples</h3>
      <button onClick={showSuccessToast} style={{ padding: '0.5rem' }}>
        Show Success Toast
      </button>
      <button onClick={showErrorToast} style={{ padding: '0.5rem' }}>
        Show Error Toast
      </button>
      <button onClick={showWarningToast} style={{ padding: '0.5rem' }}>
        Show Warning Toast
      </button>
      <button onClick={showInfoToast} style={{ padding: '0.5rem' }}>
        Show Info Toast
      </button>
      <button onClick={showLongToast} style={{ padding: '0.5rem' }}>
        Show Long Toast
      </button>
      <button onClick={showToastWithoutTitle} style={{ padding: '0.5rem' }}>
        Show Toast Without Title
      </button>
      <button onClick={hideAllToasts} style={{ padding: '0.5rem', marginTop: '1rem' }}>
        Hide All Toasts
      </button>
    </div>
  );
};

const meta: Meta<typeof Toast> = {
  title: 'Components/Toast',
  component: Toast,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['success', 'error', 'warning', 'info'],
    },
    message: {
      control: { type: 'text' },
    },
    title: {
      control: { type: 'text' },
    },
    duration: {
      control: { type: 'number' },
    },
    showCloseButton: {
      control: { type: 'boolean' },
    },
    position: {
      control: { type: 'select' },
      options: ['top-left', 'top-right', 'bottom-left', 'bottom-right', 'top-center', 'bottom-center'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Toast>;

export const Default: Story = {
  args: {
    message: 'This is a default toast message',
    type: 'info',
  },
  render: (args) => (
    <ToastProvider>
      <Toast {...args} />
    </ToastProvider>
  ),
};

export const WithTitle: Story = {
  args: {
    message: 'This is a toast message with a title',
    title: 'Toast Title',
    type: 'info',
  },
  render: (args) => (
    <ToastProvider>
      <Toast {...args} />
    </ToastProvider>
  ),
};

export const Types: Story = {
  render: () => (
    <ToastProvider>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Toast type="success" title="Success" message="Operation completed successfully" />
        <Toast type="error" title="Error" message="Something went wrong" />
        <Toast type="warning" title="Warning" message="Please check your input" />
        <Toast type="info" title="Info" message="Here's some information" />
      </div>
    </ToastProvider>
  ),
};

export const Positions: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div>
        <h4>Top Right (Default)</h4>
        <ToastProvider position="top-right">
          <Toast message="Top right toast" />
        </ToastProvider>
      </div>
      <div>
        <h4>Top Left</h4>
        <ToastProvider position="top-left">
          <Toast message="Top left toast" />
        </ToastProvider>
      </div>
      <div>
        <h4>Bottom Right</h4>
        <ToastProvider position="bottom-right">
          <Toast message="Bottom right toast" />
        </ToastProvider>
      </div>
      <div>
        <h4>Bottom Left</h4>
        <ToastProvider position="bottom-left">
          <Toast message="Bottom left toast" />
        </ToastProvider>
      </div>
    </div>
  ),
};

export const Interactive: Story = {
  render: () => (
    <ToastProvider>
      <ToastDemo />
    </ToastProvider>
  ),
};

export const WithoutCloseButton: Story = {
  args: {
    message: 'This toast cannot be manually closed',
    type: 'info',
    showCloseButton: false,
    duration: 0,
  },
  render: (args) => (
    <ToastProvider>
      <Toast {...args} />
    </ToastProvider>
  ),
};

export const LongDuration: Story = {
  args: {
    message: 'This toast will stay for 10 seconds',
    type: 'info',
    duration: 10000,
  },
  render: (args) => (
    <ToastProvider>
      <Toast {...args} />
    </ToastProvider>
  ),
};
