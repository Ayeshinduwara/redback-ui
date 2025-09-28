import React from 'react';
import { MenuBar } from './MenuBar';
import type { Meta, StoryObj } from '@storybook/react';

const meta = {
	title: 'Components/MenuBar',
	component: MenuBar,
	parameters: {
		layout: 'fullscreen',
	},
	tags: ['autodocs'],
	argTypes: {
		color: {
			control: { type: 'select' },
			options: ['primary', 'secondary', 'success', 'warning', 'error'],
		},
	},
} satisfies Meta<typeof MenuBar>;

export default meta;
type Story = StoryObj<typeof meta>;

const basicItems = [
	{ label: 'Home', link: '/' },
	{ label: 'Products', link: '/products' },
	{ label: 'About', link: '/about' },
	{ label: 'Contact', link: '/contact' },
];

const itemsWithSubmenu = [
	{ label: 'Home', link: '/' },
	{ 
		label: 'Products', 
		link: '/products',
		children: [
			{ label: 'Electronics', link: '/products/electronics' },
			{ label: 'Clothing', link: '/products/clothing' },
			{ label: 'Books', link: '/products/books' },
		]
	},
	{ 
		label: 'Services', 
		link: '/services',
		children: [
			{ label: 'Consulting', link: '/services/consulting' },
			{ label: 'Support', link: '/services/support' },
		]
	},
	{ label: 'About', link: '/about' },
	{ label: 'Contact', link: '/contact' },
];

const itemsWithDisabled = [
	{ label: 'Home', link: '/' },
	{ label: 'Products', link: '/products' },
	{ label: 'Coming Soon', link: '/coming-soon', disabled: true },
	{ label: 'About', link: '/about' },
];

export const Default: Story = {
	args: {
		items: basicItems,
	},
};

export const WithSubmenus: Story = {
	args: {
		items: itemsWithSubmenu,
	},
};

export const WithDisabledItems: Story = {
	args: {
		items: itemsWithDisabled,
	},
};

export const WithCustomLogo: Story = {
	args: {
		items: basicItems,
		logo: 'https://via.placeholder.com/40x40/3b82f6/ffffff?text=R',
		logoAlt: 'Redback Logo',
		onLogoClick: () => console.log('Logo clicked'),
	},
};

export const SecondaryColor: Story = {
	args: {
		items: basicItems,
		color: 'secondary',
	},
};

export const SuccessColor: Story = {
	args: {
		items: basicItems,
		color: 'success',
	},
};

export const WithClickHandlers: Story = {
	args: {
		items: [
			{ label: 'Home', link: '/', onClick: () => console.log('Home clicked') },
			{ label: 'Products', link: '/products', onClick: () => console.log('Products clicked') },
			{ label: 'About', link: '/about', onClick: () => console.log('About clicked') },
		],
	},
};

export const LongMenuItems: Story = {
	args: {
		items: [
			{ label: 'Home', link: '/' },
			{ label: 'Very Long Menu Item Name', link: '/long-item' },
			{ label: 'Another Long Menu Item', link: '/another-long-item' },
			{ label: 'Products', link: '/products' },
			{ label: 'About Us', link: '/about' },
		],
	},
};

export const MobileView: Story = {
	args: {
		items: itemsWithSubmenu,
	},
	 parameters: {
		viewport: {
			defaultViewport: 'mobile1',
		},
	},
};
