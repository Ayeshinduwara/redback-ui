import styled, { keyframes } from 'styled-components';

const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translateX(100%);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const slideOut = keyframes`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(100%);
  }
`;

const slideInLeft = keyframes`
  from {
    opacity: 0;
    transform: translateX(-100%);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const slideOutLeft = keyframes`
  from {
    opacity: 1;
    transform: translateX(0);
  }
  to {
    opacity: 0;
    transform: translateX(-100%);
  }
`;

const slideInTop = keyframes`
  from {
    opacity: 0;
    transform: translateY(-100%);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const slideOutTop = keyframes`
  from {
    opacity: 1;
    transform: translateY(0);
  }
  to {
    opacity: 0;
    transform: translateY(-100%);
  }
`;

const slideInBottom = keyframes`
  from {
    opacity: 0;
    transform: translateY(100%);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const slideOutBottom = keyframes`
  from {
    opacity: 1;
    transform: translateY(0);
  }
  to {
    opacity: 0;
    transform: translateY(100%);
  }
`;

type StyledToastProps = {
  $type: 'success' | 'error' | 'warning' | 'info';
  $isVisible: boolean;
  $position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'top-center' | 'bottom-center';
};

type StyledToastContainerProps = {
  $position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'top-center' | 'bottom-center';
};

export const StyledToastContainer = styled.div<StyledToastContainerProps>`
  position: fixed;
  z-index: 10000;
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme?.spacing?.sm || '0.5rem'};
  padding: ${props => props.theme?.spacing?.md || '1rem'};
  pointer-events: none;
  
  ${props => {
    switch (props.$position) {
      case 'top-left':
        return `
          top: 0;
          left: 0;
        `;
      case 'top-right':
        return `
          top: 0;
          right: 0;
        `;
      case 'bottom-left':
        return `
          bottom: 0;
          left: 0;
        `;
      case 'bottom-right':
        return `
          bottom: 0;
          right: 0;
        `;
      case 'top-center':
        return `
          top: 0;
          left: 50%;
          transform: translateX(-50%);
        `;
      case 'bottom-center':
        return `
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
        `;
      default:
        return `
          top: 0;
          right: 0;
        `;
    }
  }}
`;

export const StyledToast = styled.div<StyledToastProps>`
  background-color: ${props => props.theme?.colors?.background?.primary || '#ffffff'};
  border-radius: ${props => props.theme?.borderRadius?.lg || '8px'};
  box-shadow: ${props => props.theme?.shadows?.lg || '0 10px 15px -3px rgba(0, 0, 0, 0.1)'};
  border-left: 4px solid ${props => {
    switch (props.$type) {
      case 'success':
        return props.theme?.colors?.success || '#10b981';
      case 'error':
        return props.theme?.colors?.error || '#ef4444';
      case 'warning':
        return props.theme?.colors?.warning || '#f59e0b';
      case 'info':
      default:
        return props.theme?.colors?.info || '#06b6d4';
    }
  }};
  min-width: 300px;
  max-width: 400px;
  pointer-events: auto;
  animation: ${props => {
    if (!props.$isVisible) {
      switch (props.$position) {
        case 'top-left':
        case 'bottom-left':
          return slideOutLeft;
        case 'top-center':
          return slideOutTop;
        case 'bottom-center':
          return slideOutBottom;
        default:
          return slideOut;
      }
    } else {
      switch (props.$position) {
        case 'top-left':
        case 'bottom-left':
          return slideInLeft;
        case 'top-center':
          return slideInTop;
        case 'bottom-center':
          return slideInBottom;
        default:
          return slideIn;
      }
    }
  }} 0.3s ease-out;
`;

export const StyledToastContent = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${props => props.theme?.spacing?.sm || '0.5rem'};
  padding: ${props => props.theme?.spacing?.md || '1rem'};
  
  .toast-icon {
    font-size: ${props => props.theme?.fontSizes?.lg || '1.125rem'};
    font-weight: ${props => props.theme?.fontWeights?.bold || '700'};
    color: ${props => props.theme?.colors?.text?.primary || '#1f2937'};
    flex-shrink: 0;
    margin-top: 2px;
  }
  
  .toast-body {
    flex: 1;
    min-width: 0;
  }
  
  .toast-title {
    font-size: ${props => props.theme?.fontSizes?.sm || '0.875rem'};
    font-weight: ${props => props.theme?.fontWeights?.semibold || '600'};
    color: ${props => props.theme?.colors?.text?.primary || '#1f2937'};
    margin-bottom: ${props => props.theme?.spacing?.xs || '0.25rem'};
    line-height: 1.4;
  }
  
  .toast-message {
    font-size: ${props => props.theme?.fontSizes?.sm || '0.875rem'};
    color: ${props => props.theme?.colors?.text?.secondary || '#6b7280'};
    line-height: 1.5;
  }
`;

export const StyledToastCloseButton = styled.button`
  background: none;
  border: none;
  font-size: ${props => props.theme?.fontSizes?.lg || '1.125rem'};
  color: ${props => props.theme?.colors?.text?.tertiary || '#9ca3af'};
  cursor: pointer;
  padding: ${props => props.theme?.spacing?.xs || '0.25rem'};
  border-radius: ${props => props.theme?.borderRadius?.sm || '4px'};
  transition: all 0.2s ease;
  flex-shrink: 0;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  
  &:hover {
    color: ${props => props.theme?.colors?.text?.primary || '#1f2937'};
    background-color: ${props => props.theme?.colors?.background?.secondary || '#f3f4f6'};
  }
  
  &:focus {
    outline: 2px solid ${props => props.theme?.colors?.primary || '#3b82f6'};
    outline-offset: 2px;
  }
`;
