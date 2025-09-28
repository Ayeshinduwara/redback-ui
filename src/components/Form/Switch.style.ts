import styled from 'styled-components';

type StyledSwitchWrapperProps = {
  className?: string;
};

type StyledSwitchProps = {
  $size: 'sm' | 'md' | 'lg';
  $disabled?: boolean;
};

type StyledSwitchTrackProps = {
  $size: 'sm' | 'md' | 'lg';
  $checked: boolean;
  $disabled: boolean;
};

type StyledSwitchLabelProps = {
  $disabled: boolean;
  $hasError: boolean;
};

export const StyledSwitchWrapper = styled.div<StyledSwitchWrapperProps>`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
`;

export const StyledSwitch = styled.input<StyledSwitchProps>`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
  margin: 0;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  
  &:focus + div {
    outline: 2px solid ${props => props.theme?.colors?.primary || '#84213A'};
    outline-offset: 2px;
  }
`;

export const StyledSwitchTrack = styled.div<StyledSwitchTrackProps>`
  position: relative;
  width: ${props => {
    switch (props.$size) {
      case 'sm': return '2rem';
      case 'lg': return '3rem';
      default: return '2.5rem';
    }
  }};
  height: ${props => {
    switch (props.$size) {
      case 'sm': return '1rem';
      case 'lg': return '1.5rem';
      default: return '1.25rem';
    }
  }};
  background-color: ${props => {
    if (props.$disabled) return props.theme?.colors?.light || '#f8f9fa';
    if (props.$checked) return props.theme?.colors?.primary || '#84213A';
    return props.theme?.colors?.subtle || '#b3a7b7';
  }};
  border-radius: ${props => {
    switch (props.$size) {
      case 'sm': return '0.5rem';
      case 'lg': return '0.75rem';
      default: return '0.625rem';
    }
  }};
  transition: all 0.2s ease-in-out;
  cursor: ${props => props.$disabled ? 'not-allowed' : 'pointer'};
  opacity: ${props => props.$disabled ? 0.6 : 1};
  
  .switch-thumb {
    position: absolute;
    top: 2px;
    left: ${props => props.$checked ? 
      (props.$size === 'sm' ? 'calc(100% - 0.75rem)' : 
       props.$size === 'lg' ? 'calc(100% - 1.25rem)' : 
       'calc(100% - 1rem)') : '2px'};
    width: ${props => {
      switch (props.$size) {
        case 'sm': return '0.75rem';
        case 'lg': return '1.25rem';
        default: return '1rem';
      }
    }};
    height: ${props => {
      switch (props.$size) {
        case 'sm': return '0.75rem';
        case 'lg': return '1.25rem';
        default: return '1rem';
      }
    }};
    background-color: ${props => props.theme?.colors?.background || '#ffffff'};
    border-radius: 50%;
    transition: all 0.2s ease-in-out;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
`;

export const StyledSwitchLabel = styled.label<StyledSwitchLabelProps>`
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
