import styled from 'styled-components';

type TextAreaSize = 'sm' | 'md' | 'lg';
type TextAreaVariant = 'error' | 'success' | 'warning' | 'default';

type StyledTextAreaWrapperProps = {
  className?: string;
};

type StyledTextAreaProps = {
  $size: TextAreaSize;
  $variant: TextAreaVariant;
  $disabled: boolean;
  $readonly: boolean;
  $focused: boolean;
};

type StyledLabelProps = {
  $size: TextAreaSize;
  $required: boolean;
  $disabled: boolean;
};

type StyledHelperTextProps = {
  $variant: TextAreaVariant;
  $size: TextAreaSize;
  $disabled: boolean;
};

type StyledCharCountProps = {
  $size: TextAreaSize;
  $disabled: boolean;
  $isOverLimit: boolean;
};

export const StyledTextAreaWrapper = styled.div<StyledTextAreaWrapperProps>`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`;

export const StyledLabel = styled.label<StyledLabelProps>`
  font-family: ${props => props.theme?.fontFamily?.body || 'system-ui, -apple-system, sans-serif'};
  font-size: ${props => props.theme?.fontSizes?.sm || '0.875rem'};
  font-weight: ${props => props.theme?.fontWeights?.semibold || '600'};
  color: ${props => props.theme?.colors?.dark || '#0e080e'};
  margin-bottom: 0.25rem;
  display: block;

  ${props => props.$disabled && `
    color: ${props.theme?.colors?.subtle || '#b3a7b7'};
  `}

  ${props => props.$required && `
    &::after {
      content: '*';
      color: ${props.theme?.colors?.error || '#84213A'};
      margin-left: 2px;
    }
  `}
`;

export const StyledTextArea = styled.textarea<StyledTextAreaProps>`
  width: 100%;
  font-family: ${props => props.theme?.fontFamily?.body || 'system-ui, -apple-system, sans-serif'};
  font-size: ${props => {
    switch (props.$size) {
      case 'sm': return props.theme?.fontSizes?.sm || '0.875rem';
      case 'lg': return props.theme?.fontSizes?.lg || '1.125rem';
      default: return props.theme?.fontSizes?.default || '1rem';
    }
  }};
  padding: ${props => {
    const basePadding = props.theme?.spacing?.sm || '0.5rem';
    const horizontalPadding = props.$size === 'lg' ? props.theme?.spacing?.md || '1rem' : props.theme?.spacing?.sm || '0.5rem';
    return `${basePadding} ${horizontalPadding}`;
  }};
  min-height: ${props => {
    switch (props.$size) {
      case 'sm': return '60px';
      case 'lg': return '120px';
      default: return '80px';
    }
  }};
  resize: vertical;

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
    if (props.$readonly) return props.theme?.colors?.light || '#f8f9fa';
    return props.theme?.colors?.background || '#ffffff';
  }};

  color: ${props => {
    if (props.$disabled) return props.theme?.colors?.subtle || '#b3a7b7';
    return props.theme?.colors?.dark || '#0e080e';
  }};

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
      return `${color}20`;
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
  }

  /* Readonly state */
  &:read-only {
    cursor: default;
    background-color: ${props => props.theme?.colors?.light || '#f8f9fa'};
  }
`;

export const StyledHelperText = styled.div<StyledHelperTextProps>`
  margin-top: 0.25rem;
  font-size: ${props => props.theme?.fontSizes?.sm || '0.875rem'};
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
  margin-top: 0.25rem;
  font-size: ${props => props.theme?.fontSizes?.sm || '0.875rem'};
  font-weight: ${props => props.theme?.fontWeights?.normal || '400'};
  text-align: right;

  color: ${props => {
    if (props.$disabled) return props.theme?.colors?.subtle || '#b3a7b7';
    if (props.$isOverLimit) return props.theme?.colors?.error || '#84213A';
    return props.theme?.colors?.subtle || '#b3a7b7';
  }};
`;
