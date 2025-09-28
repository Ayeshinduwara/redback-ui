import { FC, forwardRef, useCallback } from 'react';
import { StyledCheckbox, StyledCheckboxWrapper, StyledCheckboxLabel } from './Checkbox.style';
import { useFormContext } from './Form';

type CheckboxProps = {
  name?: string;
  label?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  required?: boolean;
  indeterminate?: boolean;
  className?: string;
  'data-testid'?: string;
};

export const Checkbox: FC<CheckboxProps> = forwardRef<HTMLInputElement, CheckboxProps>(({
  name,
  label,
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  required = false,
  indeterminate = false,
  className,
  'data-testid': testId = 'Checkbox',
}, ref) => {
  const { values, setValue, setTouched } = useFormContext();

  // Use controlled or uncontrolled value
  const isChecked = checked !== undefined ? checked : (name ? values[name] : defaultChecked || false);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const newChecked = e.target.checked;
    
    if (name) {
      setValue(name, newChecked);
      setTouched(name, true);
    }
    
    onChange?.(newChecked);
  }, [name, setValue, setTouched, onChange]);

  const handleBlur = useCallback(() => {
    if (name) {
      setTouched(name, true);
    }
  }, [name, setTouched]);

  return (
    <StyledCheckboxWrapper className={className}>
      <StyledCheckbox
        ref={ref}
        type="checkbox"
        name={name}
        checked={isChecked}
        onChange={handleChange}
        onBlur={handleBlur}
        disabled={disabled}
        required={required}
        data-indeterminate={indeterminate}
        data-testid={testId}
        aria-describedby={label ? `${name}-label` : undefined}
      />
      {label && (
        <StyledCheckboxLabel
          htmlFor={name}
          id={`${name}-label`}
          $disabled={disabled}
          $hasError={false} // Checkbox errors are handled by FormField
        >
          {label}
        </StyledCheckboxLabel>
      )}
    </StyledCheckboxWrapper>
  );
});

Checkbox.displayName = 'Checkbox';
