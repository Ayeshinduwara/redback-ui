import styled, { keyframes } from 'styled-components';

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

export const StyledCard = styled.div<{
  $variant: 'elevated' | 'outlined' | 'filled';
  $hoverable: boolean;
  $clickable: boolean;
  $loading: boolean;
  $selected: boolean;
}>`
  position: relative;
  display: flex;
  flex-direction: column;
  background: ${props => {
    if (props.$variant === 'filled') {
      return props.theme?.colors?.background?.secondary || '#f8f9fa';
    }
    return props.theme?.colors?.background?.primary || '#ffffff';
  }};
  border-radius: ${props => props.theme?.borderRadius?.md || '8px'};
  overflow: hidden;
  transition: all 0.2s ease-in-out;
  animation: ${fadeIn} 0.2s ease-in-out;

  /* Variant styles */
  ${props => {
    switch (props.$variant) {
      case 'elevated':
        return `
          box-shadow: ${props.theme?.shadows?.sm || '0 1px 3px rgba(0, 0, 0, 0.1)'};
          border: none;
        `;
      case 'outlined':
        return `
          border: 1px solid ${props.theme?.colors?.border?.primary || '#e5e7eb'};
          box-shadow: none;
        `;
      case 'filled':
        return `
          border: none;
          box-shadow: none;
        `;
      default:
        return '';
    }
  }}

  /* Hover effects */
  ${props => props.$hoverable && `
    &:hover {
      transform: translateY(-2px);
      box-shadow: ${props.theme?.shadows?.lg || '0 10px 25px rgba(0, 0, 0, 0.15)'};
    }
  `}

  /* Clickable styles */
  ${props => props.$clickable && `
    cursor: pointer;
    user-select: none;
    
    &:hover {
      transform: translateY(-1px);
      box-shadow: ${props.theme?.shadows?.md || '0 4px 12px rgba(0, 0, 0, 0.15)'};
    }
    
    &:active {
      transform: translateY(0);
      box-shadow: ${props.theme?.shadows?.sm || '0 1px 3px rgba(0, 0, 0, 0.1)'};
    }
    
    &:focus {
      outline: 2px solid ${props.theme?.colors?.primary || '#3b82f6'};
      outline-offset: 2px;
    }
  `}

  /* Selected state */
  ${props => props.$selected && `
    border: 2px solid ${props.theme?.colors?.primary || '#3b82f6'};
    box-shadow: 0 0 0 3px ${props.theme?.colors?.primary || '#3b82f6'}20;
  `}

  /* Loading state */
  ${props => props.$loading && `
    pointer-events: none;
    opacity: 0.7;
  `}

  /* Card sections */
  .card-header {
    padding: ${props => props.theme?.spacing?.md || '16px'};
    border-bottom: 1px solid ${props => props.theme?.colors?.border?.light || '#f3f4f6'};
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${props => props.theme?.spacing?.sm || '8px'};
    min-height: 60px;
  }

  .card-body {
    padding: ${props => props.theme?.spacing?.md || '16px'};
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: ${props => props.theme?.spacing?.sm || '8px'};
  }

  .card-footer {
    padding: ${props => props.theme?.spacing?.md || '16px'};
    border-top: 1px solid ${props => props.theme?.colors?.border?.light || '#f3f4f6'};
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: ${props => props.theme?.spacing?.sm || '8px'};
    min-height: 60px;
  }

  .card-title {
    margin: 0;
    font-size: ${props => props.theme?.typography?.fontSize?.lg || '1.125rem'};
    font-weight: ${props => props.theme?.typography?.fontWeight?.semibold || '600'};
    color: ${props => props.theme?.colors?.text?.primary || '#1f2937'};
    line-height: 1.4;
  }

  .card-subtitle {
    margin: 0;
    font-size: ${props => props.theme?.typography?.fontSize?.sm || '0.875rem'};
    font-weight: ${props => props.theme?.typography?.fontWeight?.normal || '400'};
    color: ${props => props.theme?.colors?.text?.secondary || '#6b7280'};
    line-height: 1.5;
  }

  .card-actions {
    display: flex;
    align-items: center;
    gap: ${props => props.theme?.spacing?.xs || '4px'};
    margin-left: auto;
  }

  .card-image {
    width: 100%;
    height: auto;
    object-fit: cover;
    display: block;
  }

  /* Loading overlay */
  .card-loading-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255, 255, 255, 0.8);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
  }

  .card-loading-spinner {
    width: 24px;
    height: 24px;
    border: 2px solid ${props => props.theme?.colors?.border?.light || '#f3f4f6'};
    border-top: 2px solid ${props => props.theme?.colors?.primary || '#3b82f6'};
    border-radius: 50%;
    animation: ${spin} 1s linear infinite;
  }

  /* Responsive design */
  @media (max-width: 768px) {
    .card-header,
    .card-body,
    .card-footer {
      padding: ${props => props.theme?.spacing?.sm || '12px'};
    }
    
    .card-title {
      font-size: ${props => props.theme?.typography?.fontSize?.base || '1rem'};
    }
  }
`;
