import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { Badge } from './Badge';

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    count: {
      control: { type: 'number' },
    },
    max: {
      control: { type: 'number' },
    },
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'success', 'warning', 'error', 'info', 'outline'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    showZero: {
      control: { type: 'boolean' },
    },
    dot: {
      control: { type: 'boolean' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: {
    count: 5,
    children: 'Button',
  },
};

export const WithDot: Story = {
  args: {
    dot: true,
    children: 'Button',
  },
};

export const Counts: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <Badge count={0} showZero>Zero</Badge>
      <Badge count={5}>Five</Badge>
      <Badge count={99}>Ninety Nine</Badge>
      <Badge count={150} max={99}>Over Max</Badge>
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <Badge count={5} variant="primary">Primary</Badge>
      <Badge count={5} variant="secondary">Secondary</Badge>
      <Badge count={5} variant="success">Success</Badge>
      <Badge count={5} variant="warning">Warning</Badge>
      <Badge count={5} variant="error">Error</Badge>
      <Badge count={5} variant="info">Info</Badge>
      <Badge count={5} variant="outline">Outline</Badge>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <Badge count={5} size="sm">Small</Badge>
      <Badge count={5} size="md">Medium</Badge>
      <Badge count={5} size="lg">Large</Badge>
    </div>
  ),
};

export const DotSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <Badge dot size="sm">Small Dot</Badge>
      <Badge dot size="md">Medium Dot</Badge>
      <Badge dot size="lg">Large Dot</Badge>
    </div>
  ),
};

export const WithButtons: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <Badge count={3}>
        <button style={{ padding: '0.5rem 1rem', border: '1px solid #ccc', borderRadius: '4px' }}>
          Notifications
        </button>
      </Badge>
      <Badge count={12}>
        <button style={{ padding: '0.5rem 1rem', border: '1px solid #ccc', borderRadius: '4px' }}>
          Messages
        </button>
      </Badge>
      <Badge dot>
        <button style={{ padding: '0.5rem 1rem', border: '1px solid #ccc', borderRadius: '4px' }}>
          Online
        </button>
      </Badge>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <Badge count={5}>
        <div style={{ 
          width: '40px', 
          height: '40px', 
          backgroundColor: '#f0f0f0', 
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.2rem'
        }}>
          🔔
        </div>
      </Badge>
      <Badge count={2}>
        <div style={{ 
          width: '40px', 
          height: '40px', 
          backgroundColor: '#f0f0f0', 
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.2rem'
        }}>
          📧
        </div>
      </Badge>
      <Badge dot>
        <div style={{ 
          width: '40px', 
          height: '40px', 
          backgroundColor: '#f0f0f0', 
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.2rem'
        }}>
          👤
        </div>
      </Badge>
    </div>
  ),
};

export const CustomColors: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <Badge count={5} color="primary">Primary Color</Badge>
      <Badge count={5} color="success">Success Color</Badge>
      <Badge count={5} color="warning">Warning Color</Badge>
      <Badge count={5} color="error">Error Color</Badge>
    </div>
  ),
};

export const WithoutChildren: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <Badge count={5} />
      <Badge count={0} showZero />
      <Badge dot />
    </div>
  ),
};
