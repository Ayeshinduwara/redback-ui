import { Checkbox } from './Checkbox';
import { Form } from './Form';
import { fn } from '@storybook/test';
import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Components/Form/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onChange: { action: 'changed' },
    onBlur: { action: 'blurred' },
  },
  args: {
    onChange: fn(),
    onBlur: fn(),
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Form>
      <Checkbox {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'Check this box',
  },
};

export const WithLabel: Story = {
  render: (args) => (
    <Form>
      <Checkbox {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'I agree to the terms and conditions',
  },
};

export const Checked: Story = {
  render: (args) => (
    <Form>
      <Checkbox {...args} />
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
      <Checkbox {...args} />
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
      <Checkbox {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'Required checkbox',
    required: true,
  },
};

export const Indeterminate: Story = {
  render: (args) => (
    <Form>
      <Checkbox {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'Indeterminate state',
    indeterminate: true,
  },
};

export const MultipleCheckboxes: Story = {
  render: () => (
    <Form>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <Checkbox name="option1" label="Option 1" />
        <Checkbox name="option2" label="Option 2" />
        <Checkbox name="option3" label="Option 3" />
      </div>
    </Form>
  ),
};
