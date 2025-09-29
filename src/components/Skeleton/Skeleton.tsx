import React, { FC, ReactNode } from 'react';
import { StyledSkeleton, StyledSkeletonText, StyledSkeletonContainer } from './Skeleton.style';

type SkeletonProps = {
  width?: string | number;
  height?: string | number;
  borderRadius?: string | number;
  className?: string;
  'data-testid'?: string;
};

type SkeletonTextProps = {
  lines?: number;
  width?: string | number;
  lineHeight?: string | number;
  spacing?: string | number;
  className?: string;
  'data-testid'?: string;
};

type SkeletonContainerProps = {
  children: ReactNode;
  className?: string;
  'data-testid'?: string;
};

const SkeletonBase: FC<SkeletonProps> = ({
  width = '100%',
  height = '20px',
  borderRadius = '4px',
  className,
  'data-testid': dataTestId = 'Skeleton',
}) => {
  return (
    <StyledSkeleton
      $width={width}
      $height={height}
      $borderRadius={borderRadius}
      className={className}
      data-testid={dataTestId}
      aria-hidden="true"
    />
  );
};

export const SkeletonText: FC<SkeletonTextProps> = ({
  lines = 1,
  width = '100%',
  lineHeight = '1.2',
  spacing = '0.5rem',
  className,
  'data-testid': dataTestId = 'SkeletonText',
}) => {
  return (
    <StyledSkeletonText
      $lines={lines}
      $width={width}
      $lineHeight={lineHeight}
      $spacing={spacing}
      className={className}
      data-testid={dataTestId}
      aria-hidden="true"
    />
  );
};

export const SkeletonContainer: FC<SkeletonContainerProps> = ({
  children,
  className,
  'data-testid': dataTestId = 'SkeletonContainer',
}) => {
  return (
    <StyledSkeletonContainer
      className={className}
      data-testid={dataTestId}
    >
      {children}
    </StyledSkeletonContainer>
  );
};

type SkeletonComponent = FC<SkeletonProps> & {
  Text: FC<SkeletonTextProps>;
  Container: FC<SkeletonContainerProps>;
};

export const Skeleton = SkeletonBase as unknown as SkeletonComponent;

// Attach sub-components to Skeleton
Skeleton.Text = SkeletonText;
Skeleton.Container = SkeletonContainer;

export default Skeleton;
