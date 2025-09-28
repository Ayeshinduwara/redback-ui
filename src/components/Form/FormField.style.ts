import styled from 'styled-components';

export const StyledFormField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

export const StyledLabel = styled.label<{ $required: boolean; $hasError: boolean }>`
  font-weight: 500;
  font-size: 0.875rem;
  color: ${props => {
    if (props.$hasError) {
      return props.theme?.colors?.error || '#dc2626';
    }
    return props.theme?.colors?.text?.primary || '#1f2937';
  }};
  
  span[aria-label="required"] {
    color: ${props => props.theme?.colors?.error || '#dc2626'};
    margin-left: 0.25rem;
  }
`;

export const StyledError = styled.div`
  color: ${props => props.theme?.colors?.error || '#dc2626'};
  font-size: 0.75rem;
  margin-top: 0.25rem;
  font-weight: 400;
`;