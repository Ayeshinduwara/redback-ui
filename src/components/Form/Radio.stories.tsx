import { Radio, RadioGroup } from './Radio';
import { Form } from './Form';
import { fn } from '@storybook/test';
import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Components/Form/Radio',
  component: Radio,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onChange: { action: 'changed' },
  },
  args: {
    onChange: fn(),
  },
} satisfies Meta<typeof Radio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    name: 'example',
    value: 'option1',
    label: 'Option 1',
  },
};

export const Checked: Story = {
  args: {
    name: 'example',
    value: 'option1',
    label: 'Option 1',
    checked: true,
  },
};

export const Disabled: Story = {
  args: {
    name: 'example',
    value: 'option1',
    label: 'Option 1',
    disabled: true,
  },
};

export const Required: Story = {
  args: {
    name: 'example',
    value: 'option1',
    label: 'Option 1',
    required: true,
  },
};

// RadioGroup stories
const radioGroupMeta = {
  title: 'Components/Form/RadioGroup',
  component: RadioGroup,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onChange: { action: 'changed' },
  },
  args: {
    onChange: fn(),
  },
} satisfies Meta<typeof RadioGroup>;

export const RadioGroupDefault: Story = {
  ...radioGroupMeta,
  args: {
    name: 'example',
    options: [
      { value: 'option1', label: 'Option 1' },
      { value: 'option2', label: 'Option 2' },
      { value: 'option3', label: 'Option 3' },
    ],
    value: 'option1',
  },
};

export const RadioGroupWithForm: Story = {
  ...radioGroupMeta,
  render: (args) => (
    <Form onSubmit={fn()}>
      <RadioGroup {...args} />
    </Form>
  ),
  args: {
    name: 'example',
    options: [
      { value: 'option1', label: 'Option 1' },
      { value: 'option2', label: 'Option 2' },
      { value: 'option3', label: 'Option 3' },
    ],
    value: 'option1',
  },
};