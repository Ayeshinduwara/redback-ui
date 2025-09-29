import { FC, ReactNode, useCallback, forwardRef } from 'react';
import { StyledCard } from './Card.style';

type CardVariant = 'elevated' | 'outlined' | 'filled';

type CardProps = {
  children: ReactNode;
  variant?: CardVariant;
  hoverable?: boolean;
  clickable?: boolean;
  onClick?: () => void;
  loading?: boolean;
  selected?: boolean;
  className?: string;
  'data-testid'?: string;
};

const CardBase = forwardRef<HTMLDivElement, CardProps>(({
	children,
	variant = 'elevated',
	hoverable = false,
	clickable = false,
	onClick,
	loading = false,
	selected = false,
	className,
	'data-testid': dataTestId = 'Card',
}, ref) => {
	const handleClick = useCallback(() => {
		if (clickable && onClick && !loading) {
			onClick();
		}
	}, [clickable, onClick, loading]);

	const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
		if (clickable && (e.key === 'Enter' || e.key === ' ')) {
			e.preventDefault();
			handleClick();
		}
	}, [clickable, handleClick]);

	return (
		<StyledCard
			ref={ref}
			$variant={variant}
			$hoverable={hoverable}
			$clickable={clickable}
			$loading={loading}
			$selected={selected}
			onClick={handleClick}
			onKeyDown={handleKeyDown}
			className={className}
			data-testid={dataTestId}
			role={clickable ? 'button' : undefined}
			tabIndex={clickable ? 0 : undefined}
			aria-pressed={clickable ? selected : undefined}
		>
			{loading && (
				<div className="card-loading-overlay" data-testid="card-loading">
					<div className="card-loading-spinner" />
				</div>
			)}
			{children}
		</StyledCard>
	);
});

// Sub-components
type CardHeaderProps = {
  children: ReactNode;
  className?: string;
  'data-testid'?: string;
};

export const CardHeader: FC<CardHeaderProps> = ({
	children,
	className,
	'data-testid': dataTestId = 'CardHeader',
}) => (
	<div className={`card-header ${className || ''}`} data-testid={dataTestId}>
		{children}
	</div>
);

type CardBodyProps = {
  children: ReactNode;
  className?: string;
  'data-testid'?: string;
};

export const CardBody: FC<CardBodyProps> = ({
	children,
	className,
	'data-testid': dataTestId = 'CardBody',
}) => (
	<div className={`card-body ${className || ''}`} data-testid={dataTestId}>
		{children}
	</div>
);

type CardFooterProps = {
  children: ReactNode;
  className?: string;
  'data-testid'?: string;
};

export const CardFooter: FC<CardFooterProps> = ({
	children,
	className,
	'data-testid': dataTestId = 'CardFooter',
}) => (
	<div className={`card-footer ${className || ''}`} data-testid={dataTestId}>
		{children}
	</div>
);

type CardTitleProps = {
  children: ReactNode;
  className?: string;
  'data-testid'?: string;
};

export const CardTitle: FC<CardTitleProps> = ({
	children,
	className,
	'data-testid': dataTestId = 'CardTitle',
}) => (
	<h3 className={`card-title ${className || ''}`} data-testid={dataTestId}>
		{children}
	</h3>
);

type CardSubtitleProps = {
  children: ReactNode;
  className?: string;
  'data-testid'?: string;
};

export const CardSubtitle: FC<CardSubtitleProps> = ({
	children,
	className,
	'data-testid': dataTestId = 'CardSubtitle',
}) => (
	<p className={`card-subtitle ${className || ''}`} data-testid={dataTestId}>
		{children}
	</p>
);

type CardActionsProps = {
  children: ReactNode;
  className?: string;
  'data-testid'?: string;
};

export const CardActions: FC<CardActionsProps> = ({
	children,
	className,
	'data-testid': dataTestId = 'CardActions',
}) => (
	<div className={`card-actions ${className || ''}`} data-testid={dataTestId}>
		{children}
	</div>
);

type CardImageProps = {
  src: string;
  alt: string;
  className?: string;
  'data-testid'?: string;
};

export const CardImage: FC<CardImageProps> = ({
	src,
	alt,
	className,
	'data-testid': dataTestId = 'CardImage',
}) => (
	<img
		src={src}
		alt={alt}
		className={`card-image ${className || ''}`}
		data-testid={dataTestId}
	/>
);

type CardComponent = FC<CardProps> & {
  Header: FC<CardHeaderProps>;
  Body: FC<CardBodyProps>;
  Footer: FC<CardFooterProps>;
  Title: FC<CardTitleProps>;
  Subtitle: FC<CardSubtitleProps>;
  Actions: FC<CardActionsProps>;
  Image: FC<CardImageProps>;
};

export const Card = CardBase as unknown as CardComponent;

// Attach sub-components to Card
Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;
Card.Title = CardTitle;
Card.Subtitle = CardSubtitle;
Card.Actions = CardActions;
Card.Image = CardImage;
