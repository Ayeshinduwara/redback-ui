import { TextArea } from './TextArea';
import { Form } from './Form';
import { fn } from '@storybook/test';
import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Components/Form/TextArea',
  component: TextArea,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onChange: { action: 'changed' },
    onFocus: { action: 'focused' },
    onBlur: { action: 'blurred' },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
  args: {
    onChange: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
} satisfies Meta<typeof TextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Form>
      <TextArea {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'Message',
    placeholder: 'Enter your message here...',
  },
};

export const WithLabel: Story = {
  render: (args) => (
    <Form>
      <TextArea {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'Your feedback',
    placeholder: 'Tell us what you think...',
  },
};

export const WithHelperText: Story = {
  render: (args) => (
    <Form>
      <TextArea {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'Description',
    placeholder: 'Enter a description...',
    helperText: 'Please provide a detailed description of your request.',
  },
};

export const WithError: Story = {
  render: (args) => (
    <Form>
      <TextArea {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'Required field',
    placeholder: 'This field is required...',
    error: 'This field is required',
  },
};

export const WithSuccess: Story = {
  render: (args) => (
    <Form>
      <TextArea {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'Valid input',
    placeholder: 'This looks good...',
    success: 'Great! This looks good.',
  },
};

export const WithWarning: Story = {
  render: (args) => (
    <Form>
      <TextArea {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'Optional field',
    placeholder: 'This is optional...',
    warning: 'This field is optional but recommended.',
  },
};

export const Required: Story = {
  render: (args) => (
    <Form>
      <TextArea {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'Required field',
    placeholder: 'This field is required...',
    required: true,
  },
};

export const Disabled: Story = {
  render: (args) => (
    <Form>
      <TextArea {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'Disabled field',
    placeholder: 'This field is disabled...',
    disabled: true,
  },
};

export const Readonly: Story = {
  render: (args) => (
    <Form>
      <TextArea {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'Readonly field',
    value: 'This field is readonly and cannot be edited.',
    readonly: true,
  },
};

export const Small: Story = {
  render: (args) => (
    <Form>
      <TextArea {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'Small textarea',
    placeholder: 'Small textarea...',
    size: 'sm',
  },
};

export const Large: Story = {
  render: (args) => (
    <Form>
      <TextArea {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'Large textarea',
    placeholder: 'Large textarea...',
    size: 'lg',
  },
};

export const WithCharacterCount: Story = {
  render: (args) => (
    <Form>
      <TextArea {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'Limited text',
    placeholder: 'Max 100 characters...',
    maxLength: 100,
    showCharCount: true,
    helperText: 'Maximum 100 characters allowed',
  },
};

export const AutoResize: Story = {
  render: (args) => (
    <Form>
      <TextArea {...args} />
    </Form>
  ),
  args: {
    name: 'test',
    label: 'Auto-resizing textarea',
    placeholder: 'Type here and watch it grow...',
    autoResize: true,
    minRows: 2,
    maxRows: 8,
  },
};

export const ContactForm: Story = {
  render: () => (
    <Form>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '400px' }}>
        <h3>Contact Us</h3>
        <TextArea
          name="message"
          label="Your Message"
          placeholder="How can we help you?"
          required
          rows={4}
          helperText="Please describe your inquiry in detail"
        />
        <TextArea
          name="additional"
          label="Additional Information"
          placeholder="Any additional details..."
          rows={2}
        />
      </div>
    </Form>
  ),
};
