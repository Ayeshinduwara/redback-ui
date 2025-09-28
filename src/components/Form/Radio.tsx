import { FC, forwardRef, useCallback } from 'react';
import { StyledRadio, StyledRadioWrapper, StyledRadioLabel } from './Radio.style';
import { useFormContext } from './Form';

type RadioOption = {
  value: string | number;
  label: string;
  disabled?: boolean;
};

type RadioProps = {
  name?: string;
  value?: string | number;
  label?: string;
  checked?: boolean;
  onChange?: (value: string | number) => void;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  'data-testid'?: string;
};

export const Radio: FC<RadioProps> = forwardRef<HTMLInputElement, RadioProps>(({
  name,
  value,
  label,
  checked,
  onChange,
  disabled = false,
  required = false,
  className,
  'data-testid': testId = 'Radio',
}, ref) => {
  const { values, setValue, setTouched } = useFormContext();

  // Use controlled or uncontrolled value
  const isChecked = checked !== undefined ? checked : (name ? values[name] === value : false);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    
    if (name) {
      setValue(name, newValue);
      setTouched(name, true);
    }
    
    onChange?.(newValue);
  }, [name, setValue, setTouched, onChange]);

  const handleBlur = useCallback(() => {
    if (name) {
      setTouched(name, true);
    }
  }, [name, setTouched]);

  return (
    <StyledRadioWrapper className={className}>
      <StyledRadio
        ref={ref}
        type="radio"
        name={name}
        value={value}
        checked={isChecked}
        onChange={handleChange}
        onBlur={handleBlur}
        disabled={disabled}
        required={required}
        data-testid={testId}
        aria-describedby={label ? `${name}-${value}-label` : undefined}
      />
      {label && (
        <StyledRadioLabel
          htmlFor={`${name}-${value}`}
          id={`${name}-${value}-label`}
          $disabled={disabled}
          $hasError={false} // Radio errors are handled by FormField
        >
          {label}
        </StyledRadioLabel>
      )}
    </StyledRadioWrapper>
  );
});

Radio.displayName = 'Radio';

// RadioGroup component for managing multiple radio options
type RadioGroupProps = {
  name: string;
  options: RadioOption[];
  value?: string | number;
  onChange?: (value: string | number) => void;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  'data-testid'?: string;
};

export const RadioGroup: FC<RadioGroupProps> = ({
  name,
  options,
  value,
  onChange,
  disabled = false,
  required = false,
  className,
  'data-testid': testId = 'RadioGroup',
}) => {
  return (
    <div className={className} data-testid={testId} role="radiogroup">
      {options.map((option) => (
        <Radio
          key={option.value}
          name={name}
          value={option.value}
          label={option.label}
          checked={value === option.value}
          onChange={onChange}
          disabled={disabled || option.disabled}
          required={required}
        />
      ))}
    </div>
  );
};
