import React, { FC, useMemo } from 'react';
import { StyledPagination, StyledPaginationButton, StyledPaginationList, StyledPaginationInfo } from './Pagination.style';

type PaginationProps = {
	currentPage: number;
	totalPages: number;
	onPageChange: (page: number) => void;
	showFirstLast?: boolean;
	showPrevNext?: boolean;
	showPageNumbers?: boolean;
	maxVisiblePages?: number;
	className?: string;
	'data-testid'?: string;
};

export const Pagination: FC<PaginationProps> = ({
	currentPage,
	totalPages,
	onPageChange,
	showFirstLast = true,
	showPrevNext = true,
	showPageNumbers = true,
	maxVisiblePages = 5,
	className,
	'data-testid': dataTestId = 'Pagination',
}) => {
	const isFirstPage = currentPage === 1;
	const isLastPage = currentPage === totalPages;

	const visiblePages = useMemo(() => {
		if (!showPageNumbers) return [];

		const pages: (number | string)[] = [];
		const halfVisible = Math.floor(maxVisiblePages / 2);
		
		let startPage = Math.max(1, currentPage - halfVisible);
		let endPage = Math.min(totalPages, currentPage + halfVisible);

		// Adjust if we're near the beginning or end
		if (endPage - startPage + 1 < maxVisiblePages) {
			if (startPage === 1) {
				endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
			} else {
				startPage = Math.max(1, endPage - maxVisiblePages + 1);
			}
		}

		// Add first page and ellipsis if needed
		if (startPage > 1) {
			pages.push(1);
			if (startPage > 2) {
				pages.push('...');
			}
		}

		// Add visible pages
		for (let i = startPage; i <= endPage; i++) {
			pages.push(i);
		}

		// Add ellipsis and last page if needed
		if (endPage < totalPages) {
			if (endPage < totalPages - 1) {
				pages.push('...');
			}
			pages.push(totalPages);
		}

		return pages;
	}, [currentPage, totalPages, maxVisiblePages, showPageNumbers]);

	const handlePageChange = (page: number) => {
		if (page >= 1 && page <= totalPages && page !== currentPage) {
			onPageChange(page);
		}
	};

	const handleFirst = () => handlePageChange(1);
	const handlePrevious = () => handlePageChange(currentPage - 1);
	const handleNext = () => handlePageChange(currentPage + 1);
	const handleLast = () => handlePageChange(totalPages);

	if (totalPages <= 1) {
		return null;
	}

	return (
		<nav aria-label="Pagination" data-testid={dataTestId} className={className}>
			<StyledPagination>
				{showPageNumbers && (
					<StyledPaginationInfo>
						Page {currentPage} of {totalPages}
					</StyledPaginationInfo>
				)}
				
				<StyledPaginationList>
					{showFirstLast && (
						<StyledPaginationButton
							onClick={handleFirst}
							disabled={isFirstPage}
							aria-label="Go to first page"
							data-testid="pagination-first"
						>
							««
						</StyledPaginationButton>
					)}
					
					{showPrevNext && (
						<StyledPaginationButton
							onClick={handlePrevious}
							disabled={isFirstPage}
							aria-label="Go to previous page"
							data-testid="pagination-previous"
						>
							‹
						</StyledPaginationButton>
					)}
					
					{visiblePages.map((page, index) => {
						if (page === '...') {
							return (
								<StyledPaginationButton
									key={`ellipsis-${index}`}
									disabled
									aria-hidden="true"
									data-testid="pagination-ellipsis"
								>
									...
								</StyledPaginationButton>
							);
						}
						
						const pageNumber = page as number;
						const isCurrentPage = pageNumber === currentPage;
						
						return (
							<StyledPaginationButton
								key={pageNumber}
								onClick={() => handlePageChange(pageNumber)}
								$active={isCurrentPage}
								aria-label={`Go to page ${pageNumber}`}
								aria-current={isCurrentPage ? 'page' : undefined}
								data-testid={`pagination-page-${pageNumber}`}
							>
								{pageNumber}
							</StyledPaginationButton>
						);
					})}
					
					{showPrevNext && (
						<StyledPaginationButton
							onClick={handleNext}
							disabled={isLastPage}
							aria-label="Go to next page"
							data-testid="pagination-next"
						>
							›
						</StyledPaginationButton>
					)}
					
					{showFirstLast && (
						<StyledPaginationButton
							onClick={handleLast}
							disabled={isLastPage}
							aria-label="Go to last page"
							data-testid="pagination-last"
						>
							»»
						</StyledPaginationButton>
					)}
				</StyledPaginationList>
			</StyledPagination>
		</nav>
	);
};
