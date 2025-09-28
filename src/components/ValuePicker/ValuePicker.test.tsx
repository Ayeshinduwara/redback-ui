import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { renderWithTheme } from '../../../jest.utils';
import { ValuePicker } from './ValuePicker';

const mockOptions = [
	{ value: 'option-1', label: 'Option 1' },
	{ value: 'option-2', label: 'Option 2' },
	{ value: 'option-3', label: 'Option 3' },
	{ value: 'option-4', label: 'Option 4', disabled: true },
];

const mockGroupedOptions = [
	{ value: 'option-1', label: 'Option 1', group: 'Group A' },
	{ value: 'option-2', label: 'Option 2', group: 'Group A' },
	{ value: 'option-3', label: 'Option 3', group: 'Group B' },
	{ value: 'option-4', label: 'Option 4', group: 'Group B' },
];

describe('ValuePicker', () => {
	it('renders with default props', () => {
		const mockChange = jest.fn();
		renderWithTheme(
			<ValuePicker
				label="Test Label"
				options={mockOptions}
				onChange={mockChange}
			/>
		);
		
		expect(screen.getByText('Test Label')).toBeInTheDocument();
		expect(screen.getByText('Select an option...')).toBeInTheDocument();
	});

	it('renders with custom placeholder', () => {
		const mockChange = jest.fn();
		renderWithTheme(
			<ValuePicker
				label="Test Label"
				options={mockOptions}
				onChange={mockChange}
				placeholder="Choose an option"
			/>
		);
		
		expect(screen.getByText('Choose an option')).toBeInTheDocument();
	});

	it('renders with default value', () => {
		const mockChange = jest.fn();
		renderWithTheme(
			<ValuePicker
				label="Test Label"
				options={mockOptions}
				onChange={mockChange}
				defaultValue="option-2"
			/>
		);
		
		expect(screen.getByText('Test Label')).toBeInTheDocument();
	});

	it('handles single select change', async () => {
		const mockChange = jest.fn();
		renderWithTheme(
			<ValuePicker
				label="Test Label"
				options={mockOptions}
				onChange={mockChange}
			/>
		);
		
		const selectInput = screen.getByRole('combobox');
		fireEvent.mouseDown(selectInput);
		
		await waitFor(() => {
			expect(screen.getByText('Option 1')).toBeInTheDocument();
		});
		
		fireEvent.click(screen.getByText('Option 1'));
		expect(mockChange).toHaveBeenCalledWith('option-1');
	});

	it('handles multi-select change', async () => {
		const mockChange = jest.fn();
		renderWithTheme(
			<ValuePicker
				label="Test Label"
				options={mockOptions}
				onChange={mockChange}
				multiSelect
			/>
		);
		
		const selectInput = screen.getByRole('combobox');
		fireEvent.mouseDown(selectInput);
		
		await waitFor(() => {
			expect(screen.getByText('Option 1')).toBeInTheDocument();
		});
		
		fireEvent.click(screen.getByText('Option 1'));
		expect(mockChange).toHaveBeenCalledWith(['option-1']);
	});

	it('renders with grouped options', async () => {
		const mockChange = jest.fn();
		renderWithTheme(
			<ValuePicker
				label="Test Label"
				options={mockGroupedOptions}
				onChange={mockChange}
			/>
		);
		
		const selectInput = screen.getByRole('combobox');
		fireEvent.mouseDown(selectInput);
		
		await waitFor(() => {
			expect(screen.getByText('Group A')).toBeInTheDocument();
			expect(screen.getByText('Group B')).toBeInTheDocument();
		});
	});

	it('shows select all and clear all buttons in multi-select mode', () => {
		const mockChange = jest.fn();
		renderWithTheme(
			<ValuePicker
				label="Test Label"
				options={mockOptions}
				onChange={mockChange}
				multiSelect
			/>
		);
		
		expect(screen.getByTestId('ValuePicker-select-all')).toBeInTheDocument();
		expect(screen.getByTestId('ValuePicker-clear')).toBeInTheDocument();
	});

	it('handles select all functionality', () => {
		const mockChange = jest.fn();
		renderWithTheme(
			<ValuePicker
				label="Test Label"
				options={mockOptions}
				onChange={mockChange}
				multiSelect
			/>
		);
		
		const selectAllButton = screen.getByTestId('ValuePicker-select-all');
		fireEvent.click(selectAllButton);
		
		expect(mockChange).toHaveBeenCalledWith(['option-1', 'option-2', 'option-3']);
	});

	it('handles clear all functionality', () => {
		const mockChange = jest.fn();
		renderWithTheme(
			<ValuePicker
				label="Test Label"
				options={mockOptions}
				onChange={mockChange}
				multiSelect
				defaultValue={['option-1', 'option-2']}
			/>
		);
		
		const clearButton = screen.getByTestId('ValuePicker-clear');
		fireEvent.click(clearButton);
		
		expect(mockChange).toHaveBeenCalledWith([]);
	});

	it('disables clear button when no options selected', () => {
		const mockChange = jest.fn();
		renderWithTheme(
			<ValuePicker
				label="Test Label"
				options={mockOptions}
				onChange={mockChange}
				multiSelect
			/>
		);
		
		const clearButton = screen.getByTestId('ValuePicker-clear');
		expect(clearButton).toBeDisabled();
	});

	it('renders in disabled state', () => {
		const mockChange = jest.fn();
		renderWithTheme(
			<ValuePicker
				label="Test Label"
				options={mockOptions}
				onChange={mockChange}
				disabled
			/>
		);
		
		// When disabled, react-select doesn't render the input with combobox role
		// Instead, we check for the disabled attribute on the control
		const selectControl = screen.getByTestId('ValuePicker').querySelector('[aria-disabled="true"]');
		expect(selectControl).toBeInTheDocument();
	});

	it('renders in loading state', () => {
		const mockChange = jest.fn();
		renderWithTheme(
			<ValuePicker
				label="Test Label"
				options={mockOptions}
				onChange={mockChange}
				loading
			/>
		);
		
		expect(screen.getByText('Test Label')).toBeInTheDocument();
	});

	it('shows custom no options message', async () => {
		const mockChange = jest.fn();
		renderWithTheme(
			<ValuePicker
				label="Test Label"
				options={[]}
				onChange={mockChange}
				noOptionsMessage="No items found"
			/>
		);
		
		const selectInput = screen.getByRole('combobox');
		fireEvent.mouseDown(selectInput);
		
		await waitFor(() => {
			expect(screen.getByText('No items found')).toBeInTheDocument();
		});
	});

	it('handles search functionality', async () => {
		const mockChange = jest.fn();
		renderWithTheme(
			<ValuePicker
				label="Test Label"
				options={mockOptions}
				onChange={mockChange}
				searchable
			/>
		);
		
		const selectInput = screen.getByRole('combobox');
		fireEvent.mouseDown(selectInput);
		
		await waitFor(() => {
			expect(screen.getByText('Option 1')).toBeInTheDocument();
		});
		
		fireEvent.change(selectInput, { target: { value: 'Option 1' } });
		
		await waitFor(() => {
			expect(screen.getByText('Option 1')).toBeInTheDocument();
		});
	});

	it('applies custom className', () => {
		const mockChange = jest.fn();
		renderWithTheme(
			<ValuePicker
				label="Test Label"
				options={mockOptions}
				onChange={mockChange}
				className="custom-picker"
			/>
		);
		
		const picker = screen.getByTestId('ValuePicker');
		expect(picker).toHaveClass('custom-picker');
	});

	it('applies custom data-testid', () => {
		const mockChange = jest.fn();
		renderWithTheme(
			<ValuePicker
				label="Test Label"
				options={mockOptions}
				onChange={mockChange}
				data-testid="custom-picker"
			/>
		);
		
		const picker = screen.getByTestId('custom-picker');
		expect(picker).toBeInTheDocument();
	});

	it('handles disabled options', async () => {
		const mockChange = jest.fn();
		renderWithTheme(
			<ValuePicker
				label="Test Label"
				options={mockOptions}
				onChange={mockChange}
			/>
		);
		
		const selectInput = screen.getByRole('combobox');
		fireEvent.mouseDown(selectInput);
		
		await waitFor(() => {
			const disabledOption = screen.getByText('Option 4');
			expect(disabledOption).toBeInTheDocument();
		});
	});

	it('handles clearable prop', () => {
		const mockChange = jest.fn();
		renderWithTheme(
			<ValuePicker
				label="Test Label"
				options={mockOptions}
				onChange={mockChange}
				clearable={false}
			/>
		);
		
		expect(screen.getByText('Test Label')).toBeInTheDocument();
	});

	it('handles searchable prop', () => {
		const mockChange = jest.fn();
		renderWithTheme(
			<ValuePicker
				label="Test Label"
				options={mockOptions}
				onChange={mockChange}
				searchable={false}
			/>
		);
		
		expect(screen.getByText('Test Label')).toBeInTheDocument();
	});
});