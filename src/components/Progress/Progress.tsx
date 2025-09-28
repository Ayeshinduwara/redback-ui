import React, { FC, ReactNode } from 'react';
import { StyledProgress, StyledProgressBar, StyledProgressLabel, StyledCircularProgress, StyledCircularProgressSvg, StyledCircularProgressCircle } from './Progress.style';
import { ThemeColor } from '../../types';

type ProgressVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';

type ProgressProps = {
  value: number;
  max?: number;
  variant?: ProgressVariant;
  color?: ThemeColor;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  label?: string;
  className?: string;
  'data-testid'?: string;
};

type CircularProgressProps = {
  value: number;
  max?: number;
  variant?: ProgressVariant;
  color?: ThemeColor;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  label?: string;
  className?: string;
  'data-testid'?: string;
};

type ProgressContainerProps = {
  children: ReactNode;
  className?: string;
  'data-testid'?: string;
};

export const Progress: FC<ProgressProps> = ({
  value,
  max = 100,
  variant = 'primary',
  color,
  size = 'md',
  showLabel = false,
  label,
  className,
  'data-testid': dataTestId = 'Progress',
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  const displayLabel = label || `${Math.round(percentage)}%`;

  return (
    <StyledProgress
      $size={size}
      className={className}
      data-testid={dataTestId}
    >
      {showLabel && (
        <StyledProgressLabel data-testid={`${dataTestId}-label`}>
          {displayLabel}
        </StyledProgressLabel>
      )}
      <StyledProgressBar
        $variant={variant}
        $color={color}
        $size={size}
        data-testid={`${dataTestId}-bar`}
      >
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
          data-testid={`${dataTestId}-fill`}
        />
      </StyledProgressBar>
    </StyledProgress>
  );
};

export const CircularProgress: FC<CircularProgressProps> = ({
  value,
  max = 100,
  variant = 'primary',
  color,
  size = 'md',
  showLabel = false,
  label,
  className,
  'data-testid': dataTestId = 'CircularProgress',
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  const displayLabel = label || `${Math.round(percentage)}%`;
  const radius = size === 'sm' ? 20 : size === 'lg' ? 40 : 30;
  const strokeWidth = size === 'sm' ? 3 : size === 'lg' ? 6 : 4;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <StyledCircularProgress
      $size={size}
      className={className}
      data-testid={dataTestId}
    >
      <StyledCircularProgressSvg
        width={radius * 2 + strokeWidth * 2}
        height={radius * 2 + strokeWidth * 2}
        data-testid={`${dataTestId}-svg`}
      >
        <StyledCircularProgressCircle
          cx={radius + strokeWidth}
          cy={radius + strokeWidth}
          r={radius}
          strokeWidth={strokeWidth}
          $variant={variant}
          $color={color}
          data-testid={`${dataTestId}-background`}
        />
        <StyledCircularProgressCircle
          cx={radius + strokeWidth}
          cy={radius + strokeWidth}
          r={radius}
          strokeWidth={strokeWidth}
          $variant={variant}
          $color={color}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          data-testid={`${dataTestId}-progress`}
        />
      </StyledCircularProgressSvg>
      {showLabel && (
        <StyledProgressLabel data-testid={`${dataTestId}-label`}>
          {displayLabel}
        </StyledProgressLabel>
      )}
    </StyledCircularProgress>
  );
};

export const ProgressContainer: FC<ProgressContainerProps> = ({
  children,
  className,
  'data-testid': dataTestId = 'ProgressContainer',
}) => {
  return (
    <div
      className={className}
      data-testid={dataTestId}
    >
      {children}
    </div>
  );
};

// Attach sub-components to Progress
Progress.Circular = CircularProgress;
Progress.Container = ProgressContainer;

export default Progress;
