import React from 'react';
import { render, screen } from '@testing-library/react';
import { renderWithTheme } from '../../../jest.utils';
import { Skeleton } from './Skeleton';

describe('Skeleton', () => {
  it('renders with default props', () => {
    renderWithTheme(<Skeleton />);
    
    const skeleton = screen.getByTestId('Skeleton');
    expect(skeleton).toBeInTheDocument();
    expect(skeleton).toHaveAttribute('aria-hidden', 'true');
    expect(skeleton).toHaveStyle('width: 100%');
    expect(skeleton).toHaveStyle('height: 20px');
    expect(skeleton).toHaveStyle('border-radius: 4px');
  });

  it('renders with custom dimensions', () => {
    renderWithTheme(<Skeleton width={200} height={50} />);
    
    const skeleton = screen.getByTestId('Skeleton');
    expect(skeleton).toHaveStyle('width: 200px');
    expect(skeleton).toHaveStyle('height: 50px');
  });

  it('renders with custom border radius', () => {
    renderWithTheme(<Skeleton borderRadius="8px" />);
    
    const skeleton = screen.getByTestId('Skeleton');
    expect(skeleton).toHaveStyle('border-radius: 8px');
  });

  it('applies custom className', () => {
    renderWithTheme(<Skeleton className="custom-skeleton" />);
    
    const skeleton = screen.getByTestId('Skeleton');
    expect(skeleton).toHaveClass('custom-skeleton');
  });

  it('applies custom data-testid', () => {
    renderWithTheme(<Skeleton data-testid="custom-skeleton" />);
    
    const skeleton = screen.getByTestId('custom-skeleton');
    expect(skeleton).toBeInTheDocument();
  });

  it('has shimmer animation', () => {
    renderWithTheme(<Skeleton />);
    
    const skeleton = screen.getByTestId('Skeleton');
    const computedStyle = window.getComputedStyle(skeleton);
    expect(computedStyle.animationName).toBe('shimmer');
    expect(computedStyle.animationDuration).toBe('1.5s');
    expect(computedStyle.animationIterationCount).toBe('infinite');
  });
});

describe('SkeletonText', () => {
  it('renders with default props', () => {
    renderWithTheme(<Skeleton.Text />);
    
    const skeletonText = screen.getByTestId('SkeletonText');
    expect(skeletonText).toBeInTheDocument();
    expect(skeletonText).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders with custom number of lines', () => {
    renderWithTheme(<Skeleton.Text lines={3} />);
    
    const skeletonText = screen.getByTestId('SkeletonText');
    expect(skeletonText).toBeInTheDocument();
  });

  it('renders with custom width', () => {
    renderWithTheme(<Skeleton.Text width="80%" />);
    
    const skeletonText = screen.getByTestId('SkeletonText');
    expect(skeletonText).toBeInTheDocument();
  });

  it('renders with custom line height', () => {
    renderWithTheme(<Skeleton.Text lineHeight="1.5" />);
    
    const skeletonText = screen.getByTestId('SkeletonText');
    expect(skeletonText).toBeInTheDocument();
  });

  it('renders with custom spacing', () => {
    renderWithTheme(<Skeleton.Text spacing="1rem" />);
    
    const skeletonText = screen.getByTestId('SkeletonText');
    expect(skeletonText).toBeInTheDocument();
  });

  it('applies custom className', () => {
    renderWithTheme(<Skeleton.Text className="custom-text" />);
    
    const skeletonText = screen.getByTestId('SkeletonText');
    expect(skeletonText).toHaveClass('custom-text');
  });

  it('applies custom data-testid', () => {
    renderWithTheme(<Skeleton.Text data-testid="custom-text" />);
    
    const skeletonText = screen.getByTestId('custom-text');
    expect(skeletonText).toBeInTheDocument();
  });
});

describe('SkeletonContainer', () => {
  it('renders with children', () => {
    renderWithTheme(
      <Skeleton.Container>
        <Skeleton width={100} height={20} />
        <Skeleton.Text lines={2} />
      </Skeleton.Container>
    );
    
    const container = screen.getByTestId('SkeletonContainer');
    const skeleton = screen.getByTestId('Skeleton');
    const skeletonText = screen.getByTestId('SkeletonText');
    
    expect(container).toBeInTheDocument();
    expect(skeleton).toBeInTheDocument();
    expect(skeletonText).toBeInTheDocument();
  });

  it('applies custom className', () => {
    renderWithTheme(
      <Skeleton.Container className="custom-container">
        <Skeleton />
      </Skeleton.Container>
    );
    
    const container = screen.getByTestId('SkeletonContainer');
    expect(container).toHaveClass('custom-container');
  });

  it('applies custom data-testid', () => {
    renderWithTheme(
      <Skeleton.Container data-testid="custom-container">
        <Skeleton />
      </Skeleton.Container>
    );
    
    const container = screen.getByTestId('custom-container');
    expect(container).toBeInTheDocument();
  });
});
