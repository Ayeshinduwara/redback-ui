import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { Spinner } from './Spinner';

const meta: Meta<typeof Spinner> = {
  title: 'Components/Spinner',
  component: Spinner,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'success', 'warning', 'error', 'info'],
    },
    color: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'success', 'warning', 'error', 'info'],
    },
    label: {
      control: { type: 'text' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Spinner>;

export const Default: Story = {
  args: {
    label: 'Loading...',
  },
};

export const WithoutLabel: Story = {
  args: {
    label: '',
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
      <Spinner size="sm" label="Small" />
      <Spinner size="md" label="Medium" />
      <Spinner size="lg" label="Large" />
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
      <Spinner variant="primary" label="Primary" />
      <Spinner variant="secondary" label="Secondary" />
      <Spinner variant="success" label="Success" />
      <Spinner variant="warning" label="Warning" />
      <Spinner variant="error" label="Error" />
      <Spinner variant="info" label="Info" />
    </div>
  ),
};

export const CustomColor: Story = {
  args: {
    color: 'success',
    label: 'Custom Color',
  },
};

export const InlineUsage: Story = {
  render: () => (
    <div>
      <p>Please wait while we process your request</p>
      <Spinner size="sm" label="Processing..." />
    </div>
  ),
};

export const ButtonLoading: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem' }}>
      <button disabled style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Spinner size="sm" label="" />
        Loading...
      </button>
      <button disabled style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Spinner size="sm" variant="success" label="" />
        Saving...
      </button>
    </div>
  ),
};
