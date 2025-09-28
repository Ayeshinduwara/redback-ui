import { render, screen, fireEvent } from '@testing-library/react';
import { Pagination } from './Pagination';
import { renderWithTheme } from '../../../jest.utils';

describe('<Pagination />', () => {
	const mockOnPageChange = jest.fn();

	beforeEach(() => {
		mockOnPageChange.mockClear();
	});

	it('renders pagination with page numbers', () => {
		renderWithTheme(
			<Pagination
				currentPage={3}
				totalPages={10}
				onPageChange={mockOnPageChange}
			/>
		);

		expect(screen.getByText('Page 3 of 10')).toBeInTheDocument();
		expect(screen.getByText('3')).toBeInTheDocument();
		expect(screen.getByText('10')).toBeInTheDocument();
	});

	it('does not render when totalPages is 1', () => {
		renderWithTheme(
			<Pagination
				currentPage={1}
				totalPages={1}
				onPageChange={mockOnPageChange}
			/>
		);

		expect(screen.queryByText('Page 1 of 1')).not.toBeInTheDocument();
	});

	it('calls onPageChange when page is clicked', () => {
		renderWithTheme(
			<Pagination
				currentPage={3}
				totalPages={10}
				onPageChange={mockOnPageChange}
			/>
		);

		fireEvent.click(screen.getByText('4'));
		expect(mockOnPageChange).toHaveBeenCalledWith(4);
	});

	it('handles first page navigation', () => {
		renderWithTheme(
			<Pagination
				currentPage={3}
				totalPages={10}
				onPageChange={mockOnPageChange}
				showFirstLast
			/>
		);

		fireEvent.click(screen.getByTestId('pagination-first'));
		expect(mockOnPageChange).toHaveBeenCalledWith(1);
	});

	it('handles last page navigation', () => {
		renderWithTheme(
			<Pagination
				currentPage={3}
				totalPages={10}
				onPageChange={mockOnPageChange}
				showFirstLast
			/>
		);

		fireEvent.click(screen.getByTestId('pagination-last'));
		expect(mockOnPageChange).toHaveBeenCalledWith(10);
	});

	it('handles previous page navigation', () => {
		renderWithTheme(
			<Pagination
				currentPage={3}
				totalPages={10}
				onPageChange={mockOnPageChange}
				showPrevNext
			/>
		);

		fireEvent.click(screen.getByTestId('pagination-previous'));
		expect(mockOnPageChange).toHaveBeenCalledWith(2);
	});

	it('handles next page navigation', () => {
		renderWithTheme(
			<Pagination
				currentPage={3}
				totalPages={10}
				onPageChange={mockOnPageChange}
				showPrevNext
			/>
		);

		fireEvent.click(screen.getByTestId('pagination-next'));
		expect(mockOnPageChange).toHaveBeenCalledWith(4);
	});

	it('disables first/previous buttons on first page', () => {
		renderWithTheme(
			<Pagination
				currentPage={1}
				totalPages={10}
				onPageChange={mockOnPageChange}
				showFirstLast
				showPrevNext
			/>
		);

		expect(screen.getByTestId('pagination-first')).toBeDisabled();
		expect(screen.getByTestId('pagination-previous')).toBeDisabled();
	});

	it('disables last/next buttons on last page', () => {
		renderWithTheme(
			<Pagination
				currentPage={10}
				totalPages={10}
				onPageChange={mockOnPageChange}
				showFirstLast
				showPrevNext
			/>
		);

		expect(screen.getByTestId('pagination-last')).toBeDisabled();
		expect(screen.getByTestId('pagination-next')).toBeDisabled();
	});

	it('shows ellipsis for large page counts', () => {
		renderWithTheme(
			<Pagination
				currentPage={5}
				totalPages={20}
				onPageChange={mockOnPageChange}
				maxVisiblePages={5}
			/>
		);

		expect(screen.getAllByTestId('pagination-ellipsis')).toHaveLength(2);
	});

	it('hides page numbers when showPageNumbers is false', () => {
		renderWithTheme(
			<Pagination
				currentPage={3}
				totalPages={10}
				onPageChange={mockOnPageChange}
				showPageNumbers={false}
			/>
		);

		expect(screen.queryByText('Page 3 of 10')).not.toBeInTheDocument();
		expect(screen.queryByText('3')).not.toBeInTheDocument();
	});

	it('marks current page as active', () => {
		renderWithTheme(
			<Pagination
				currentPage={3}
				totalPages={10}
				onPageChange={mockOnPageChange}
			/>
		);

		const currentPageButton = screen.getByTestId('pagination-page-3');
		expect(currentPageButton).toHaveAttribute('aria-current', 'page');
	});

	it('applies custom className', () => {
		renderWithTheme(
			<Pagination
				currentPage={3}
				totalPages={10}
				onPageChange={mockOnPageChange}
				className="custom-pagination"
			/>
		);

		expect(screen.getByTestId('Pagination')).toHaveClass('custom-pagination');
	});

	it('applies custom data-testid', () => {
		renderWithTheme(
			<Pagination
				currentPage={3}
				totalPages={10}
				onPageChange={mockOnPageChange}
				data-testid="custom-pagination"
			/>
		);

		expect(screen.getByTestId('custom-pagination')).toBeInTheDocument();
	});

	it('has proper accessibility attributes', () => {
		renderWithTheme(
			<Pagination
				currentPage={3}
				totalPages={10}
				onPageChange={mockOnPageChange}
			/>
		);

		const nav = screen.getByRole('navigation');
		expect(nav).toHaveAttribute('aria-label', 'Pagination');
	});
});
