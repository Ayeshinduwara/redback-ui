import { FC, forwardRef, useState, useCallback } from 'react';
import { StyledInput, StyledInputWrapperWithIcons, StyledLabel, StyledHelperText, StyledCharCount, StyledClearButton } from './Input.style';
import { X, Eye, EyeOff } from 'lucide-react';

type InputSize = 'sm' | 'md' | 'lg';
type InputVariant = 'error' | 'success' | 'warning' | 'default';

type InputProps = {
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  placeholder?: string;
  label?: string;
  helperText?: string;
  error?: string;
  success?: string;
  warning?: string;
  disabled?: boolean;
  readonly?: boolean;
  required?: boolean;
  size?: InputSize;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  iconPosition?: 'left' | 'right';
  clearable?: boolean;
  maxLength?: number;
  showCharCount?: boolean;
  className?: string;
  id?: string;
  name?: string;
  autoComplete?: string;
  autoFocus?: boolean;
};

export const Input: FC<InputProps> = forwardRef<HTMLInputElement, InputProps>(({
  type = 'text',
  value,
  defaultValue,
  onChange,
  onBlur,
  onFocus,
  placeholder,
  label,
  helperText,
  error,
  success,
  warning,
  disabled = false,
  readonly = false,
  required = false,
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  clearable = false,
  maxLength,
  showCharCount = false,
  className,
  id,
  name,
  autoComplete,
  autoFocus = false,
}, ref) => {
  const [internalValue, setInternalValue] = useState(defaultValue || '');
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const currentValue = value !== undefined ? value : internalValue;
  const isPassword = type === 'password';
  const actualType = isPassword && showPassword ? 'text' : type;

  // Determine variant based on validation states
  const getVariant = (): InputVariant => {
    if (error) return 'error';
    if (success) return 'success';
    if (warning) return 'warning';
    return 'default';
  };

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    
    // Check maxLength
    if (maxLength && newValue.length > maxLength) {
      return;
    }

    if (value === undefined) {
      setInternalValue(newValue);
    }
    
    onChange?.(newValue);
  }, [value, onChange, maxLength]);

  const handleClear = useCallback(() => {
    if (value === undefined) {
      setInternalValue('');
    }
    onChange?.('');
  }, [value, onChange]);

  const togglePasswordVisibility = useCallback(() => {
    setShowPassword(prev => !prev);
  }, []);

  const handleFocus = useCallback((e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    onFocus?.(e);
  }, [onFocus]);

  const handleBlur = useCallback((e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    onBlur?.(e);
  }, [onBlur]);

  const displayText = error || success || warning || helperText;
  const variant = getVariant();

  return (
    <StyledInputWrapperWithIcons className={className}>
      {label && (
        <StyledLabel 
          htmlFor={id}
          $size={size}
          $required={required}
          $disabled={disabled}
        >
          {label}
          {required && <span aria-label="required"> *</span>}
        </StyledLabel>
      )}
      
      <StyledInput
        ref={ref}
        id={id}
        name={name}
        type={actualType}
        value={currentValue}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readonly}
        required={required}
        autoComplete={autoComplete}
        autoFocus={autoFocus}
        maxLength={maxLength}
        $size={size}
        $variant={variant}
        $disabled={disabled}
        $readonly={readonly}
        $focused={isFocused}
        $hasLeftIcon={Boolean(Icon && iconPosition === 'left')}
        $hasRightIcon={Boolean(Icon && iconPosition === 'right' || clearable || isPassword)}
        data-testid="Input"
      />
      
      {/* Left Icon */}
      {Icon && iconPosition === 'left' && (
        <div className="input-icon-left">
          <Icon size={16} />
        </div>
      )}
      
      {/* Right Icons */}
      <div className="input-icons-right">
        {isPassword && (
          <button
            type="button"
            className="input-icon-password"
            onClick={togglePasswordVisibility}
            disabled={disabled}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
        
        {clearable && currentValue && !disabled && !readonly && (
          <StyledClearButton
            type="button"
            onClick={handleClear}
            aria-label="Clear input"
          >
            <X size={16} />
          </StyledClearButton>
        )}
        
        {Icon && iconPosition === 'right' && (
          <div className="input-icon-right">
            <Icon size={16} />
          </div>
        )}
      </div>
      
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
    </StyledInputWrapperWithIcons>
  );
});

Input.displayName = 'Input';
