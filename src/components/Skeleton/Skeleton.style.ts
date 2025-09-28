import styled, { keyframes } from 'styled-components';

const shimmer = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
`;

type StyledSkeletonProps = {
  $width: string | number;
  $height: string | number;
  $borderRadius: string | number;
};

type StyledSkeletonTextProps = {
  $lines: number;
  $width: string | number;
  $lineHeight: string | number;
  $spacing: string | number;
};

export const StyledSkeleton = styled.div<StyledSkeletonProps>`
  background: linear-gradient(
    90deg,
    ${props => props.theme?.colors?.background?.secondary || '#f3f4f6'} 25%,
    ${props => props.theme?.colors?.background?.tertiary || '#e5e7eb'} 50%,
    ${props => props.theme?.colors?.background?.secondary || '#f3f4f6'} 75%
  );
  background-size: 200px 100%;
  animation: ${shimmer} 1.5s infinite;
  border-radius: ${props => typeof props.$borderRadius === 'number' ? `${props.$borderRadius}px` : props.$borderRadius};
  width: ${props => typeof props.$width === 'number' ? `${props.$width}px` : props.$width};
  height: ${props => typeof props.$height === 'number' ? `${props.$height}px` : props.$height};
  display: block;
  flex-shrink: 0;
`;

export const StyledSkeletonText = styled.div<StyledSkeletonTextProps>`
  display: flex;
  flex-direction: column;
  gap: ${props => typeof props.$spacing === 'number' ? `${props.$spacing}px` : props.$spacing};
  
  &::before {
    content: '';
    display: block;
    background: linear-gradient(
      90deg,
      ${props => props.theme?.colors?.background?.secondary || '#f3f4f6'} 25%,
      ${props => props.theme?.colors?.background?.tertiary || '#e5e7eb'} 50%,
      ${props => props.theme?.colors?.background?.secondary || '#f3f4f6'} 75%
    );
    background-size: 200px 100%;
    animation: ${shimmer} 1.5s infinite;
    border-radius: ${props => props.theme?.borderRadius?.sm || '4px'};
    width: ${props => typeof props.$width === 'number' ? `${props.$width}px` : props.$width};
    height: ${props => typeof props.$lineHeight === 'number' ? `${props.$lineHeight}px` : props.$lineHeight};
  }
  
  ${props => {
    const lines = [];
    for (let i = 1; i < props.$lines; i++) {
      lines.push(`
        &::after {
          content: '';
          display: block;
          background: linear-gradient(
            90deg,
            ${props.theme?.colors?.background?.secondary || '#f3f4f6'} 25%,
            ${props.theme?.colors?.background?.tertiary || '#e5e7eb'} 50%,
            ${props.theme?.colors?.background?.secondary || '#f3f4f6'} 75%
          );
          background-size: 200px 100%;
          animation: ${shimmer} 1.5s infinite;
          border-radius: ${props.theme?.borderRadius?.sm || '4px'};
          width: ${typeof props.$width === 'number' ? `${props.$width}px` : props.$width};
          height: ${typeof props.$lineHeight === 'number' ? `${props.$lineHeight}px` : props.$lineHeight};
        }
      `);
    }
    return lines.join('\n');
  }}
`;

export const StyledSkeletonContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme?.spacing?.sm || '0.5rem'};
`;
