import styled, { keyframes } from 'styled-components';
import { getLuminance, shade, tint } from 'polished';

const fadeIn = keyframes`
	from { opacity: 0; }
	to { opacity: 1; }
`;

const slideIn = keyframes`
	from { 
		opacity: 0;
		transform: translate(-50%, -60%);
	}
	to { 
		opacity: 1;
		transform: translate(-50%, -50%);
	}
`;

const slideInFullscreen = keyframes`
	from { 
		opacity: 0;
		transform: translateY(-100%);
	}
	to { 
		opacity: 1;
		transform: translateY(0);
	}
`;

type ModalSize = 'sm' | 'md' | 'lg' | 'fullscreen';

export const StyledModalOverlay = styled.div`
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background-color: rgba(0, 0, 0, 0.5);
	display: flex;
	align-items: center;
	justify-content: center;
	z-index: 10000;
	animation: ${fadeIn} 0.2s ease-out;
	padding: ${props => props.theme?.spacing?.md || '16px'};
`;

export const StyledModalContent = styled.div<{ $size: ModalSize }>`
	position: relative;
	background-color: ${(props) => {
		const bgColor = props.theme?.colors?.background?.primary || '#ffffff';
		const isDark = getLuminance(bgColor) < 0.5;
		return isDark ? tint(0.1, bgColor) : 'white';
	}};
	border-radius: ${props => props.theme?.borderRadius?.lg || '8px'};
	box-shadow: ${props => props.theme?.shadows?.xl || '0 25px 50px -12px rgba(0, 0, 0, 0.25)'};
	display: flex;
	flex-direction: column;
	max-height: 90vh;
	overflow: hidden;
	animation: ${props => props.$size === 'fullscreen' ? slideInFullscreen : slideIn} 0.3s ease-out;
	outline: none;

	/* Size variants */
	${props => {
		switch (props.$size) {
			case 'sm':
				return `
					width: 100%;
					max-width: 400px;
				`;
			case 'md':
				return `
					width: 100%;
					max-width: 600px;
				`;
			case 'lg':
				return `
					width: 100%;
					max-width: 800px;
				`;
			case 'fullscreen':
				return `
					width: 100vw;
					height: 100vh;
					max-width: none;
					max-height: none;
					border-radius: 0;
				`;
			default:
				return `
					width: 100%;
					max-width: 600px;
				`;
		}
	}}

	/* Modal sections */
	.modal-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: ${props => props.theme?.spacing?.lg || '24px'};
		border-bottom: 1px solid ${props => props.theme?.colors?.border?.light || '#e5e7eb'};
		flex-shrink: 0;
	}

	.modal-header-content {
		flex: 1;
		min-width: 0;
	}

	.modal-close-button {
		background: none;
		border: none;
		font-size: ${props => props.theme?.fontSizes?.xl || '1.5rem'};
		cursor: pointer;
		padding: ${props => props.theme?.spacing?.xs || '4px'};
		line-height: 1;
		color: ${props => props.theme?.colors?.text?.secondary || '#6b7280'};
		transition: color 0.2s ease;
		border-radius: ${props => props.theme?.borderRadius?.sm || '4px'};
		display: flex;
		align-items: center;
		justify-content: center;
		width: 32px;
		height: 32px;

		&:hover {
			color: ${props => props.theme?.colors?.text?.primary || '#1f2937'};
			background-color: ${props => props.theme?.colors?.background?.secondary || '#f3f4f6'};
		}

		&:focus {
			outline: 2px solid ${props => props.theme?.colors?.primary || '#3b82f6'};
			outline-offset: 2px;
		}
	}

	.modal-body {
		padding: ${props => props.theme?.spacing?.lg || '24px'};
		flex: 1;
		overflow-y: auto;
		color: ${props => props.theme?.colors?.text?.primary || '#1f2937'};
		line-height: 1.6;
	}

	.modal-footer {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		gap: ${props => props.theme?.spacing?.sm || '8px'};
		padding: ${props => props.theme?.spacing?.lg || '24px'};
		border-top: 1px solid ${props => props.theme?.colors?.border?.light || '#e5e7eb'};
		flex-shrink: 0;
	}

	.modal-title {
		margin: 0;
		font-size: ${props => props.theme?.fontSizes?.xl || '1.25rem'};
		font-weight: ${props => props.theme?.fontWeights?.semibold || '600'};
		color: ${props => props.theme?.colors?.text?.primary || '#1f2937'};
		line-height: 1.4;
	}

	/* Responsive design */
	@media (max-width: 768px) {
		.modal-header,
		.modal-body,
		.modal-footer {
			padding: ${props => props.theme?.spacing?.md || '16px'};
		}

		${props => props.$size === 'fullscreen' ? '' : `
			margin: ${props.theme?.spacing?.sm || '8px'};
			max-height: calc(100vh - ${props.theme?.spacing?.md || '16px'});
		`}
	}

	/* Focus styles */
	&:focus {
		outline: none;
	}
`;
