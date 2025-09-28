import styled from 'styled-components';
import { readableColor, transparentize } from 'polished';

export const StyledValuePicker = styled.div`
	label > div > div {
		background: ${props => props.theme?.colors?.background?.primary || '#ffffff'};
		color: ${props => readableColor(props.theme?.colors?.background?.primary || '#ffffff')};
		cursor: pointer;
		border: 1px solid ${props => props.theme?.colors?.border?.light || '#e5e7eb'};
		border-radius: ${props => props.theme?.borderRadius?.md || '6px'};
		min-height: 40px;
		
		&:hover {
			border-color: ${props => props.theme?.colors?.border?.medium || '#d1d5db'};
		}
		
		&:focus-within {
			border-color: ${props => props.theme?.colors?.primary || '#3b82f6'};
			box-shadow: 0 0 0 3px ${props => transparentize(0.1, props.theme?.colors?.primary || '#3b82f6')};
		}
		
		[data-value] {
			color: ${props => readableColor(props.theme?.colors?.background?.primary || '#ffffff')} !important;
		}
	}
	
	[role="listbox"] {
		border: 1px solid ${props => props.theme?.colors?.border?.light || '#e5e7eb'};
		background: ${props => props.theme?.colors?.background?.primary || '#ffffff'};
		color: ${props => readableColor(props.theme?.colors?.background?.primary || '#ffffff')};
		cursor: pointer;
		border-radius: ${props => props.theme?.borderRadius?.md || '6px'};
		box-shadow: ${props => props.theme?.shadows?.lg || '0 10px 15px -3px rgba(0, 0, 0, 0.1)'};
		z-index: 1000;
		
		[role="option"] {
			color: ${props => readableColor(props.theme?.colors?.background?.primary || '#ffffff')};
			cursor: pointer;
			text-decoration: underline;
			text-decoration-color: transparent;
			padding: 8px 12px;
			border-bottom: 1px solid ${props => props.theme?.colors?.border?.light || '#e5e7eb'};
			
			&:last-child {
				border-bottom: none;
			}
			
			&:hover, &:focus, &:focus-visible, &:active {
				background: ${props => transparentize(0.1, props.theme?.colors?.subtle || '#f3f4f6')};
				color: ${props => readableColor(transparentize(0.9, props.theme?.colors?.subtle || '#f3f4f6'))};
				text-decoration-color: currentColor;
			}
			
			&[aria-selected="true"] {
				background: ${props => props.theme?.colors?.primary || '#3b82f6'};
				color: ${props => readableColor(props.theme?.colors?.primary || '#3b82f6')};
			}
			
			&[aria-disabled="true"] {
				opacity: 0.5;
				cursor: not-allowed;
			}
		}
	}
	
	/* Search input styling */
	input[type="text"] {
		color: ${props => props.theme?.colors?.text?.primary || '#1f2937'};
		font-size: ${props => props.theme?.fontSizes?.sm || '0.875rem'};
		
		&::placeholder {
			color: ${props => props.theme?.colors?.text?.secondary || '#6b7280'};
		}
	}
	
	/* Loading indicator */
	[class*="loading"] {
		color: ${props => props.theme?.colors?.primary || '#3b82f6'};
	}
`;

export const StyledValuePickerLabel = styled.label`
	span {
		font-size: ${props => props.theme?.fontSizes?.sm || '0.875rem'};
		font-weight: ${props => props.theme?.fontWeights?.medium || '500'};
		color: ${props => props.theme?.colors?.text?.primary || '#1f2937'};
		display: block;
		margin-bottom: 4px;
	}
`;

export const StyledMultiValue = styled.div`
	display: inline-flex;
	align-items: center;
	background: ${props => props.theme?.colors?.primary || '#3b82f6'};
	color: ${props => readableColor(props.theme?.colors?.primary || '#3b82f6')};
	border-radius: ${props => props.theme?.borderRadius?.sm || '4px'};
	padding: 2px 6px;
	margin: 2px;
	font-size: ${props => props.theme?.fontSizes?.xs || '0.75rem'};
	max-width: 200px;
`;

export const StyledMultiValueLabel = styled.span`
	flex: 1;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
	margin-right: 4px;
`;

export const StyledMultiValueRemove = styled.button`
	background: none;
	border: none;
	color: inherit;
	cursor: pointer;
	padding: 0;
	margin: 0;
	font-size: 14px;
	line-height: 1;
	opacity: 0.7;
	transition: opacity 0.2s ease;
	
	&:hover {
		opacity: 1;
	}
	
	&:focus {
		outline: 2px solid currentColor;
		outline-offset: 2px;
	}
`;

export const StyledClearButton = styled.button`
	background: none;
	border: 1px solid ${props => props.theme?.colors?.border?.light || '#e5e7eb'};
	color: ${props => props.theme?.colors?.text?.secondary || '#6b7280'};
	cursor: pointer;
	padding: 4px 8px;
	border-radius: ${props => props.theme?.borderRadius?.sm || '4px'};
	font-size: ${props => props.theme?.fontSizes?.xs || '0.75rem'};
	transition: all 0.2s ease;
	
	&:hover:not(:disabled) {
		background: ${props => props.theme?.colors?.background?.secondary || '#f3f4f6'};
		border-color: ${props => props.theme?.colors?.border?.medium || '#d1d5db'};
	}
	
	&:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}
	
	&:focus {
		outline: 2px solid ${props => props.theme?.colors?.primary || '#3b82f6'};
		outline-offset: 2px;
	}
`;

export const StyledSelectAllButton = styled.button`
	background: ${props => props.theme?.colors?.primary || '#3b82f6'};
	border: 1px solid ${props => props.theme?.colors?.primary || '#3b82f6'};
	color: ${props => readableColor(props.theme?.colors?.primary || '#3b82f6')};
	cursor: pointer;
	padding: 4px 8px;
	border-radius: ${props => props.theme?.borderRadius?.sm || '4px'};
	font-size: ${props => props.theme?.fontSizes?.xs || '0.75rem'};
	transition: all 0.2s ease;
	
	&:hover:not(:disabled) {
		background: ${props => props.theme?.colors?.primary || '#3b82f6'};
		opacity: 0.9;
	}
	
	&:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}
	
	&:focus {
		outline: 2px solid ${props => props.theme?.colors?.primary || '#3b82f6'};
		outline-offset: 2px;
	}
`;