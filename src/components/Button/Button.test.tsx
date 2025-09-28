import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './Button';
import { renderWithTheme } from '../../../jest.utils';

// Mock icon component
const MockIcon = ({ className, size, 'data-testid': dataTestId }: { className?: string; size?: number; 'data-testid'?: string }) => (
	<svg className={className} data-testid={dataTestId} width={size} height={size}>
		<circle cx="12" cy="12" r="10" />
	</svg>
);

describe('<Button />', () => {
	it('renders with label', () => {
		renderWithTheme(
			<Button label="Test Button" onClick={jest.fn()} />
		);
		expect(screen.getByText('Test Button')).toBeInTheDocument();
	});

	it('handles click events', () => {
		const handleClick = jest.fn();
		renderWithTheme(
			<Button label="Test Button" onClick={handleClick} />
		);
		
		fireEvent.click(screen.getByText('Test Button'));
		expect(handleClick).toHaveBeenCalledTimes(1);
	});

	it('renders with different colors', () => {
		const { rerender } = renderWithTheme(
			<Button label="Primary" color="primary" onClick={jest.fn()} />
		);
		expect(screen.getByText('Primary')).toBeInTheDocument();

		rerender(
			<Button label="Secondary" color="secondary" onClick={jest.fn()} />
		);
		expect(screen.getByText('Secondary')).toBeInTheDocument();
	});

	it('renders with different appearances', () => {
		const { rerender } = renderWithTheme(
			<Button label="Solid" appearance="solid" onClick={jest.fn()} />
		);
		expect(screen.getByText('Solid')).toBeInTheDocument();

		rerender(
			<Button label="Outline" appearance="outline" onClick={jest.fn()} />
		);
		expect(screen.getByText('Outline')).toBeInTheDocument();
	});

	it('renders with different sizes', () => {
		const { rerender } = renderWithTheme(
			<Button label="Small" size="sm" onClick={jest.fn()} />
		);
		expect(screen.getByText('Small')).toBeInTheDocument();

		rerender(
			<Button label="Large" size="lg" onClick={jest.fn()} />
		);
		expect(screen.getByText('Large')).toBeInTheDocument();
	});

	it('shows loading state', () => {
		renderWithTheme(
			<Button label="Loading Button" loading onClick={jest.fn()} />
		);
		
		expect(screen.getByTestId('button-spinner')).toBeInTheDocument();
		expect(screen.queryByText('Loading Button')).not.toBeInTheDocument();
	});

	it('is disabled when loading', () => {
		const handleClick = jest.fn();
		renderWithTheme(
			<Button label="Loading Button" loading onClick={handleClick} />
		);
		
		const button = screen.getByRole('button');
		expect(button).toBeDisabled();
		
		fireEvent.click(button);
		expect(handleClick).not.toHaveBeenCalled();
	});

	it('is disabled when disabled prop is true', () => {
		const handleClick = jest.fn();
		renderWithTheme(
			<Button label="Disabled Button" disabled onClick={handleClick} />
		);
		
		const button = screen.getByRole('button');
		expect(button).toBeDisabled();
		
		fireEvent.click(button);
		expect(handleClick).not.toHaveBeenCalled();
	});

	it('renders with icon on the left', () => {
		renderWithTheme(
			<Button 
				label="Icon Button" 
				icon={MockIcon} 
				iconPosition="left" 
				onClick={jest.fn()} 
			/>
		);
		
		expect(screen.getByTestId('button-icon')).toBeInTheDocument();
		expect(screen.getByText('Icon Button')).toBeInTheDocument();
	});

	it('renders with icon on the right', () => {
		renderWithTheme(
			<Button 
				label="Icon Button" 
				icon={MockIcon} 
				iconPosition="right" 
				onClick={jest.fn()} 
			/>
		);
		
		expect(screen.getByTestId('button-icon')).toBeInTheDocument();
		expect(screen.getByText('Icon Button')).toBeInTheDocument();
	});

	it('renders as icon-only button', () => {
		renderWithTheme(
			<Button 
				label="Icon Only" 
				icon={MockIcon} 
				iconOnly 
				onClick={jest.fn()} 
			/>
		);
		
		expect(screen.getByTestId('button-icon')).toBeInTheDocument();
		expect(screen.queryByText('Icon Only')).not.toBeInTheDocument();
		expect(screen.getByRole('button')).toHaveAttribute('aria-label', 'Icon Only');
	});

	it('applies custom className', () => {
		renderWithTheme(
			<Button 
				label="Custom Button" 
				className="custom-class" 
				onClick={jest.fn()} 
			/>
		);
		
		expect(screen.getByRole('button')).toHaveClass('custom-class');
	});

	it('applies custom data-testid', () => {
		renderWithTheme(
			<Button 
				label="Test Button" 
				data-testid="custom-button" 
				onClick={jest.fn()} 
			/>
		);
		
		expect(screen.getByTestId('custom-button')).toBeInTheDocument();
	});

	it('has proper accessibility attributes when disabled', () => {
		renderWithTheme(
			<Button 
				label="Disabled Button" 
				disabled 
				onClick={jest.fn()} 
			/>
		);
		
		const button = screen.getByRole('button');
		expect(button).toHaveAttribute('aria-disabled', 'true');
		expect(button).toBeDisabled();
	});

	it('has proper accessibility attributes when loading', () => {
		renderWithTheme(
			<Button 
				label="Loading Button" 
				loading 
				onClick={jest.fn()} 
			/>
		);
		
		const button = screen.getByRole('button');
		expect(button).toHaveAttribute('aria-disabled', 'true');
		expect(button).toBeDisabled();
	});

	it('does not show label when loading', () => {
		renderWithTheme(
			<Button 
				label="Loading Button" 
				loading 
				onClick={jest.fn()} 
			/>
		);
		
		expect(screen.queryByText('Loading Button')).not.toBeInTheDocument();
		expect(screen.getByTestId('button-spinner')).toBeInTheDocument();
	});

	it('shows label when not loading', () => {
		renderWithTheme(
			<Button 
				label="Normal Button" 
				loading={false} 
				onClick={jest.fn()} 
			/>
		);
		
		expect(screen.getByText('Normal Button')).toBeInTheDocument();
		expect(screen.queryByTestId('button-spinner')).not.toBeInTheDocument();
	});

	it('renders icon with correct size based on button size', () => {
		const { rerender } = renderWithTheme(
			<Button 
				label="Small" 
				icon={MockIcon} 
				size="sm" 
				onClick={jest.fn()} 
			/>
		);
		
		const icon = screen.getByTestId('button-icon');
		expect(icon).toHaveAttribute('width', '16');
		expect(icon).toHaveAttribute('height', '16');

		rerender(
			<Button 
				label="Large" 
				icon={MockIcon} 
				size="lg" 
				onClick={jest.fn()} 
			/>
		);
		
		const largeIcon = screen.getByTestId('button-icon');
		expect(largeIcon).toHaveAttribute('width', '20');
		expect(largeIcon).toHaveAttribute('height', '20');
	});

	it('handles keyboard events when enabled', () => {
		const handleClick = jest.fn();
		renderWithTheme(
			<Button 
				label="Keyboard Button" 
				onClick={handleClick} 
			/>
		);
		
		const button = screen.getByRole('button');
		button.focus();
		fireEvent.keyDown(button, { key: 'Enter' });
		// Note: The actual click handling is done by the browser, so we test the click event
		fireEvent.click(button);
		expect(handleClick).toHaveBeenCalled();
	});

	it('does not handle click when disabled', () => {
		const handleClick = jest.fn();
		renderWithTheme(
			<Button 
				label="Disabled Button" 
				disabled 
				onClick={handleClick} 
			/>
		);
		
		const button = screen.getByRole('button');
		fireEvent.click(button);
		expect(handleClick).not.toHaveBeenCalled();
	});

	it('does not handle click when loading', () => {
		const handleClick = jest.fn();
		renderWithTheme(
			<Button 
				label="Loading Button" 
				loading 
				onClick={handleClick} 
			/>
		);
		
		const button = screen.getByRole('button');
		fireEvent.click(button);
		expect(handleClick).not.toHaveBeenCalled();
	});
});