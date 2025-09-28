import styled from 'styled-components';

export const StyledBreadcrumb = styled.ol`
	display: flex;
	align-items: center;
	flex-wrap: wrap;
	list-style: none;
	margin: 0;
	padding: 0;
	gap: ${props => props.theme?.spacing?.xs || '0.25rem'};
`;

export const StyledBreadcrumbItem = styled.li`
	display: flex;
	align-items: center;
	color: ${props => props.theme?.colors?.text?.secondary || '#6b7280'};
	font-size: ${props => props.theme?.fontSizes?.sm || '0.875rem'};
	
	&[aria-current="page"] {
		color: ${props => props.theme?.colors?.text?.primary || '#1f2937'};
		font-weight: ${props => props.theme?.fontWeights?.medium || '500'};
	}
`;

export const StyledBreadcrumbLink = styled.a`
	color: inherit;
	text-decoration: none;
	transition: color 0.2s ease;
	
	&:hover {
		color: ${props => props.theme?.colors?.primary || '#3b82f6'};
		text-decoration: underline;
	}
	
	&:focus {
		outline: 2px solid ${props => props.theme?.colors?.primary || '#3b82f6'};
		outline-offset: 2px;
		border-radius: ${props => props.theme?.borderRadius?.sm || '4px'};
	}
`;

export const StyledBreadcrumbSeparator = styled.span`
	color: ${props => props.theme?.colors?.text?.tertiary || '#9ca3af'};
	font-size: ${props => props.theme?.fontSizes?.sm || '0.875rem'};
	margin: 0 ${props => props.theme?.spacing?.xs || '0.25rem'};
	user-select: none;
`;
