import React, { useState } from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { ValuePicker } from './ValuePicker';

const meta: Meta<typeof ValuePicker> = {
	title: 'Components/ValuePicker',
	component: ValuePicker,
	parameters: {
		layout: 'centered',
	},
	argTypes: {
		multiSelect: {
			control: { type: 'boolean' },
		},
		searchable: {
			control: { type: 'boolean' },
		},
		clearable: {
			control: { type: 'boolean' },
		},
		disabled: {
			control: { type: 'boolean' },
		},
		loading: {
			control: { type: 'boolean' },
		},
		placeholder: {
			control: { type: 'text' },
		},
		noOptionsMessage: {
			control: { type: 'text' },
		},
	},
};

export default meta;
type Story = StoryObj<typeof ValuePicker>;

const basicOptions = [
	{ value: 'apple', label: 'Apple' },
	{ value: 'banana', label: 'Banana' },
	{ value: 'cherry', label: 'Cherry' },
	{ value: 'date', label: 'Date' },
	{ value: 'elderberry', label: 'Elderberry' },
];

const groupedOptions = [
	{ value: 'react', label: 'React', group: 'Frontend' },
	{ value: 'vue', label: 'Vue.js', group: 'Frontend' },
	{ value: 'angular', label: 'Angular', group: 'Frontend' },
	{ value: 'node', label: 'Node.js', group: 'Backend' },
	{ value: 'express', label: 'Express', group: 'Backend' },
	{ value: 'django', label: 'Django', group: 'Backend' },
	{ value: 'python', label: 'Python', group: 'Languages' },
	{ value: 'javascript', label: 'JavaScript', group: 'Languages' },
	{ value: 'typescript', label: 'TypeScript', group: 'Languages' },
];

const optionsWithDescriptions = [
	{ value: 'free', label: 'Free Plan', description: 'Perfect for personal projects' },
	{ value: 'pro', label: 'Pro Plan', description: 'Great for small businesses' },
	{ value: 'enterprise', label: 'Enterprise Plan', description: 'For large organizations' },
];

const optionsWithDisabled = [
	{ value: 'option1', label: 'Option 1' },
	{ value: 'option2', label: 'Option 2' },
	{ value: 'option3', label: 'Option 3 (Disabled)', disabled: true },
	{ value: 'option4', label: 'Option 4' },
];

export const Default: Story = {
	args: {
		label: 'Select a fruit',
		options: basicOptions,
		onChange: (value) => console.log('Selected:', value),
	},
};

export const MultiSelect: Story = {
	args: {
		label: 'Select multiple fruits',
		options: basicOptions,
		multiSelect: true,
		onChange: (value) => console.log('Selected:', value),
	},
};

export const WithDefaultValue: Story = {
	args: {
		label: 'Pre-selected option',
		options: basicOptions,
		defaultValue: 'banana',
		onChange: (value) => console.log('Selected:', value),
	},
};

export const WithDefaultValues: Story = {
	args: {
		label: 'Pre-selected options',
		options: basicOptions,
		multiSelect: true,
		defaultValue: ['apple', 'cherry'],
		onChange: (value) => console.log('Selected:', value),
	},
};

export const GroupedOptions: Story = {
	args: {
		label: 'Select a technology',
		options: groupedOptions,
		onChange: (value) => console.log('Selected:', value),
	},
};

export const GroupedMultiSelect: Story = {
	args: {
		label: 'Select multiple technologies',
		options: groupedOptions,
		multiSelect: true,
		onChange: (value) => console.log('Selected:', value),
	},
};

export const WithDescriptions: Story = {
	args: {
		label: 'Choose a plan',
		options: optionsWithDescriptions,
		onChange: (value) => console.log('Selected:', value),
	},
};

export const WithDisabledOptions: Story = {
	args: {
		label: 'Select an option',
		options: optionsWithDisabled,
		onChange: (value) => console.log('Selected:', value),
	},
};

export const Disabled: Story = {
	args: {
		label: 'Disabled picker',
		options: basicOptions,
		disabled: true,
		onChange: (value) => console.log('Selected:', value),
	},
};

export const Loading: Story = {
	args: {
		label: 'Loading picker',
		options: basicOptions,
		loading: true,
		onChange: (value) => console.log('Selected:', value),
	},
};

export const NotSearchable: Story = {
	args: {
		label: 'Non-searchable picker',
		options: basicOptions,
		searchable: false,
		onChange: (value) => console.log('Selected:', value),
	},
};

export const NotClearable: Story = {
	args: {
		label: 'Non-clearable picker',
		options: basicOptions,
		clearable: false,
		onChange: (value) => console.log('Selected:', value),
	},
};

export const CustomPlaceholder: Story = {
	args: {
		label: 'Custom placeholder',
		options: basicOptions,
		placeholder: 'Choose your favorite fruit...',
		onChange: (value) => console.log('Selected:', value),
	},
};

export const CustomNoOptionsMessage: Story = {
	args: {
		label: 'No options available',
		options: [],
		noOptionsMessage: 'No fruits available at the moment',
		onChange: (value) => console.log('Selected:', value),
	},
};

export const InteractiveExample: Story = {
	render: () => {
		const [selectedValue, setSelectedValue] = useState<string | string[]>('');
		const [selectedMultiValue, setSelectedMultiValue] = useState<string | string[]>([]);
		
		return (
			<div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '400px' }}>
				<div>
					<h3>Single Select</h3>
					<ValuePicker
						label="Choose a fruit"
						options={basicOptions}
						value={selectedValue}
						onChange={setSelectedValue}
					/>
					<p>Selected: {Array.isArray(selectedValue) ? selectedValue.join(', ') : selectedValue}</p>
				</div>
				
				<div>
					<h3>Multi Select</h3>
					<ValuePicker
						label="Choose multiple fruits"
						options={basicOptions}
						multiSelect
						value={selectedMultiValue}
						onChange={setSelectedMultiValue}
					/>
					<p>Selected: {Array.isArray(selectedMultiValue) ? selectedMultiValue.join(', ') : selectedMultiValue}</p>
				</div>
			</div>
		);
	},
};

export const LargeDataset: Story = {
	args: {
		label: 'Select from large dataset',
		options: Array.from({ length: 100 }, (_, i) => ({
			value: `option-${i + 1}`,
			label: `Option ${i + 1}`,
		})),
		onChange: (value) => console.log('Selected:', value),
	},
};
