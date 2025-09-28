import React from 'react';
import { Button } from './Button';
import { fn } from '@storybook/test';
import type { Meta, StoryObj } from '@storybook/react';

// Mock icon component for stories
const MockIcon = ({ className, size }: { className?: string; size?: number }) => (
	<svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
		<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
	</svg>
);

const meta = {
	title: 'Components/Button',
	component: Button,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	argTypes: {
		onClick: { action: 'clicked' },
		color: {
			control: { type: 'select' },
			options: ['primary', 'secondary', 'success', 'warning', 'error'],
		},
		appearance: {
			control: { type: 'select' },
			options: ['solid', 'outline'],
		},
		size: {
			control: { type: 'select' },
			options: ['sm', 'md', 'lg'],
		},
		iconPosition: {
			control: { type: 'select' },
			options: ['left', 'right'],
		},
		loading: { control: 'boolean' },
		disabled: { control: 'boolean' },
		iconOnly: { control: 'boolean' },
	},
	args: {
		onClick: fn(),
	},
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		label: 'Default Button',
	},
};

export const Primary: Story = {
	args: {
		label: 'Primary Button',
		color: 'primary',
	},
};

export const Secondary: Story = {
	args: {
		label: 'Secondary Button',
		color: 'secondary',
	},
};

export const Success: Story = {
	args: {
		label: 'Success Button',
		color: 'success',
	},
};

export const Warning: Story = {
	args: {
		label: 'Warning Button',
		color: 'warning',
	},
};

export const Error: Story = {
	args: {
		label: 'Error Button',
		color: 'error',
	},
};

export const Outline: Story = {
	args: {
		label: 'Outline Button',
		appearance: 'outline',
	},
};

export const Small: Story = {
	args: {
		label: 'Small Button',
		size: 'sm',
	},
};

export const Large: Story = {
	args: {
		label: 'Large Button',
		size: 'lg',
	},
};

export const WithIcon: Story = {
	args: {
		label: 'Button with Icon',
		icon: MockIcon,
		iconPosition: 'left',
	},
};

export const IconRight: Story = {
	args: {
		label: 'Icon Right',
		icon: MockIcon,
		iconPosition: 'right',
	},
};

export const IconOnly: Story = {
	args: {
		label: 'Icon Only Button',
		icon: MockIcon,
		iconOnly: true,
	},
};

export const Loading: Story = {
	args: {
		label: 'Loading Button',
		loading: true,
	},
};

export const LoadingWithIcon: Story = {
	args: {
		label: 'Loading with Icon',
		icon: MockIcon,
		loading: true,
	},
};

export const Disabled: Story = {
	args: {
		label: 'Disabled Button',
		disabled: true,
	},
};

export const DisabledWithIcon: Story = {
	args: {
		label: 'Disabled with Icon',
		icon: MockIcon,
		disabled: true,
	},
};

export const AllSizes: Story = {
	render: () => (
		<div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
			<Button label="Small" size="sm" onClick={fn()} />
			<Button label="Medium" size="md" onClick={fn()} />
			<Button label="Large" size="lg" onClick={fn()} />
		</div>
	),
};

export const AllColors: Story = {
	render: () => (
		<div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
			<Button label="Primary" color="primary" onClick={fn()} />
			<Button label="Secondary" color="secondary" onClick={fn()} />
			<Button label="Success" color="success" onClick={fn()} />
			<Button label="Warning" color="warning" onClick={fn()} />
			<Button label="Error" color="error" onClick={fn()} />
		</div>
	),
};

export const AllAppearances: Story = {
	render: () => (
		<div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
			<Button label="Solid" appearance="solid" onClick={fn()} />
			<Button label="Outline" appearance="outline" onClick={fn()} />
		</div>
	),
};

export const IconVariations: Story = {
	render: () => (
		<div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
			<Button label="Left Icon" icon={MockIcon} iconPosition="left" onClick={fn()} />
			<Button label="Right Icon" icon={MockIcon} iconPosition="right" onClick={fn()} />
			<Button label="Icon Only" icon={MockIcon} iconOnly onClick={fn()} />
		</div>
	),
};

export const LoadingStates: Story = {
	render: () => (
		<div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
			<Button label="Normal" onClick={fn()} />
			<Button label="Loading" loading onClick={fn()} />
			<Button label="Disabled" disabled onClick={fn()} />
		</div>
	),
};

export const InteractiveExample: Story = {
	args: {
		label: 'Click Me',
		icon: MockIcon,
		iconPosition: 'left',
	},
	 render: (args) => {
		const [loading, setLoading] = React.useState(false);
		
		const handleClick = () => {
			setLoading(true);
			setTimeout(() => setLoading(false), 2000);
		};
		
		return (
			<Button 
				{...args} 
				loading={loading}
				onClick={handleClick}
			/>
		);
	},
};
