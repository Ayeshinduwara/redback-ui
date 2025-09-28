import { FC, ReactNode, useCallback } from 'react';
import { StyledButton, StyledButtonContent, StyledSpinner } from './Button.style';
import { ThemeColor, ThemeElementAppearance, ThemeElementSize } from '../../types';

type ButtonProps = {
	label: string;
	color?: ThemeColor;
	onClick: () => void;
	appearance?: ThemeElementAppearance;
	size?: ThemeElementSize;
	loading?: boolean;
	disabled?: boolean;
	icon?: React.ComponentType<{ className?: string; size?: number }>;
	iconPosition?: 'left' | 'right';
	iconOnly?: boolean;
	className?: string;
	'data-testid'?: string;
}

export const Button: FC<ButtonProps> = ({
	label,
	color = 'primary',
	onClick,
	appearance = 'solid',
	size = 'md',
	loading = false,
	disabled = false,
	icon: Icon,
	iconPosition = 'left',
	iconOnly = false,
	className,
	'data-testid': dataTestId = 'Button',
}) => {
	const handleClick = useCallback(() => {
		if (!loading && !disabled && onClick) {
			onClick();
		}
	}, [loading, disabled, onClick]);

	const isDisabled = disabled || loading;

	const renderIcon = () => {
		if (!Icon) return null;
		
		const iconSize = size === 'sm' ? 16 : size === 'lg' ? 20 : 18;
		
		return (
			<Icon 
				className="button-icon" 
				size={iconSize}
				data-testid="button-icon"
			/>
		);
	};

	const renderContent = () => {
		if (iconOnly) {
			return renderIcon();
		}

		const iconElement = renderIcon();
		
		return (
			<>
				{iconPosition === 'left' && iconElement}
				{!loading && <span className="button-label">{label}</span>}
				{iconPosition === 'right' && iconElement}
			</>
		);
	};

	return (
		<StyledButton 
			data-testid={dataTestId}
			onClick={handleClick} 
			$color={color} 
			$appearance={appearance} 
			$size={size}
			$loading={loading}
			$disabled={isDisabled}
			$iconOnly={iconOnly}
			disabled={isDisabled}
			className={className}
			aria-disabled={isDisabled}
			aria-label={iconOnly ? label : undefined}
		>
			<StyledButtonContent $loading={loading}>
				{loading && <StyledSpinner $color={color} $size={size} data-testid="button-spinner" />}
				{renderContent()}
			</StyledButtonContent>
		</StyledButton>
	);
};
