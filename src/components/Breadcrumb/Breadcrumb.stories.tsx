import React from 'react';
import { Breadcrumb } from './Breadcrumb';
import type { Meta, StoryObj } from '@storybook/react';

const meta = {
	title: 'Components/Breadcrumb',
	component: Breadcrumb,
	parameters: {
		layout: 'padded',
	},
	tags: ['autodocs'],
	argTypes: {
		separator: {
			control: { type: 'text' },
		},
	},
} satisfies Meta<typeof Breadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: (args) => (
		<Breadcrumb {...args}>
			<Breadcrumb.Item href="/">Home</Breadcrumb.Item>
			<Breadcrumb.Item href="/products">Products</Breadcrumb.Item>
			<Breadcrumb.Item current>Current Page</Breadcrumb.Item>
		</Breadcrumb>
	),
};

export const WithCustomSeparator: Story = {
	render: (args) => (
		<Breadcrumb {...args} separator=">">
			<Breadcrumb.Item href="/">Home</Breadcrumb.Item>
			<Breadcrumb.Item href="/products">Products</Breadcrumb.Item>
			<Breadcrumb.Item current>Current Page</Breadcrumb.Item>
		</Breadcrumb>
	),
};

export const WithClickHandlers: Story = {
	render: (args) => (
		<Breadcrumb {...args}>
			<Breadcrumb.Item onClick={() => console.log('Home clicked')}>Home</Breadcrumb.Item>
			<Breadcrumb.Item onClick={() => console.log('Products clicked')}>Products</Breadcrumb.Item>
			<Breadcrumb.Item current>Current Page</Breadcrumb.Item>
		</Breadcrumb>
	),
};

export const LongBreadcrumb: Story = {
	render: (args) => (
		<Breadcrumb {...args}>
			<Breadcrumb.Item href="/">Home</Breadcrumb.Item>
			<Breadcrumb.Item href="/products">Products</Breadcrumb.Item>
			<Breadcrumb.Item href="/products/electronics">Electronics</Breadcrumb.Item>
			<Breadcrumb.Item href="/products/electronics/computers">Computers</Breadcrumb.Item>
			<Breadcrumb.Item href="/products/electronics/computers/laptops">Laptops</Breadcrumb.Item>
			<Breadcrumb.Item current>MacBook Pro</Breadcrumb.Item>
		</Breadcrumb>
	),
};

export const SingleItem: Story = {
	render: (args) => (
		<Breadcrumb {...args}>
			<Breadcrumb.Item current>Home</Breadcrumb.Item>
		</Breadcrumb>
	),
};

export const WithSpecialCharacters: Story = {
	render: (args) => (
		<Breadcrumb {...args} separator="→">
			<Breadcrumb.Item href="/">🏠 Home</Breadcrumb.Item>
			<Breadcrumb.Item href="/products">📦 Products</Breadcrumb.Item>
			<Breadcrumb.Item current>📱 iPhone 15 Pro</Breadcrumb.Item>
		</Breadcrumb>
	),
};
