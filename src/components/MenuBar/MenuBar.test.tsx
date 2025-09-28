import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MenuBar } from './MenuBar';
import { renderWithTheme } from '../../../jest.utils';

describe('<MenuBar />', () => {
	const mockItems = [
		{ label: 'Home', link: '/' },
		{ label: 'Products', link: '/products' },
		{ label: 'About', link: '/about' },
	];

	const mockItemsWithSubmenu = [
		{ label: 'Home', link: '/' },
		{ 
			label: 'Products', 
			link: '/products',
			children: [
				{ label: 'Electronics', link: '/products/electronics' },
				{ label: 'Clothing', link: '/products/clothing' },
			]
		},
		{ label: 'About', link: '/about' },
	];

	beforeEach(() => {
		// Mock window.matchMedia
		Object.defineProperty(window, 'matchMedia', {
			writable: true,
			value: jest.fn().mockImplementation(query => ({
				matches: query === '(max-width: 768px)',
				media: query,
				onchange: null,
				addListener: jest.fn(),
				removeListener: jest.fn(),
				addEventListener: jest.fn(),
				removeEventListener: jest.fn(),
				dispatchEvent: jest.fn(),
			})),
		});
	});

	it('renders menu items', () => {
		renderWithTheme(<MenuBar items={mockItems} />);

		expect(screen.getByText('Home')).toBeInTheDocument();
		expect(screen.getByText('Products')).toBeInTheDocument();
		expect(screen.getByText('About')).toBeInTheDocument();
	});

	it('renders hamburger menu on mobile', () => {
		renderWithTheme(<MenuBar items={mockItems} />);

		expect(screen.getByTestId('hamburger-menu')).toBeInTheDocument();
	});

	it('toggles mobile menu when hamburger is clicked', async () => {
		renderWithTheme(<MenuBar items={mockItems} />);

		const hamburger = screen.getByTestId('hamburger-menu');
		fireEvent.click(hamburger);

		await waitFor(() => {
			expect(screen.getByTestId('mobile-menu')).toBeInTheDocument();
		});
	});

	it('closes mobile menu when hamburger is clicked again', async () => {
		renderWithTheme(<MenuBar items={mockItems} />);

		const hamburger = screen.getByTestId('hamburger-menu');
		fireEvent.click(hamburger);

		await waitFor(() => {
			expect(screen.getByTestId('mobile-menu')).toBeInTheDocument();
		});

		fireEvent.click(hamburger);

		await waitFor(() => {
			expect(screen.queryByTestId('mobile-menu')).not.toBeInTheDocument();
		});
	});

	it('handles submenu expansion in mobile menu', async () => {
		renderWithTheme(<MenuBar items={mockItemsWithSubmenu} />);

		const hamburger = screen.getByTestId('hamburger-menu');
		fireEvent.click(hamburger);

		await waitFor(() => {
			expect(screen.getByTestId('mobile-menu')).toBeInTheDocument();
		});

		// Use getAllByText to get all Products elements and click the one in mobile menu
		const productsItems = screen.getAllByText('Products');
		const mobileProductsItem = productsItems[1]; // Second one is in mobile menu
		fireEvent.click(mobileProductsItem);

		await waitFor(() => {
			expect(screen.getByText('Electronics')).toBeInTheDocument();
			expect(screen.getByText('Clothing')).toBeInTheDocument();
		});
	});

	it('handles item click events', () => {
		const mockOnClick = jest.fn();
		const itemsWithClick = [
			{ label: 'Home', link: '/', onClick: mockOnClick },
		];

		renderWithTheme(<MenuBar items={itemsWithClick} />);

		fireEvent.click(screen.getByText('Home'));
		expect(mockOnClick).toHaveBeenCalledTimes(1);
	});

	it('handles disabled items', () => {
		const itemsWithDisabled = [
			{ label: 'Home', link: '/' },
			{ label: 'Disabled', link: '/disabled', disabled: true },
		];

		renderWithTheme(<MenuBar items={itemsWithDisabled} />);

		const disabledItem = screen.getByText('Disabled');
		expect(disabledItem).toHaveAttribute('disabled');
	});

	it('handles logo click', () => {
		const mockOnLogoClick = jest.fn();
		renderWithTheme(
			<MenuBar 
				items={mockItems} 
				onLogoClick={mockOnLogoClick}
			/>
		);

		const logo = screen.getByAltText('Menu Icon');
		fireEvent.click(logo);
		expect(mockOnLogoClick).toHaveBeenCalledTimes(1);
	});

	it('uses custom logo and alt text', () => {
		renderWithTheme(
			<MenuBar 
				items={mockItems} 
				logo="/custom-logo.svg"
				logoAlt="Custom Logo"
			/>
		);

		const logo = screen.getByAltText('Custom Logo');
		expect(logo).toHaveAttribute('src', '/custom-logo.svg');
	});

	it('applies custom className', () => {
		renderWithTheme(
			<MenuBar 
				items={mockItems} 
				className="custom-menubar"
			/>
		);

		expect(screen.getByTestId('MenuBar')).toHaveClass('custom-menubar');
	});

	it('applies custom data-testid', () => {
		renderWithTheme(
			<MenuBar 
				items={mockItems} 
				data-testid="custom-menubar"
			/>
		);

		expect(screen.getByTestId('custom-menubar')).toBeInTheDocument();
	});

	it('closes mobile menu on escape key', async () => {
		renderWithTheme(<MenuBar items={mockItems} />);

		const hamburger = screen.getByTestId('hamburger-menu');
		fireEvent.click(hamburger);

		await waitFor(() => {
			expect(screen.getByTestId('mobile-menu')).toBeInTheDocument();
		});

		fireEvent.keyDown(document, { key: 'Escape' });

		await waitFor(() => {
			expect(screen.queryByTestId('mobile-menu')).not.toBeInTheDocument();
		});
	});

	it('has proper accessibility attributes', () => {
		renderWithTheme(<MenuBar items={mockItems} />);

		const hamburger = screen.getByTestId('hamburger-menu');
		expect(hamburger).toHaveAttribute('aria-label', 'Open menu');
		expect(hamburger).toHaveAttribute('aria-expanded', 'false');
	});

	it('updates hamburger aria attributes when menu is open', async () => {
		renderWithTheme(<MenuBar items={mockItems} />);

		const hamburger = screen.getByTestId('hamburger-menu');
		fireEvent.click(hamburger);

		await waitFor(() => {
			expect(hamburger).toHaveAttribute('aria-label', 'Close menu');
			expect(hamburger).toHaveAttribute('aria-expanded', 'true');
		});
	});
});