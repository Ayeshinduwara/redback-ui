import { FC, createContext, useContext, useCallback, useState, useRef, FormEvent } from 'react';
import { StyledForm } from './Form.style';

// Form context for sharing form state
interface FormContextValue {
  values: Record<string, any>;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  setValue: (name: string, value: any) => void;
  setError: (name: string, error: string) => void;
  setTouched: (name: string, touched: boolean) => void;
  validateField: (name: string, value: any) => string | undefined;
  isSubmitting: boolean;
}

const FormContext = createContext<FormContextValue | undefined>(undefined);

export const useFormContext = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useFormContext must be used within a Form component');
  }
  return context;
};


// Validation function type
type ValidationFunction = (value: any, values: Record<string, any>) => string | undefined;

// Validation schema type
type ValidationSchema = Record<string, ValidationFunction>;

type FormProps = {
  children: React.ReactNode;
  onSubmit?: (values: Record<string, any>) => void | Promise<void>;
  validationSchema?: ValidationSchema;
  initialValues?: Record<string, any>;
  className?: string;
  'data-testid'?: string;
};

export const Form: FC<FormProps> = ({
  children,
  onSubmit,
  validationSchema = {},
  initialValues = {},
  className,
  'data-testid': testId = 'Form',
}) => {
  const [values, setValues] = useState<Record<string, any>>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  // Set a single value
  const setValue = useCallback((name: string, value: any) => {
    setValues(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  }, [errors]);

  // Set a single error
  const setError = useCallback((name: string, error: string) => {
    setErrors(prev => ({ ...prev, [name]: error }));
  }, []);

  // Set touched state for a field
  const setFieldTouched = useCallback((name: string, touched: boolean) => {
    setTouched(prev => ({ ...prev, [name]: touched }));
  }, []);

  // Validate a single field
  const validateField = useCallback((name: string, value: any): string | undefined => {
    const validator = validationSchema[name];
    if (!validator) return undefined;
    
    try {
      return validator(value, values);
    } catch (error) {
      return 'Validation error';
    }
  }, [validationSchema, values]);

  // Validate all fields
  const validateForm = useCallback((): boolean => {
    const newErrors: Record<string, string> = {};
    let isValid = true;

    Object.keys(validationSchema).forEach(name => {
      const error = validateField(name, values[name]);
      if (error) {
        newErrors[name] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  }, [validationSchema, values, validateField]);

  // Handle form submission
  const handleSubmit = useCallback(async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (isSubmitting) return;

    // Mark all fields as touched
    const allTouched: Record<string, boolean> = {};
    Object.keys(validationSchema).forEach(name => {
      allTouched[name] = true;
    });
    setTouched(allTouched);

    // Validate form
    const isValid = validateForm();
    if (!isValid) return;

    // Submit form
    if (onSubmit) {
      setIsSubmitting(true);
      try {
        await onSubmit(values);
      } catch (error) {
        console.error('Form submission error:', error);
      } finally {
        setIsSubmitting(false);
      }
    }
  }, [isSubmitting, validationSchema, validateForm, onSubmit, values]);

  // Handle field blur
  const handleFieldBlur = useCallback((name: string, value: any) => {
    setFieldTouched(name, true);
    const error = validateField(name, value);
    if (error) {
      setError(name, error);
    }
  }, [validateField, setFieldTouched, setError]);

  const contextValue: FormContextValue = {
    values,
    errors,
    touched,
    setValue,
    setError,
    setTouched: setFieldTouched,
    validateField,
    isSubmitting,
  };

  return (
    <FormContext.Provider value={contextValue}>
      <StyledForm
        ref={formRef}
        onSubmit={handleSubmit}
        className={className}
        data-testid={testId}
      >
        {children}
      </StyledForm>
    </FormContext.Provider>
  );
};
