import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { Skeleton } from './Skeleton';

const meta: Meta<typeof Skeleton> = {
  title: 'Components/Skeleton',
  component: Skeleton,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    width: {
      control: { type: 'text' },
    },
    height: {
      control: { type: 'text' },
    },
    borderRadius: {
      control: { type: 'text' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Default: Story = {
  args: {
    width: '200px',
    height: '20px',
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Skeleton width="100px" height="16px" />
      <Skeleton width="150px" height="20px" />
      <Skeleton width="200px" height="24px" />
    </div>
  ),
};

export const Shapes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <Skeleton width="60px" height="60px" borderRadius="50%" />
      <Skeleton width="100px" height="60px" borderRadius="8px" />
      <Skeleton width="80px" height="80px" borderRadius="4px" />
    </div>
  ),
};

export const TextSkeleton: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Skeleton.Text lines={1} width="100%" />
      <Skeleton.Text lines={2} width="80%" />
      <Skeleton.Text lines={3} width="90%" />
    </div>
  ),
};

export const CardSkeleton: Story = {
  render: () => (
    <Skeleton.Container>
      <Skeleton width="100%" height="200px" borderRadius="8px" />
      <div style={{ padding: '1rem' }}>
        <Skeleton.Text lines={1} width="60%" />
        <Skeleton.Text lines={2} width="100%" />
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
          <Skeleton width="80px" height="32px" borderRadius="16px" />
          <Skeleton width="100px" height="32px" borderRadius="16px" />
        </div>
      </div>
    </Skeleton.Container>
  ),
};

export const ListSkeleton: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Skeleton width="40px" height="40px" borderRadius="50%" />
          <div style={{ flex: 1 }}>
            <Skeleton.Text lines={1} width="70%" />
            <Skeleton.Text lines={1} width="50%" />
          </div>
        </div>
      ))}
    </div>
  ),
};

export const TableSkeleton: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <Skeleton width="100%" height="40px" />
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} style={{ display: 'flex', gap: '1rem' }}>
          <Skeleton width="20%" height="32px" />
          <Skeleton width="30%" height="32px" />
          <Skeleton width="25%" height="32px" />
          <Skeleton width="25%" height="32px" />
        </div>
      ))}
    </div>
  ),
};
