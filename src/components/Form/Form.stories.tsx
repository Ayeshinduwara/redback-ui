import { Form } from './Form';
import { FormField } from './FormField';
import { Input } from '../Input/Input';
import { Button } from '../Button/Button';
import { fn } from '@storybook/test';
import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Components/Form',
  component: Form,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onSubmit: { action: 'submitted' },
  },
  args: {
    onSubmit: fn(),
  },
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Form {...args}>
      <FormField label="Name" name="name">
        <Input name="name" placeholder="Enter your name" />
      </FormField>
      <FormField label="Email" name="email">
        <Input name="email" type="email" placeholder="Enter your email" />
      </FormField>
      <Button label="Submit" type="submit" />
    </Form>
  ),
};

export const WithValidation: Story = {
  render: (args) => (
    <Form 
      {...args}
      validationSchema={{
        name: (value: string) => !value ? 'Name is required' : undefined,
        email: (value: string) => {
          if (!value) return 'Email is required';
          if (!/\S+@\S+\.\S+/.test(value)) return 'Email is invalid';
          return undefined;
        },
      }}
    >
      <FormField label="Name" name="name">
        <Input name="name" placeholder="Enter your name" required />
      </FormField>
      <FormField label="Email" name="email">
        <Input name="email" type="email" placeholder="Enter your email" required />
      </FormField>
      <Button label="Submit" type="submit" />
    </Form>
  ),
};

export const WithInitialValues: Story = {
  render: (args) => (
    <Form 
      {...args}
      initialValues={{
        name: 'John Doe',
        email: 'john@example.com',
      }}
    >
      <FormField label="Name" name="name">
        <Input name="name" placeholder="Enter your name" />
      </FormField>
      <FormField label="Email" name="email">
        <Input name="email" type="email" placeholder="Enter your email" />
      </FormField>
      <Button label="Submit" type="submit" />
    </Form>
  ),
};

export const ComplexForm: Story = {
  render: (args) => (
    <Form 
      {...args}
      validationSchema={{
        name: (value: string) => !value ? 'Name is required' : undefined,
        email: (value: string) => {
          if (!value) return 'Email is required';
          if (!/\S+@\S+\.\S+/.test(value)) return 'Email is invalid';
          return undefined;
        },
        age: (value: string) => {
          if (!value) return 'Age is required';
          const num = parseInt(value);
          if (isNaN(num) || num < 0 || num > 120) return 'Age must be between 0 and 120';
          return undefined;
        },
      }}
    >
      <FormField label="Name" name="name">
        <Input name="name" placeholder="Enter your name" required />
      </FormField>
      <FormField label="Email" name="email">
        <Input name="email" type="email" placeholder="Enter your email" required />
      </FormField>
      <FormField label="Age" name="age">
        <Input name="age" type="number" placeholder="Enter your age" required />
      </FormField>
      <FormField label="Bio" name="bio">
        <Input name="bio" placeholder="Tell us about yourself" />
      </FormField>
      <Button label="Submit" type="submit" />
    </Form>
  ),
};
