import React, { FC } from 'react';
import { StyledSpinner, StyledSpinnerContainer } from './Spinner.style';
import { ThemeColor, ThemeElementSize } from '../../types';

type SpinnerVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';

type SpinnerProps = {
  size?: ThemeElementSize;
  variant?: SpinnerVariant;
  color?: ThemeColor;
  label?: string;
  className?: string;
  'data-testid'?: string;
};

export const Spinner: FC<SpinnerProps> = ({
  size = 'md',
  variant = 'primary',
  color,
  label = 'Loading...',
  className,
  'data-testid': dataTestId = 'Spinner',
}) => {
  return (
    <StyledSpinnerContainer
      className={className}
      data-testid={dataTestId}
      role="status"
      aria-label={label}
    >
      <StyledSpinner
        $size={size}
        $variant={variant}
        $color={color}
        data-testid={`${dataTestId}-spinner`}
      />
      {label && (
        <span className="spinner-label" data-testid={`${dataTestId}-label`}>
          {label}
        </span>
      )}
    </StyledSpinnerContainer>
  );
};

export default Spinner;
