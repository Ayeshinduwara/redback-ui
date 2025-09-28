import { render, screen, fireEvent } from '@testing-library/react';
import { Tabs } from './Tabs';
import { renderWithTheme } from '../../../jest.utils';

describe('<Tabs />', () => {
	const mockOnValueChange = jest.fn();

	beforeEach(() => {
		mockOnValueChange.mockClear();
	});

	it('renders tabs with content', () => {
		renderWithTheme(
			<Tabs defaultValue="tab1">
				<Tabs.List>
					<Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
					<Tabs.Tab value="tab2">Tab 2</Tabs.Tab>
				</Tabs.List>
				<Tabs.Panel value="tab1">Content 1</Tabs.Panel>
				<Tabs.Panel value="tab2">Content 2</Tabs.Panel>
			</Tabs>
		);

		expect(screen.getByText('Tab 1')).toBeInTheDocument();
		expect(screen.getByText('Tab 2')).toBeInTheDocument();
		expect(screen.getByText('Content 1')).toBeInTheDocument();
		expect(screen.queryByText('Content 2')).not.toBeInTheDocument();
	});

	it('switches tabs when clicked', () => {
		renderWithTheme(
			<Tabs defaultValue="tab1">
				<Tabs.List>
					<Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
					<Tabs.Tab value="tab2">Tab 2</Tabs.Tab>
				</Tabs.List>
				<Tabs.Panel value="tab1">Content 1</Tabs.Panel>
				<Tabs.Panel value="tab2">Content 2</Tabs.Panel>
			</Tabs>
		);

		fireEvent.click(screen.getByText('Tab 2'));
		expect(screen.getByText('Content 2')).toBeInTheDocument();
		expect(screen.queryByText('Content 1')).not.toBeInTheDocument();
	});

	it('calls onValueChange when controlled', () => {
		renderWithTheme(
			<Tabs value="tab1" onValueChange={mockOnValueChange}>
				<Tabs.List>
					<Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
					<Tabs.Tab value="tab2">Tab 2</Tabs.Tab>
				</Tabs.List>
				<Tabs.Panel value="tab1">Content 1</Tabs.Panel>
				<Tabs.Panel value="tab2">Content 2</Tabs.Panel>
			</Tabs>
		);

		fireEvent.click(screen.getByText('Tab 2'));
		expect(mockOnValueChange).toHaveBeenCalledWith('tab2');
	});

	it('handles keyboard navigation', () => {
		renderWithTheme(
			<Tabs defaultValue="tab1">
				<Tabs.List>
					<Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
					<Tabs.Tab value="tab2">Tab 2</Tabs.Tab>
				</Tabs.List>
				<Tabs.Panel value="tab1">Content 1</Tabs.Panel>
				<Tabs.Panel value="tab2">Content 2</Tabs.Panel>
			</Tabs>
		);

		const tab2 = screen.getByText('Tab 2');
		fireEvent.keyDown(tab2, { key: 'Enter' });
		expect(screen.getByText('Content 2')).toBeInTheDocument();
	});

	it('handles space key navigation', () => {
		renderWithTheme(
			<Tabs defaultValue="tab1">
				<Tabs.List>
					<Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
					<Tabs.Tab value="tab2">Tab 2</Tabs.Tab>
				</Tabs.List>
				<Tabs.Panel value="tab1">Content 1</Tabs.Panel>
				<Tabs.Panel value="tab2">Content 2</Tabs.Panel>
			</Tabs>
		);

		const tab2 = screen.getByText('Tab 2');
		fireEvent.keyDown(tab2, { key: ' ' });
		expect(screen.getByText('Content 2')).toBeInTheDocument();
	});

	it('disables tab when disabled prop is true', () => {
		renderWithTheme(
			<Tabs defaultValue="tab1">
				<Tabs.List>
					<Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
					<Tabs.Tab value="tab2" disabled>Tab 2</Tabs.Tab>
				</Tabs.List>
				<Tabs.Panel value="tab1">Content 1</Tabs.Panel>
				<Tabs.Panel value="tab2">Content 2</Tabs.Panel>
			</Tabs>
		);

		const disabledTab = screen.getByText('Tab 2');
		expect(disabledTab).toHaveAttribute('aria-disabled', 'true');
		expect(disabledTab).toHaveAttribute('tabIndex', '-1');
	});

	it('marks active tab correctly', () => {
		renderWithTheme(
			<Tabs defaultValue="tab1">
				<Tabs.List>
					<Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
					<Tabs.Tab value="tab2">Tab 2</Tabs.Tab>
				</Tabs.List>
				<Tabs.Panel value="tab1">Content 1</Tabs.Panel>
				<Tabs.Panel value="tab2">Content 2</Tabs.Panel>
			</Tabs>
		);

		const tab1 = screen.getByText('Tab 1');
		expect(tab1).toHaveAttribute('aria-selected', 'true');
	});

	it('renders with vertical orientation', () => {
		renderWithTheme(
			<Tabs defaultValue="tab1" orientation="vertical">
				<Tabs.List>
					<Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
					<Tabs.Tab value="tab2">Tab 2</Tabs.Tab>
				</Tabs.List>
				<Tabs.Panel value="tab1">Content 1</Tabs.Panel>
				<Tabs.Panel value="tab2">Content 2</Tabs.Panel>
			</Tabs>
		);

		expect(screen.getByTestId('Tabs')).toBeInTheDocument();
	});

	it('applies custom className', () => {
		renderWithTheme(
			<Tabs defaultValue="tab1" className="custom-tabs">
				<Tabs.List>
					<Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
				</Tabs.List>
				<Tabs.Panel value="tab1">Content 1</Tabs.Panel>
			</Tabs>
		);

		expect(screen.getByTestId('Tabs')).toHaveClass('custom-tabs');
	});

	it('applies custom data-testid', () => {
		renderWithTheme(
			<Tabs defaultValue="tab1" data-testid="custom-tabs">
				<Tabs.List>
					<Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
				</Tabs.List>
				<Tabs.Panel value="tab1">Content 1</Tabs.Panel>
			</Tabs>
		);

		expect(screen.getByTestId('custom-tabs')).toBeInTheDocument();
	});

	it('has proper accessibility attributes', () => {
		renderWithTheme(
			<Tabs defaultValue="tab1">
				<Tabs.List>
					<Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
				</Tabs.List>
				<Tabs.Panel value="tab1">Content 1</Tabs.Panel>
			</Tabs>
		);

		const tabList = screen.getByRole('tablist');
		expect(tabList).toBeInTheDocument();

		const tab = screen.getByRole('tab');
		expect(tab).toHaveAttribute('aria-selected', 'true');

		const tabPanel = screen.getByRole('tabpanel');
		expect(tabPanel).toBeInTheDocument();
	});
});
