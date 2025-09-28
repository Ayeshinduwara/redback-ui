import styled from 'styled-components';

export const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  
  /* Reset default form styles */
  margin: 0;
  padding: 0;
  
  /* Ensure proper spacing between form elements */
  > * + * {
    margin-top: 0.5rem;
  }
`;