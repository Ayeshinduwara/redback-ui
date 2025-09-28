import styled from 'styled-components';
import { tint } from 'polished';

type InputSize = 'sm' | 'md' | 'lg';
type InputVariant = 'error' | 'success' | 'warning' | 'default';

type StyledInputWrapperProps = {
  className?: string;
};

type StyledLabelProps = {
  $size: InputSize;
  $required: boolean;
  $disabled: boolean;
};

type StyledInputProps = {
  $size: InputSize;
  $variant: InputVariant;
  $disabled: boolean;
  $readonly: boolean;
  $focused: boolean;
  $hasLeftIcon: boolean;
  $hasRightIcon: boolean;
};

type StyledHelperTextProps = {
  $variant: InputVariant;
  $size: InputSize;
  $disabled: boolean;
};

type StyledCharCountProps = {
  $size: InputSize;
  $disabled: boolean;
  $isOverLimit: boolean;
};

export const StyledInputWrapper = styled.div<StyledInputWrapperProps>`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
`;

export const StyledLabel = styled.label<StyledLabelProps>`
  display: block;
  margin-bottom: ${props => props.theme?.spacing?.xs || '0.25rem'};
  font-family: ${props => props.theme?.fontFamily?.body || 'system-ui, -apple-system, sans-serif'};
  font-weight: ${props => props.theme?.fontWeights?.semibold || '600'};
  color: ${props => {
    if (props.$disabled) return props.theme?.colors?.subtle || '#b3a7b7';
    return props.theme?.colors?.dark || '#0e080e';
  }};
  font-size: ${props => {
    switch (props.$size) {
      case 'sm': return props.theme?.fontSizes?.sm || '0.875rem';
      case 'lg': return props.theme?.fontSizes?.default || '1rem';
      default: return props.theme?.fontSizes?.sm || '0.875rem';
    }
  }};
  
  span[aria-label="required"] {
    color: ${props => props.theme?.colors?.error || '#84213A'};
    margin-left: 2px;
  }
`;

export const StyledInput = styled.input<StyledInputProps>`
  width: 100%;
  font-family: ${props => props.theme?.fontFamily?.body || 'system-ui, -apple-system, sans-serif'};
  font-size: ${props => {
    switch (props.$size) {
      case 'sm': return props.theme?.fontSizes?.sm || '0.875rem';
      case 'lg': return props.theme?.fontSizes?.default || '1rem';
      default: return props.theme?.fontSizes?.sm || '0.875rem';
    }
  }};
  font-weight: ${props => props.theme?.fontWeights?.normal || '400'};
  line-height: 1.5;
  
  /* Size-based padding */
  padding: ${props => {
    const basePadding = props.$size === 'sm' ? '0.5rem' : props.$size === 'lg' ? '0.875rem' : '0.75rem';
    const horizontalPadding = props.$size === 'sm' ? '0.75rem' : props.$size === 'lg' ? '1rem' : '0.875rem';
    
    // Adjust for icons
    if (props.$hasLeftIcon) {
      return `${basePadding} ${horizontalPadding} ${basePadding} 2.5rem`;
    }
    if (props.$hasRightIcon) {
      return `${basePadding} 2.5rem ${basePadding} ${horizontalPadding}`;
    }
    if (props.$hasLeftIcon && props.$hasRightIcon) {
      return `${basePadding} 2.5rem ${basePadding} 2.5rem`;
    }
    return `${basePadding} ${horizontalPadding}`;
  }};
  
  /* Base styling */
  border: 1px solid ${props => {
    if (props.$disabled) return props.theme?.colors?.subtle || '#b3a7b7';
    if (props.$variant === 'error') return props.theme?.colors?.error || '#84213A';
    if (props.$variant === 'success') return props.theme?.colors?.success || '#00b285';
    if (props.$variant === 'warning') return props.theme?.colors?.warning || '#f0ad4e';
    return props.theme?.colors?.subtle || '#b3a7b7';
  }};
  
  border-radius: 4px;
  background-color: ${props => {
    if (props.$disabled) return props.theme?.colors?.light || '#f8f9fa';
    if (props.$readonly) return tint(0.1, props.theme?.colors?.light || '#f8f9fa');
    return props.theme?.colors?.background || '#ffffff';
  }};
  
  color: ${props => {
    if (props.$disabled) return props.theme?.colors?.subtle || '#b3a7b7';
    return props.theme?.colors?.dark || '#0e080e';
  }};
  
  transition: all 0.2s ease-in-out;
  
  /* Focus state */
  &:focus {
    outline: none;
    border-color: ${props => {
      if (props.$variant === 'error') return props.theme?.colors?.error || '#84213A';
      if (props.$variant === 'success') return props.theme?.colors?.success || '#00b285';
      if (props.$variant === 'warning') return props.theme?.colors?.warning || '#f0ad4e';
      return props.theme?.colors?.primary || '#84213A';
    }};
    box-shadow: 0 0 0 2px ${props => {
      const color = props.$variant === 'error' ? (props.theme?.colors?.error || '#84213A') :
                   props.$variant === 'success' ? (props.theme?.colors?.success || '#00b285') :
                   props.$variant === 'warning' ? (props.theme?.colors?.warning || '#f0ad4e') :
                   (props.theme?.colors?.primary || '#84213A');
      return tint(0.8, color);
    }};
  }
  
  /* Placeholder styling */
  &::placeholder {
    color: ${props => props.theme?.colors?.subtle || '#b3a7b7'};
    opacity: 1;
  }
  
  /* Disabled state */
  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
  
  /* Readonly state */
  &:read-only {
    cursor: default;
    background-color: ${props => tint(0.1, props.theme?.colors?.light || '#f8f9fa')};
  }
`;

