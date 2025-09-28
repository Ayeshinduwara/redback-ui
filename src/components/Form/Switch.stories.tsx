import { Switch } from './Switch';
import { Form } from './Form';
import { fn } from '@storybook/test';
import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Components/Form/Switch',
  component: Switch,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onChange: { action: 'changed' },
    onBlur: { action: 'blurred' },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
  args: {
    onChange: fn(),
    onBlur: fn(),
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Form>
      <Switch {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'Toggle this switch',
  },
};

export const WithLabel: Story = {
  render: (args) => (
    <Form>
      <Switch {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'Enable notifications',
  },
};

export const Checked: Story = {
  render: (args) => (
    <Form>
      <Switch {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'This is checked',
    defaultChecked: true,
  },
};

export const Disabled: Story = {
  render: (args) => (
    <Form>
      <Switch {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'This is disabled',
    disabled: true,
  },
};

export const Required: Story = {
  render: (args) => (
    <Form>
      <Switch {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'Required switch',
    required: true,
  },
};

export const Small: Story = {
  render: (args) => (
    <Form>
      <Switch {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'Small switch',
    size: 'sm',
  },
};

export const Large: Story = {
  render: (args) => (
    <Form>
      <Switch {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'Large switch',
    size: 'lg',
  },
};

export const MultipleSwitches: Story = {
  render: () => (
    <Form>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Switch name="notifications" label="Email notifications" />
        <Switch name="sms" label="SMS notifications" />
        <Switch name="push" label="Push notifications" />
      </div>
    </Form>
  ),
};

export const SettingsPanel: Story = {
  render: () => (
    <Form>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '300px' }}>
        <h3>Account Settings</h3>
        <Switch name="email" label="Email notifications" defaultChecked />
        <Switch name="sms" label="SMS notifications" />
        <Switch name="push" label="Push notifications" defaultChecked />
        <Switch name="marketing" label="Marketing emails" />
        <Switch name="security" label="Security alerts" defaultChecked />
      </div>
    </Form>
  ),
};
