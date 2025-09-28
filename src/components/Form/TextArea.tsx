import { FC, forwardRef, useCallback, useEffect, useState } from 'react';
import { StyledTextArea, StyledTextAreaWrapper, StyledLabel, StyledHelperText, StyledCharCount } from './TextArea.style';
import { useFormContext } from './Form';

type TextAreaProps = {
  name?: string;
  label?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onBlur?: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  helperText?: string;
  error?: string;
  success?: string;
  warning?: string;
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
  size?: 'sm' | 'md' | 'lg';
  rows?: number;
  minRows?: number;
  maxRows?: number;
  autoResize?: boolean;
  maxLength?: number;
  showCharCount?: boolean;
  className?: string;
  'data-testid'?: string;
};

export const TextArea: FC<TextAreaProps> = forwardRef<HTMLTextAreaElement, TextAreaProps>(({
  name,
  label,
  value,
  defaultValue,
  onChange,
  onBlur,
  onFocus,
  placeholder,
  helperText,
  error,
  success,
  warning,
  disabled = false,
  readonly = false,
  required = false,
  size = 'md',
  rows = 3,
  minRows = 2,
  maxRows = 10,
  autoResize = false,
  maxLength,
  showCharCount = false,
  className,
  'data-testid': testId = 'TextArea',
}, ref) => {
  const { values, setValue, setTouched, errors, touched } = useFormContext();
  const [internalValue, setInternalValue] = useState(defaultValue || '');
  const [isFocused, setIsFocused] = useState(false);

  const currentValue = value !== undefined ? value : internalValue;

  // Determine variant based on validation states
  const getVariant = (): 'error' | 'success' | 'warning' | 'default' => {
    if (error) return 'error';
    if (success) return 'success';
    if (warning) return 'warning';
    if (name && errors[name] && touched[name]) return 'error';
    return 'default';
  };

  const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    
    // Check maxLength
    if (maxLength && newValue.length > maxLength) {
      return;
    }

    if (value === undefined) {
      setInternalValue(newValue);
    }
    
    if (name) {
      setValue(name, newValue);
    }
    
    onChange?.(newValue);
  }, [value, onChange, maxLength, name, setValue]);

  const handleFocus = useCallback((e: React.FocusEvent<HTMLTextAreaElement>) => {
    setIsFocused(true);
    onFocus?.(e);
  }, [onFocus]);

  const handleBlur = useCallback((e: React.FocusEvent<HTMLTextAreaElement>) => {
    setIsFocused(false);
    
    if (name) {
      setTouched(name, true);
    }
    
    onBlur?.(e);
  }, [name, setTouched, onBlur]);

  // Auto-resize functionality
  useEffect(() => {
    if (autoResize && ref && 'current' in ref && ref.current) {
      const textarea = ref.current;
      textarea.style.height = 'auto';
      
      const scrollHeight = textarea.scrollHeight;
      const lineHeight = parseInt(getComputedStyle(textarea).lineHeight) || 20;
      const minHeight = minRows * lineHeight;
      const maxHeight = maxRows * lineHeight;
      
      const newHeight = Math.min(Math.max(scrollHeight, minHeight), maxHeight);
      textarea.style.height = `${newHeight}px`;
    }
  }, [currentValue, autoResize, minRows, maxRows, ref]);

  const displayText = error || success || warning || helperText;
  const variant = getVariant();

  return (
    <StyledTextAreaWrapper className={className}>
      {label && (
        <StyledLabel 
          htmlFor={name}
          $size={size}
          $required={required}
          $disabled={disabled}
        >
          {label}
          {required && <span aria-label="required"> *</span>}
        </StyledLabel>
      )}
      
      <StyledTextArea
        ref={ref}
        id={name}
        name={name}
        value={currentValue}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readonly}
        required={required}
        rows={autoResize ? minRows : rows}
        maxLength={maxLength}
        $size={size}
        $variant={variant}
        $disabled={disabled}
        $readonly={readonly}
        $focused={isFocused}
        data-testid={testId}
      />
      
      {/* Helper Text / Error / Success / Warning */}
      {displayText && (
        <StyledHelperText
          $variant={variant}
          $size={size}
          $disabled={disabled}
        >
          {displayText}
        </StyledHelperText>
      )}
      
      {/* Character Count */}
      {showCharCount && maxLength && (
        <StyledCharCount
          $size={size}
          $disabled={disabled}
          $isOverLimit={currentValue.length > maxLength}
        >
          {currentValue.length}/{maxLength}
        </StyledCharCount>
      )}
    </StyledTextAreaWrapper>
  );
});

TextArea.displayName = 'TextArea';
