import styled from 'styled-components';
import { ThemeColor } from '../../types';

type StyledProgressProps = {
  $size: 'sm' | 'md' | 'lg';
};

type StyledProgressBarProps = {
  $variant: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
  $color?: ThemeColor;
  $size: 'sm' | 'md' | 'lg';
};

type StyledCircularProgressProps = {
  $size: 'sm' | 'md' | 'lg';
};

type StyledCircularProgressCircleProps = {
  $variant: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
  $color?: ThemeColor;
};

export const StyledProgress = styled.div<StyledProgressProps>`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme?.spacing?.xs || '0.25rem'};
  width: 100%;
  
  ${props => {
    const sizeMap = {
      sm: {
        height: '4px',
        fontSize: '0.75rem'
      },
      md: {
        height: '6px',
        fontSize: '0.875rem'
      },
      lg: {
        height: '8px',
        fontSize: '1rem'
      }
    };
    
    const size = sizeMap[props.$size];
    return `
      .progress-bar {
        height: ${size.height};
      }
      .progress-label {
        font-size: ${size.fontSize};
      }
    `;
  }}
`;

export const StyledProgressBar = styled.div<StyledProgressBarProps>`
  position: relative;
  background-color: ${props => props.theme?.colors?.background?.secondary || '#f3f4f6'};
  border-radius: ${props => props.theme?.borderRadius?.full || '9999px'};
  overflow: hidden;
  height: ${props => {
    const sizeMap = {
      sm: '4px',
      md: '6px',
      lg: '8px'
    };
    return sizeMap[props.$size];
  }};
  
  .progress-fill {
    height: 100%;
    background-color: ${props => {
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
    border-radius: ${props => props.theme?.borderRadius?.full || '9999px'};
    transition: width 0.3s ease;
    position: relative;
    overflow: hidden;
    
    &::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(
        90deg,
        transparent,
        rgba(255, 255, 255, 0.2),
        transparent
      );
      animation: shimmer 2s infinite;
    }
  }
  
  @keyframes shimmer {
    0% {
      transform: translateX(-100%);
    }
    100% {
      transform: translateX(100%);
    }
  }
`;

export const StyledProgressLabel = styled.div`
  font-size: ${props => props.theme?.fontSizes?.sm || '0.875rem'};
  font-weight: ${props => props.theme?.fontWeights?.medium || '500'};
  color: ${props => props.theme?.colors?.text?.secondary || '#6b7280'};
  text-align: center;
`;

export const StyledCircularProgress = styled.div<StyledCircularProgressProps>`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  
  ${props => {
    const sizeMap = {
      sm: '60px',
      md: '80px',
      lg: '100px'
    };
    return `
      width: ${sizeMap[props.$size]};
      height: ${sizeMap[props.$size]};
    `;
  }}
`;

export const StyledCircularProgressSvg = styled.svg`
  transform: rotate(-90deg);
  width: 100%;
  height: 100%;
`;

export const StyledCircularProgressCircle = styled.circle<StyledCircularProgressCircleProps>`
  fill: none;
  stroke-linecap: round;
  transition: stroke-dashoffset 0.3s ease;
  
  &:first-of-type {
    stroke: ${props => props.theme?.colors?.background?.secondary || '#f3f4f6'};
  }
  
  &:last-of-type {
    stroke: ${props => {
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
  }
`;
