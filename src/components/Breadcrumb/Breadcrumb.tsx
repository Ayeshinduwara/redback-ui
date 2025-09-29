import React, { FC, ReactNode } from 'react';
import { StyledBreadcrumb, StyledBreadcrumbItem, StyledBreadcrumbLink, StyledBreadcrumbSeparator } from './Breadcrumb.style';

type BreadcrumbItemProps = {
	href?: string;
	current?: boolean;
	onClick?: () => void;
	children: ReactNode;
	className?: string;
	'data-testid'?: string;
};

export const BreadcrumbItem: FC<BreadcrumbItemProps> = ({
	href,
	current = false,
	onClick,
	children,
	className,
	'data-testid': dataTestId = 'BreadcrumbItem',
}) => {
	const isClickable = href || onClick;

	if (current) {
		return (
			<StyledBreadcrumbItem
				className={className}
				data-testid={dataTestId}
				aria-current="page"
			>
				{children}
			</StyledBreadcrumbItem>
		);
	}

	if (isClickable) {
		return (
			<StyledBreadcrumbItem className={className} data-testid={dataTestId}>
				<StyledBreadcrumbLink
					href={href}
					onClick={onClick}
					aria-current={current ? 'page' : undefined}
				>
					{children}
				</StyledBreadcrumbLink>
			</StyledBreadcrumbItem>
		);
	}

	return (
		<StyledBreadcrumbItem className={className} data-testid={dataTestId}>
			{children}
		</StyledBreadcrumbItem>
	);
};

type BreadcrumbProps = {
	children: ReactNode;
	separator?: ReactNode;
	className?: string;
	'data-testid'?: string;
};

const BreadcrumbBase: FC<BreadcrumbProps> = ({
	children,
	separator = '/',
	className,
	'data-testid': dataTestId = 'Breadcrumb',
}) => {
	const childrenArray = React.Children.toArray(children);
	const breadcrumbItems = childrenArray.filter(
		(child) => React.isValidElement(child) && child.type === BreadcrumbItem
	);

	return (
		<nav aria-label="Breadcrumb" data-testid={dataTestId} className={className}>
			<StyledBreadcrumb>
				{breadcrumbItems.map((item, index) => (
					<React.Fragment key={index}>
						{item}
						{index < breadcrumbItems.length - 1 && (
							<StyledBreadcrumbSeparator aria-hidden="true">
								{separator}
							</StyledBreadcrumbSeparator>
						)}
					</React.Fragment>
				))}
			</StyledBreadcrumb>
		</nav>
	);
};

type BreadcrumbComponent = FC<BreadcrumbProps> & {
	Item: FC<BreadcrumbItemProps>;
};

export const Breadcrumb = BreadcrumbBase as unknown as BreadcrumbComponent;

// Attach sub-component to Breadcrumb
Breadcrumb.Item = BreadcrumbItem;
