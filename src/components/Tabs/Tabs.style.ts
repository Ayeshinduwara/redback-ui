import styled from 'styled-components';

type TabsOrientation = 'horizontal' | 'vertical';

export const StyledTabs = styled.div<{ $orientation: TabsOrientation }>`
	display: flex;
	flex-direction: ${props => props.$orientation === 'vertical' ? 'row' : 'column'};
	width: 100%;
`;

export const StyledTabsList = styled.div`
	display: flex;
	border-bottom: 1px solid ${props => props.theme?.colors?.border?.light || '#e5e7eb'};
	margin-bottom: ${props => props.theme?.spacing?.md || '1rem'};
	overflow-x: auto;
	
	&::-webkit-scrollbar {
		height: 4px;
	}
	
	&::-webkit-scrollbar-track {
		background: ${props => props.theme?.colors?.background?.secondary || '#f3f4f6'};
	}
	
	&::-webkit-scrollbar-thumb {
		background: ${props => props.theme?.colors?.border?.medium || '#d1d5db'};
		border-radius: 2px;
	}
`;

export const StyledTabsTab = styled.button<{ $active: boolean; $disabled: boolean }>`
	display: flex;
	align-items: center;
	justify-content: center;
	padding: ${props => props.theme?.spacing?.sm || '0.5rem'} ${props => props.theme?.spacing?.md || '1rem'};
	border: none;
	border-bottom: 2px solid transparent;
	background: none;
	color: ${props => 
		props.$disabled 
			? props.theme?.colors?.text?.tertiary || '#9ca3af'
			: props.$active 
				? props.theme?.colors?.primary || '#3b82f6'
				: props.theme?.colors?.text?.secondary || '#6b7280'
	};
	font-size: ${props => props.theme?.fontSizes?.sm || '0.875rem'};
	font-weight: ${props => props.$active ? props.theme?.fontWeights?.medium || '500' : props.theme?.fontWeights?.normal || '400'};
	cursor: ${props => props.$disabled ? 'not-allowed' : 'pointer'};
	transition: all 0.2s ease;
	white-space: nowrap;
	min-height: ${props => props.theme?.spacing?.xl || '2.5rem'};
	
	&:hover:not(:disabled) {
		color: ${props => props.theme?.colors?.primary || '#3b82f6'};
		background-color: ${props => props.theme?.colors?.background?.secondary || '#f3f4f6'};
	}
	
	&:focus {
		outline: 2px solid ${props => props.theme?.colors?.primary || '#3b82f6'};
		outline-offset: -2px;
	}
	
	&:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}
	
	${props => props.$active && `
		border-bottom-color: ${props.theme?.colors?.primary || '#3b82f6'};
		color: ${props.theme?.colors?.primary || '#3b82f6'};
		font-weight: ${props.theme?.fontWeights?.medium || '500'};
	`}
`;

export const StyledTabsPanel = styled.div`
	padding: ${props => props.theme?.spacing?.md || '1rem'};
	background-color: ${props => props.theme?.colors?.background?.primary || '#ffffff'};
	border-radius: ${props => props.theme?.borderRadius?.md || '6px'};
	min-height: 100px;
`;

export const StyledTabsContent = styled.div`
	display: flex;
	flex-direction: column;
	gap: ${props => props.theme?.spacing?.md || '1rem'};
`;
