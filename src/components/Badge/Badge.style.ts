import styled from 'styled-components';
import { ThemeColor } from '../../types';

type StyledBadgeProps = {
  $variant: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'outline';
  $color?: ThemeColor;
  $size: 'sm' | 'md' | 'lg';
  $dot: boolean;
};

type StyledBadgeContainerProps = {
  $position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
};

export const StyledBadgeContainer = styled.div<StyledBadgeContainerProps>`
  position: relative;
  display: inline-block;
  
  ${props => {
    if (props.$position) {
      const positionMap = {
        'top-right': 'top: 0; right: 0;',
        'top-left': 'top: 0; left: 0;',
        'bottom-right': 'bottom: 0; right: 0;',
        'bottom-left': 'bottom: 0; left: 0;',
      };
      return positionMap[props.$position];
    }
    return '';
  }}
`;

export const StyledBadge = styled.div<StyledBadgeProps>`
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${props => props.theme?.borderRadius?.full || '9999px'};
  font-weight: ${props => props.theme?.fontWeights?.semibold || '600'};
  color: ${props => {
    if (props.$variant === 'outline') {
      return props.theme?.colors?.text?.primary || '#1f2937';
    }
    return '#ffffff';
  }};
  background-color: ${props => {
    if (props.$variant === 'outline') {
      return 'transparent';
    }
    
    const color = props.$color || props.$variant;
    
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
  }};
  border: ${props => {
    if (props.$variant === 'outline') {
      const color = props.$color || 'primary';
      const colorValue = props.theme?.colors?.[color] || props.theme?.colors?.primary || '#3b82f6';
      return `2px solid ${colorValue}`;
    }
    return 'none';
  }};
  
  /* Size variants */
  ${props => {
    const sizeMap = {
      sm: {
        minWidth: props.$dot ? '6px' : '16px',
        height: props.$dot ? '6px' : '16px',
        fontSize: '0.75rem',
        padding: props.$dot ? '0' : '0 4px',
        top: '-6px',
        right: '-6px',
      },
      md: {
        minWidth: props.$dot ? '8px' : '20px',
        height: props.$dot ? '8px' : '20px',
        fontSize: '0.75rem',
        padding: props.$dot ? '0' : '0 6px',
        top: '-8px',
        right: '-8px',
      },
      lg: {
        minWidth: props.$dot ? '10px' : '24px',
        height: props.$dot ? '10px' : '24px',
        fontSize: '0.875rem',
        padding: props.$dot ? '0' : '0 8px',
        top: '-10px',
        right: '-10px',
      }
    };
    
    const size = sizeMap[props.$size];
    return `
      min-width: ${size.minWidth};
      height: ${size.height};
      font-size: ${size.fontSize};
      padding: ${size.padding};
      top: ${size.top};
      right: ${size.right};
    `;
  }}
  
  /* Ensure badge is visible above content */
  z-index: 1;
  
  /* Animation for count changes */
  transition: all 0.2s ease;
  
  /* Hide when count is 0 and showZero is false */
  ${props => props.$dot ? '' : `
    &:empty {
      display: none;
    }
  `}
`;