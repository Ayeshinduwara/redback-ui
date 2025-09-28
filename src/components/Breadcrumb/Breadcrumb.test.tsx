import { render, screen, fireEvent } from '@testing-library/react';
import { Breadcrumb } from './Breadcrumb';
import { renderWithTheme } from '../../../jest.utils';

describe('<Breadcrumb />', () => {
	it('renders breadcrumb items', () => {
		renderWithTheme(
			<Breadcrumb>
				<Breadcrumb.Item href="/">Home</Breadcrumb.Item>
				<Breadcrumb.Item href="/products">Products</Breadcrumb.Item>
				<Breadcrumb.Item current>Current Page</Breadcrumb.Item>
			</Breadcrumb>
		);

		expect(screen.getByText('Home')).toBeInTheDocument();
		expect(screen.getByText('Products')).toBeInTheDocument();
		expect(screen.getByText('Current Page')).toBeInTheDocument();
	});

	it('renders with custom separator', () => {
		renderWithTheme(
			<Breadcrumb separator=">">
				<Breadcrumb.Item href="/">Home</Breadcrumb.Item>
				<Breadcrumb.Item current>Current</Breadcrumb.Item>
			</Breadcrumb>
		);

		expect(screen.getByText('>')).toBeInTheDocument();
	});

	it('applies current page attributes', () => {
		renderWithTheme(
			<Breadcrumb>
				<Breadcrumb.Item current>Current Page</Breadcrumb.Item>
			</Breadcrumb>
		);

		const currentItem = screen.getByText('Current Page');
		expect(currentItem).toHaveAttribute('aria-current', 'page');
	});

	it('handles click events', () => {
		const mockOnClick = jest.fn();
		
		renderWithTheme(
			<Breadcrumb>
				<Breadcrumb.Item onClick={mockOnClick}>Clickable</Breadcrumb.Item>
			</Breadcrumb>
		);

		fireEvent.click(screen.getByText('Clickable'));
		expect(mockOnClick).toHaveBeenCalledTimes(1);
	});

	it('renders links with href', () => {
		renderWithTheme(
			<Breadcrumb>
				<Breadcrumb.Item href="/test">Test Link</Breadcrumb.Item>
			</Breadcrumb>
		);

		const link = screen.getByText('Test Link');
		expect(link).toHaveAttribute('href', '/test');
	});

	it('applies custom className', () => {
		renderWithTheme(
			<Breadcrumb className="custom-breadcrumb">
				<Breadcrumb.Item>Item</Breadcrumb.Item>
			</Breadcrumb>
		);

		expect(screen.getByTestId('Breadcrumb')).toHaveClass('custom-breadcrumb');
	});

	it('applies custom data-testid', () => {
		renderWithTheme(
			<Breadcrumb data-testid="custom-breadcrumb">
				<Breadcrumb.Item>Item</Breadcrumb.Item>
			</Breadcrumb>
		);

		expect(screen.getByTestId('custom-breadcrumb')).toBeInTheDocument();
	});

	it('has proper accessibility attributes', () => {
		renderWithTheme(
			<Breadcrumb>
				<Breadcrumb.Item href="/">Home</Breadcrumb.Item>
				<Breadcrumb.Item current>Current</Breadcrumb.Item>
			</Breadcrumb>
		);

		const nav = screen.getByRole('navigation');
		expect(nav).toHaveAttribute('aria-label', 'Breadcrumb');
	});

	it('filters out invalid children', () => {
		renderWithTheme(
			<Breadcrumb>
				<Breadcrumb.Item href="/">Home</Breadcrumb.Item>
				<div>Invalid child</div>
				<Breadcrumb.Item current>Current</Breadcrumb.Item>
			</Breadcrumb>
		);

		expect(screen.getByText('Home')).toBeInTheDocument();
		expect(screen.getByText('Current')).toBeInTheDocument();
		expect(screen.queryByText('Invalid child')).not.toBeInTheDocument();
	});
});
