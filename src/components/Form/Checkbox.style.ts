import styled from 'styled-components';

type StyledCheckboxWrapperProps = {
  className?: string;
};

type StyledCheckboxProps = {
  $disabled?: boolean;
};

type StyledCheckboxLabelProps = {
  $disabled: boolean;
  $hasError: boolean;
};

export const StyledCheckboxWrapper = styled.div<StyledCheckboxWrapperProps>`
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  width: 100%;
`;

export const StyledCheckbox = styled.input<StyledCheckboxProps>`
  width: 1rem;
  height: 1rem;
  margin: 0;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  opacity: ${props => props.disabled ? 0.6 : 1};
  
  &:focus {
    outline: 2px solid ${props => props.theme?.colors?.primary || '#84213A'};
    outline-offset: 2px;
  }
  
  &[data-indeterminate="true"] {
    background-color: ${props => props.theme?.colors?.primary || '#84213A'};
    border-color: ${props => props.theme?.colors?.primary || '#84213A'};
  }
`;

export const StyledCheckboxLabel = styled.label<StyledCheckboxLabelProps>`
  font-family: ${props => props.theme?.fontFamily?.body || 'system-ui, -apple-system, sans-serif'};
  font-size: ${props => props.theme?.fontSizes?.sm || '0.875rem'};
  font-weight: ${props => props.theme?.fontWeights?.normal || '400'};
  color: ${props => {
    if (props.$disabled) return props.theme?.colors?.subtle || '#b3a7b7';
    return props.theme?.colors?.dark || '#0e080e';
  }};
  cursor: ${props => props.$disabled ? 'not-allowed' : 'pointer'};
  line-height: 1.5;
  user-select: none;
`;
