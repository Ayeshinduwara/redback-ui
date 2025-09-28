import { FormField } from './FormField';
import { Input } from '../Input/Input';
import { Form } from './Form';
import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Components/Form/FormField',
  component: FormField,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    required: { control: 'boolean' },
    error: { control: 'text' },
  },
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Form>
      <FormField {...args}>
        <Input placeholder="Enter text" />
      </FormField>
    </Form>
  ),
  args: {
    label: 'Field Label',
  },
};

export const WithRequired: Story = {
  render: (args) => (
    <Form>
      <FormField {...args}>
        <Input placeholder="Enter text" required />
      </FormField>
    </Form>
  ),
  args: {
    label: 'Required Field',
    required: true,
  },
};

export const WithError: Story = {
  render: (args) => (
    <Form>
      <FormField {...args}>
        <Input placeholder="Enter text" />
      </FormField>
    </Form>
  ),
  args: {
    label: 'Field with Error',
    error: 'This field is required',
  },
};

export const WithoutLabel: Story = {
  render: (args) => (
    <Form>
      <FormField {...args}>
        <Input placeholder="Enter text" />
      </FormField>
    </Form>
  ),
  args: {},
};

export const WithFormContextError: Story = {
  render: (args) => (
    <Form
      validationSchema={{
        test: () => 'This field has an error from form context'
      }}
    >
      <FormField {...args} name="test">
        <Input name="test" placeholder="Enter text" />
      </FormField>
    </Form>
  ),
  args: {
    label: 'Field with Form Context Error',
  },
};
