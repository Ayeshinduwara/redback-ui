import { Card } from './Card';
import { Button } from '../Button/Button';
import { fn } from '@storybook/test';
import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' },
    variant: {
      control: { type: 'select' },
      options: ['elevated', 'outlined', 'filled'],
    },
    hoverable: { control: 'boolean' },
    clickable: { control: 'boolean' },
    loading: { control: 'boolean' },
    selected: { control: 'boolean' },
  },
  args: {
    onClick: fn(),
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <Card.Body>
        <p>This is a basic card with some content.</p>
      </Card.Body>
    ),
  },
};

export const Elevated: Story = {
  args: {
    variant: 'elevated',
    children: (
      <Card.Body>
        <p>This is an elevated card with shadow.</p>
      </Card.Body>
    ),
  },
};

export const Outlined: Story = {
  args: {
    variant: 'outlined',
    children: (
      <Card.Body>
        <p>This is an outlined card with border.</p>
      </Card.Body>
    ),
  },
};

export const Filled: Story = {
  args: {
    variant: 'filled',
    children: (
      <Card.Body>
        <p>This is a filled card with background color.</p>
      </Card.Body>
    ),
  },
};

export const Hoverable: Story = {
  args: {
    hoverable: true,
    children: (
      <Card.Body>
        <p>Hover over this card to see the effect.</p>
      </Card.Body>
    ),
  },
};

export const Clickable: Story = {
  args: {
    clickable: true,
    children: (
      <Card.Body>
        <p>Click this card to trigger an action.</p>
      </Card.Body>
    ),
  },
};

export const Selected: Story = {
  args: {
    selected: true,
    children: (
      <Card.Body>
        <p>This card is in a selected state.</p>
      </Card.Body>
    ),
  },
};

export const Loading: Story = {
  args: {
    loading: true,
    children: (
      <Card.Body>
        <p>This card is in a loading state.</p>
      </Card.Body>
    ),
  },
};

export const WithImage: Story = {
  args: {
    children: (
      <>
        <Card.Image src="https://via.placeholder.com/300x200" alt="Placeholder" />
        <Card.Body>
          <p>This card has an image at the top.</p>
        </Card.Body>
      </>
    ),
  },
};

export const CompleteCard: Story = {
  args: {
    hoverable: true,
    children: (
      <>
        <Card.Image src="https://via.placeholder.com/300x200" alt="Product" />
        <Card.Header>
          <div>
            <Card.Title>Product Name</Card.Title>
            <Card.Subtitle>Product Category</Card.Subtitle>
          </div>
          <Card.Actions>
            <Button size="sm">Action</Button>
          </Card.Actions>
        </Card.Header>
        <Card.Body>
          <p>This is a complete card example with all sub-components including image, header with title and subtitle, actions, body content, and footer.</p>
        </Card.Body>
        <Card.Footer>
          <Button>Learn More</Button>
          <Button color="secondary">Add to Cart</Button>
        </Card.Footer>
      </>
    ),
  },
};

export const CardWithOnlyHeader: Story = {
  args: {
    children: (
      <Card.Header>
        <Card.Title>Simple Header Card</Card.Title>
        <Card.Actions>
          <Button size="sm">Action</Button>
        </Card.Actions>
      </Card.Header>
    ),
  },
};

export const CardWithOnlyBody: Story = {
  args: {
    children: (
      <Card.Body>
        <h4>Simple Body Card</h4>
        <p>This card only has body content without header or footer.</p>
      </Card.Body>
    ),
  },
};

export const CardWithOnlyFooter: Story = {
  args: {
    children: (
      <Card.Footer>
        <Button>Footer Action</Button>
      </Card.Footer>
    ),
  },
};

export const ClickableWithLoading: Story = {
  args: {
    clickable: true,
    loading: true,
    children: (
      <Card.Body>
        <p>This clickable card is currently loading.</p>
      </Card.Body>
    ),
  },
};

export const SelectedAndClickable: Story = {
  args: {
    clickable: true,
    selected: true,
    children: (
      <Card.Body>
        <p>This card is both clickable and selected.</p>
      </Card.Body>
    ),
  },
};
