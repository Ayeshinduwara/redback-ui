import React, { useState } from 'react';
import { Pagination } from './Pagination';
import type { Meta, StoryObj } from '@storybook/react';

const meta = {
	title: 'Components/Pagination',
	component: Pagination,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	argTypes: {
		currentPage: {
			control: { type: 'number', min: 1 },
		},
		totalPages: {
			control: { type: 'number', min: 1 },
		},
		showFirstLast: {
			control: { type: 'boolean' },
		},
		showPrevNext: {
			control: { type: 'boolean' },
		},
		showPageNumbers: {
			control: { type: 'boolean' },
		},
		maxVisiblePages: {
			control: { type: 'number', min: 1, max: 10 },
		},
	},
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

// Helper component for interactive stories
const PaginationWrapper = ({ totalPages = 10, ...args }: any) => {
	const [currentPage, setCurrentPage] = useState(args.currentPage || 1);
	
	return (
		<Pagination
			{...args}
			currentPage={currentPage}
			totalPages={totalPages}
			onPageChange={setCurrentPage}
		/>
	);
};

export const Default: Story = {
	render: (args) => <PaginationWrapper {...args} />,
	args: {
		currentPage: 3,
		totalPages: 10,
	},
};

export const FirstPage: Story = {
	render: (args) => <PaginationWrapper {...args} />,
	args: {
		currentPage: 1,
		totalPages: 10,
	},
};

export const LastPage: Story = {
	render: (args) => <PaginationWrapper {...args} />,
	args: {
		currentPage: 10,
		totalPages: 10,
	},
};

export const WithoutFirstLast: Story = {
	render: (args) => <PaginationWrapper {...args} />,
	args: {
		currentPage: 5,
		totalPages: 10,
		showFirstLast: false,
	},
};

export const WithoutPrevNext: Story = {
	render: (args) => <PaginationWrapper {...args} />,
	args: {
		currentPage: 5,
		totalPages: 10,
		showPrevNext: false,
	},
};

export const WithoutPageNumbers: Story = {
	render: (args) => <PaginationWrapper {...args} />,
	args: {
		currentPage: 5,
		totalPages: 10,
		showPageNumbers: false,
	},
};

export const LargePageCount: Story = {
	render: (args) => <PaginationWrapper {...args} />,
	args: {
		currentPage: 15,
		totalPages: 50,
		maxVisiblePages: 5,
	},
};

export const SmallVisiblePages: Story = {
	render: (args) => <PaginationWrapper {...args} />,
	args: {
		currentPage: 8,
		totalPages: 20,
		maxVisiblePages: 3,
	},
};

export const NearBeginning: Story = {
	render: (args) => <PaginationWrapper {...args} />,
	args: {
		currentPage: 2,
		totalPages: 20,
		maxVisiblePages: 5,
	},
};

export const NearEnd: Story = {
	render: (args) => <PaginationWrapper {...args} />,
	args: {
		currentPage: 19,
		totalPages: 20,
		maxVisiblePages: 5,
	},
};

export const SinglePage: Story = {
	render: (args) => <PaginationWrapper {...args} />,
	args: {
		currentPage: 1,
		totalPages: 1,
	},
};
