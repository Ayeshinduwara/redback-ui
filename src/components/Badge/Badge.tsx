import React, { FC, ReactNode } from 'react';
import { StyledBadge, StyledBadgeContainer } from './Badge.style';
import { ThemeColor } from '../../types';

type BadgeVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'outline';

type BadgeSize = 'sm' | 'md' | 'lg';

type BadgeProps = {
  children?: ReactNode;
  count?: number;
  max?: number;
  variant?: BadgeVariant;
  color?: ThemeColor;
  size?: BadgeSize;
  showZero?: boolean;
  dot?: boolean;
  className?: string;
  'data-testid'?: string;
};

type BadgeContainerProps = {
  children: ReactNode;
  badge?: ReactNode;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  className?: string;
  'data-testid'?: string;
};

export const Badge: FC<BadgeProps> = ({
  children,
  count,
  max = 99,
  variant = 'primary',
  color,
  size = 'md',
  showZero = false,
  dot = false,
  className,
  'data-testid': dataTestId = 'Badge',
}) => {
  const displayCount = count !== undefined ? Math.min(count, max) : undefined;
  const shouldShow = dot || (displayCount !== undefined && (showZero || displayCount > 0));

  if (!children && !shouldShow) {
    return null;
  }

  const renderBadgeContent = () => {
    if (dot) {
      return null;
    }
    
    if (displayCount !== undefined) {
      return displayCount > max ? `${max}+` : displayCount.toString();
    }
    
    return null;
  };

  return (
    <StyledBadgeContainer className={className} data-testid={dataTestId}>
      {children}
      {shouldShow && (
        <StyledBadge
          $variant={variant}
          $color={color}
          $size={size}
          $dot={dot}
          data-testid={`${dataTestId}-badge`}
        >
          {renderBadgeContent()}
        </StyledBadge>
      )}
    </StyledBadgeContainer>
  );
};

export const BadgeContainer: FC<BadgeContainerProps> = ({
  children,
  badge,
  position = 'top-right',
  className,
  'data-testid': dataTestId = 'BadgeContainer',
}) => {
  return (
    <StyledBadgeContainer
      $position={position}
      className={className}
      data-testid={dataTestId}
    >
      {children}
      {badge}
    </StyledBadgeContainer>
  );
};

// Attach sub-component to Badge
Badge.Container = BadgeContainer;

export default Badge;
