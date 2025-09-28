import styled, { keyframes } from 'styled-components';
import { ThemeColor, ThemeElementAppearance, ThemeElementSize } from '../../types';
import { readableColor, shade } from 'polished';

const spin = keyframes`
	0% { transform: rotate(0deg); }
	100% { transform: rotate(360deg); }
`;

type StyledButtonProps = {
	$color: ThemeColor;
	$appearance: ThemeElementAppearance;
	$size: ThemeElementSize;
	$loading: boolean;
	$disabled: boolean;
	$iconOnly: boolean;
}

export const StyledButton = styled.button<StyledButtonProps>`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	font-family: ${props => props.theme?.fontFamily?.body || 'inherit'};
	font-weight: ${props => props.theme?.fontWeights?.normal || '400'};
	background: ${props => props.theme?.colors?.[props.$color] || '#3b82f6'};
	color: ${props => readableColor(props.theme?.colors?.[props.$color] || '#3b82f6')};
	text-decoration: underline;
	text-decoration-color: transparent;
	appearance: none;
	border: 0;
	border-radius: 3rem;
	cursor: ${props => props.$disabled ? 'not-allowed' : 'pointer'};
	transition: all 0.3s ease;
	font-size: ${props => props.theme?.fontSizes?.sm || '0.875rem'};
	position: relative;
	overflow: hidden;
	opacity: ${props => props.$disabled ? 0.6 : 1};
	pointer-events: ${props => props.$disabled ? 'none' : 'auto'};

	// Handle appearance
	${props => {
		if(props.$appearance === 'outline') {
			return `
				background: transparent;
				color: ${props.theme?.colors?.[props.$color] || '#3b82f6'};
				border: 1px solid ${props.theme?.colors?.[props.$color] || '#3b82f6'};
			`;
		}
	}};

	// Handle sizes
	${props => {
		const iconOnlyPadding = props.$iconOnly ? '0' : '';
		
		if(props.$size === 'sm') {
			return `
				padding: ${iconOnlyPadding || `${props.theme?.spacing?.xs || '0.25rem'} ${props.theme?.spacing?.md || '1rem'}`};
				font-size: ${props.theme?.fontSizes?.xs || '0.75rem'};
				min-width: ${props.$iconOnly ? '32px' : 'auto'};
				min-height: ${props.$iconOnly ? '32px' : 'auto'};
			`;
		}
		if(props.$size === 'lg') {
			return `
				padding: ${iconOnlyPadding || `${props.theme?.spacing?.sm || '0.5rem'} ${props.theme?.spacing?.xxl || '2rem'}`};
				font-size: ${props.theme?.fontSizes?.default || '1rem'};
				min-width: ${props.$iconOnly ? '48px' : 'auto'};
				min-height: ${props.$iconOnly ? '48px' : 'auto'};
			`;
		}
		return `
			padding: ${iconOnlyPadding || `${props.theme?.spacing?.sm || '0.5rem'} ${props.theme?.spacing?.lg || '1.5rem'}`};
			font-size: 0.875rem;
			min-width: ${props.$iconOnly ? '40px' : 'auto'};
			min-height: ${props.$iconOnly ? '40px' : 'auto'};
		`;
	}};

	&:hover:not(:disabled), &:focus:not(:disabled), &:active:not(:disabled) {
		text-decoration-color: currentColor;
		color: ${props => readableColor(props.theme?.colors?.[props.$color] || '#3b82f6')};
		
		${props => props.$appearance === 'outline' ? `
				background: ${props.theme?.colors?.[props.$color] || '#3b82f6'};
			` : `
				background: ${shade(0.15, props.theme?.colors?.[props.$color] || '#3b82f6')};
			`
		}};
	}

	&:focus {
		outline: 2px solid ${props => props.theme?.colors?.[props.$color] || '#3b82f6'};
		outline-offset: 2px;
	}

	.button-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.button-label {
		white-space: nowrap;
	}
`;

export const StyledButtonContent = styled.div<{ $loading: boolean }>`
	display: flex;
	align-items: center;
	justify-content: center;
	gap: ${props => props.$loading ? '0' : '0.5rem'};
	opacity: ${props => props.$loading ? 0.7 : 1};
	transition: opacity 0.2s ease;
`;

export const StyledSpinner = styled.div<{ $color: ThemeColor; $size: ThemeElementSize }>`
	width: ${props => {
		if (props.$size === 'sm') return '14px';
		if (props.$size === 'lg') return '18px';
		return '16px';
	}};
	height: ${props => {
		if (props.$size === 'sm') return '14px';
		if (props.$size === 'lg') return '18px';
		return '16px';
	}};
	border: 2px solid transparent;
	border-top: 2px solid ${props => readableColor(props.theme?.colors?.[props.$color] || '#3b82f6')};
	border-radius: 50%;
	animation: ${spin} 1s linear infinite;
	flex-shrink: 0;
`;
