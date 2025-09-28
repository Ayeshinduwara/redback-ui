import styled from 'styled-components';

export const StyledPagination = styled.div`
	display: flex;
	align-items: center;
	justify-content: center;
	gap: ${props => props.theme?.spacing?.md || '1rem'};
	flex-wrap: wrap;
`;

export const StyledPaginationList = styled.div`
	display: flex;
	align-items: center;
	gap: ${props => props.theme?.spacing?.xs || '0.25rem'};
`;

export const StyledPaginationButton = styled.button<{ $active?: boolean }>`
	display: flex;
	align-items: center;
	justify-content: center;
	min-width: ${props => props.theme?.spacing?.lg || '2rem'};
	height: ${props => props.theme?.spacing?.lg || '2rem'};
	padding: ${props => props.theme?.spacing?.xs || '0.25rem'};
	border: 1px solid ${props => props.theme?.colors?.border?.light || '#e5e7eb'};
	border-radius: ${props => props.theme?.borderRadius?.md || '6px'};
	background-color: ${props => 
		props.$active 
			? props.theme?.colors?.primary || '#3b82f6'
			: props.theme?.colors?.background?.primary || '#ffffff'
	};
	color: ${props => 
		props.$active 
			? props.theme?.colors?.background?.primary || '#ffffff'
			: props.theme?.colors?.text?.primary || '#1f2937'
	};
	font-size: ${props => props.theme?.fontSizes?.sm || '0.875rem'};
	font-weight: ${props => props.$active ? props.theme?.fontWeights?.medium || '500' : props.theme?.fontWeights?.normal || '400'};
	cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
	transition: all 0.2s ease;
	
	&:hover:not(:disabled) {
		background-color: ${props => 
			props.$active 
				? props.theme?.colors?.primary || '#3b82f6'
				: props.theme?.colors?.background?.secondary || '#f3f4f6'
		};
		border-color: ${props => 
			props.$active 
				? props.theme?.colors?.primary || '#3b82f6'
				: props.theme?.colors?.border?.medium || '#d1d5db'
		};
	}
	
	&:focus {
		outline: 2px solid ${props => props.theme?.colors?.primary || '#3b82f6'};
		outline-offset: 2px;
	}
	
	&:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}
	
	&[aria-current="page"] {
		background-color: ${props => props.theme?.colors?.primary || '#3b82f6'};
		color: ${props => props.theme?.colors?.background?.primary || '#ffffff'};
		font-weight: ${props => props.theme?.fontWeights?.semibold || '600'};
	}
`;

export const StyledPaginationInfo = styled.span`
	font-size: ${props => props.theme?.fontSizes?.sm || '0.875rem'};
	color: ${props => props.theme?.colors?.text?.secondary || '#6b7280'};
	font-weight: ${props => props.theme?.fontWeights?.medium || '500'};
	
	@media (max-width: 640px) {
		display: none;
	}
`;