export const StyledHelperText = styled.div<StyledHelperTextProps>`
  margin-top: ${props => props.theme?.spacing?.xs || '0.25rem'};
  font-family: ${props => props.theme?.fontFamily?.body || 'system-ui, -apple-system, sans-serif'};
  font-size: ${props => {
    switch (props.$size) {
      case 'sm': return props.theme?.fontSizes.xs;
      case 'lg': return props.theme?.fontSizes?.sm || '0.875rem';
      default: return props.theme?.fontSizes.xs;
    }
  }};
  font-weight: ${props => props.theme?.fontWeights?.normal || '400'};
  line-height: 1.4;
  
  color: ${props => {
    if (props.$disabled) return props.theme?.colors?.subtle || '#b3a7b7';
    switch (props.$variant) {
      case 'error': return props.theme?.colors?.error || '#84213A';
      case 'success': return props.theme?.colors?.success || '#00b285';
      case 'warning': return props.theme?.colors?.warning || '#f0ad4e';
      default: return props.theme?.colors?.subtle || '#b3a7b7';
    }
  }};
`;

export const StyledCharCount = styled.div<StyledCharCountProps>`
  margin-top: ${props => props.theme?.spacing?.xs || '0.25rem'};
  font-family: ${props => props.theme?.fontFamily?.body || 'system-ui, -apple-system, sans-serif'};
  font-size: ${props => {
    switch (props.$size) {
      case 'sm': return props.theme?.fontSizes.xs;
      case 'lg': return props.theme?.fontSizes?.sm || '0.875rem';
      default: return props.theme?.fontSizes.xs;
    }
  }};
  font-weight: ${props => props.theme?.fontWeights?.normal || '400'};
  text-align: right;
  
  color: ${props => {
    if (props.$disabled) return props.theme?.colors?.subtle || '#b3a7b7';
    if (props.$isOverLimit) return props.theme?.colors?.error || '#84213A';
    return props.theme?.colors?.subtle || '#b3a7b7';
  }};
`;

export const StyledClearButton = styled.button`
  position: absolute;
  right: 0.5rem;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.5rem;
  height: 1.5rem;
  border: none;
  background: none;
  cursor: pointer;
  color: ${props => props.theme?.colors?.subtle || '#b3a7b7'};
  border-radius: 50%;
  transition: all 0.2s ease-in-out;
  
  &:hover {
    background-color: ${props => props.theme?.colors?.light || '#f8f9fa'};
    color: ${props => props.theme?.colors?.dark || '#0e080e'};
  }
  
  &:focus {
    outline: none;
    background-color: ${props => props.theme?.colors?.light || '#f8f9fa'};
    color: ${props => props.theme?.colors?.dark || '#0e080e'};
  }
`;

// Icon positioning styles
export const StyledInputWrapperWithIcons = styled(StyledInputWrapper)`
  .input-icon-left {
    position: absolute;
    left: 0.75rem;
    top: 50%;
    transform: translateY(-50%);
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${props => props.theme?.colors?.subtle || '#b3a7b7'};
    pointer-events: none;
    z-index: 1;
  }
  
  .input-icons-right {
    position: absolute;
    right: 0.5rem;
    top: 50%;
    transform: translateY(-50%);
    display: flex;
    align-items: center;
    gap: 0.25rem;
    z-index: 1;
  }
  
  .input-icon-password {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 1.5rem;
    height: 1.5rem;
    border: none;
    background: none;
    cursor: pointer;
    color: ${props => props.theme?.colors?.subtle || '#b3a7b7'};
    border-radius: 50%;
    transition: all 0.2s ease-in-out;
    
    &:hover {
      background-color: ${props => props.theme?.colors?.light || '#f8f9fa'};
      color: ${props => props.theme?.colors?.dark || '#0e080e'};
    }
    
    &:focus {
      outline: none;
      background-color: ${props => props.theme?.colors?.light || '#f8f9fa'};
      color: ${props => props.theme?.colors?.dark || '#0e080e'};
    }
    
    &:disabled {
      cursor: not-allowed;
      opacity: 0.6;
    }
  }
  
  .input-icon-right {
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${props => props.theme?.colors?.subtle || '#b3a7b7'};
    pointer-events: none;
  }
`;
