import { FC, ReactNode } from 'react';
import { StyledFormField, StyledLabel, StyledError } from './FormField.style';
import { useFormContext } from './Form';

type FormFieldProps = {
  children: ReactNode;
  label?: string;
  name?: string;
  error?: string;
  required?: boolean;
  className?: string;
  'data-testid'?: string;
};

export const FormField: FC<FormFieldProps> = ({
  children,
  label,
  name,
  error,
  required = false,
  className,
  'data-testid': testId = 'FormField',
}) => {
  const { errors, touched } = useFormContext();
  
  // Use provided error or form context error
  const fieldError = error || (name ? errors[name] : undefined);
  const isTouched = name ? touched[name] : true;
  const showError = fieldError && isTouched;

  return (
    <StyledFormField className={className} data-testid={testId}>
      {label && (
        <StyledLabel $required={required} $hasError={!!showError}>
          {label}
          {required && <span aria-label="required"> *</span>}
        </StyledLabel>
      )}
      
      {children}
      
      {showError && (
        <StyledError role="alert" aria-live="polite">
          {fieldError}
        </StyledError>
      )}
    </StyledFormField>
  );
};
