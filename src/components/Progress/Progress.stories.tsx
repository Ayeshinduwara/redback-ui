import React, { useState, useEffect } from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { Progress } from './Progress';

const meta: Meta<typeof Progress> = {
  title: 'Components/Progress',
  component: Progress,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    value: {
      control: { type: 'range', min: 0, max: 100 },
    },
    max: {
      control: { type: 'number' },
    },
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'success', 'warning', 'error', 'info'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    showLabel: {
      control: { type: 'boolean' },
    },
    label: {
      control: { type: 'text' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Progress>;

export const Default: Story = {
  args: {
    value: 50,
    showLabel: true,
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '300px' }}>
      <Progress value={30} size="sm" showLabel label="Small" />
      <Progress value={50} size="md" showLabel label="Medium" />
      <Progress value={70} size="lg" showLabel label="Large" />
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '300px' }}>
      <Progress value={20} variant="primary" showLabel label="Primary" />
      <Progress value={40} variant="secondary" showLabel label="Secondary" />
      <Progress value={60} variant="success" showLabel label="Success" />
      <Progress value={80} variant="warning" showLabel label="Warning" />
      <Progress value={100} variant="error" showLabel label="Error" />
      <Progress value={50} variant="info" showLabel label="Info" />
    </div>
  ),
};

export const WithoutLabel: Story = {
  args: {
    value: 75,
    showLabel: false,
  },
};

export const CustomMax: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '300px' }}>
      <Progress value={25} max={50} showLabel label="25/50" />
      <Progress value={3} max={10} showLabel label="3/10" />
      <Progress value={150} max={200} showLabel label="150/200" />
    </div>
  ),
};

export const AnimatedProgress: Story = {
  render: () => {
    const [value, setValue] = useState(0);
    
    useEffect(() => {
      const interval = setInterval(() => {
        setValue(prev => (prev >= 100 ? 0 : prev + 10));
      }, 500);
      
      return () => clearInterval(interval);
    }, []);
    
    return (
      <div style={{ width: '300px' }}>
        <Progress value={value} showLabel label={`${value}%`} />
      </div>
    );
  },
};

export const CircularProgress: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
      <Progress.Circular value={30} size="sm" showLabel />
      <Progress.Circular value={50} size="md" showLabel />
      <Progress.Circular value={70} size="lg" showLabel />
    </div>
  ),
};

export const CircularVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
      <Progress.Circular value={40} variant="primary" showLabel />
      <Progress.Circular value={60} variant="success" showLabel />
      <Progress.Circular value={80} variant="warning" showLabel />
      <Progress.Circular value={90} variant="error" showLabel />
    </div>
  ),
};

export const CircularAnimated: Story = {
  render: () => {
    const [value, setValue] = useState(0);
    
    useEffect(() => {
      const interval = setInterval(() => {
        setValue(prev => (prev >= 100 ? 0 : prev + 5));
      }, 200);
      
      return () => clearInterval(interval);
    }, []);
    
    return (
      <Progress.Circular value={value} showLabel label={`${value}%`} />
    );
  },
};

export const MixedProgress: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '300px' }}>
      <div>
        <h4>Upload Progress</h4>
        <Progress value={65} showLabel label="65% Complete" />
      </div>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <Progress.Circular value={65} showLabel label="65%" />
      </div>
    </div>
  ),
};
