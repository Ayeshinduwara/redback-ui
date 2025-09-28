import { FC, forwardRef, useCallback } from 'react';
import { StyledSwitch, StyledSwitchWrapper, StyledSwitchLabel, StyledSwitchTrack } from './Switch.style';
import { useFormContext } from './Form';

type SwitchProps = {
  name?: string;
  label?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  required?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  'data-testid'?: string;
};

export const Switch: FC<SwitchProps> = forwardRef<HTMLInputElement, SwitchProps>(({
  name,
  label,
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  required = false,
  size = 'md',
  className,
  'data-testid': testId = 'Switch',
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
    <StyledSwitchWrapper className={className}>
      <StyledSwitch
        ref={ref}
        type="checkbox"
        name={name}
        checked={isChecked}
        onChange={handleChange}
        onBlur={handleBlur}
        disabled={disabled}
        required={required}
        $size={size}
        data-testid={testId}
        aria-describedby={label ? `${name}-label` : undefined}
      />
      <StyledSwitchTrack $size={size} $checked={isChecked} $disabled={disabled}>
        <div className="switch-thumb" />
      </StyledSwitchTrack>
      {label && (
        <StyledSwitchLabel
          htmlFor={name}
          id={`${name}-label`}
          $disabled={disabled}
          $hasError={false} // Switch errors are handled by FormField
        >
          {label}
        </StyledSwitchLabel>
      )}
    </StyledSwitchWrapper>
  );
});

Switch.displayName = 'Switch';
