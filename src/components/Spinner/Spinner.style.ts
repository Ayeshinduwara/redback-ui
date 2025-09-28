import styled, { keyframes } from 'styled-components';
import { ThemeColor, ThemeElementSize } from '../../types';

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

type StyledSpinnerProps = {
  $size: ThemeElementSize;
  $variant: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
  $color?: ThemeColor;
};

export const StyledSpinnerContainer = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${props => props.theme?.spacing?.sm || '0.5rem'};
  
  .spinner-label {
    font-size: ${props => props.theme?.fontSizes?.sm || '0.875rem'};
    color: ${props => props.theme?.colors?.text?.secondary || '#6b7280'};
    font-weight: ${props => props.theme?.fontWeights?.normal || '400'};
  }
`;

export const StyledSpinner = styled.div<StyledSpinnerProps>`
  display: inline-block;
  border-radius: 50%;
  animation: ${spin} 1s linear infinite;
  border: 2px solid transparent;
  
  /* Size variants */
  ${props => {
    const sizeMap = {
      sm: {
        width: '16px',
        height: '16px',
        borderWidth: '2px'
      },
      md: {
        width: '24px',
        height: '24px',
        borderWidth: '3px'
      },
      lg: {
        width: '32px',
        height: '32px',
        borderWidth: '4px'
      }
    };
    
    const size = sizeMap[props.$size];
    return `
      width: ${size.width};
      height: ${size.height};
      border-width: ${size.borderWidth};
    `;
  }}
  
  /* Color variants */
  ${props => {
    const color = props.$color || props.$variant;
    
    const getColorValue = () => {
      switch (color) {
        case 'primary':
          return props.theme?.colors?.primary || '#3b82f6';
        case 'secondary':
          return props.theme?.colors?.secondary || '#6b7280';
        case 'success':
          return props.theme?.colors?.success || '#10b981';
        case 'warning':
          return props.theme?.colors?.warning || '#f59e0b';
        case 'error':
          return props.theme?.colors?.error || '#ef4444';
        case 'info':
          return props.theme?.colors?.info || '#06b6d4';
        default:
          return props.theme?.colors?.[color] || props.theme?.colors?.primary || '#3b82f6';
      }
    };
    
    const colorValue = getColorValue();
    
    return `
      border-top-color: ${colorValue};
      border-right-color: ${colorValue};
      border-bottom-color: transparent;
      border-left-color: transparent;
    `;
  }}
`;
