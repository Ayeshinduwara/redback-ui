import React from 'react';
import { render, screen } from '@testing-library/react';
import { renderWithTheme } from '../../../jest.utils';
import { Progress } from './Progress';

describe('Progress', () => {
  it('renders with default props', () => {
    renderWithTheme(<Progress value={50} />);
    
    const progress = screen.getByTestId('Progress');
    const progressBar = screen.getByTestId('Progress-bar');
    const progressFill = screen.getByTestId('Progress-fill');
    
    expect(progress).toBeInTheDocument();
    expect(progressBar).toBeInTheDocument();
    expect(progressFill).toBeInTheDocument();
    expect(progressFill).toHaveStyle('width: 50%');
  });

  it('renders with custom max value', () => {
    renderWithTheme(<Progress value={25} max={50} />);
    
    const progressFill = screen.getByTestId('Progress-fill');
    expect(progressFill).toHaveStyle('width: 50%');
  });

  it('clamps value between 0 and max', () => {
    const { rerender } = renderWithTheme(<Progress value={150} max={100} />);
    let progressFill = screen.getByTestId('Progress-fill');
    expect(progressFill).toHaveStyle('width: 100%');

    rerender(<Progress value={-10} max={100} />);
    progressFill = screen.getByTestId('Progress-fill');
    expect(progressFill).toHaveStyle('width: 0%');
  });

  it('renders with different variants', () => {
    const { rerender } = renderWithTheme(<Progress value={50} variant="primary" />);
    let progressBar = screen.getByTestId('Progress-bar');
    expect(progressBar).toBeInTheDocument();

    rerender(<Progress value={50} variant="success" />);
    progressBar = screen.getByTestId('Progress-bar');
    expect(progressBar).toBeInTheDocument();

    rerender(<Progress value={50} variant="error" />);
    progressBar = screen.getByTestId('Progress-bar');
    expect(progressBar).toBeInTheDocument();
  });

  it('renders with different sizes', () => {
    const { rerender } = renderWithTheme(<Progress value={50} size="sm" />);
    let progress = screen.getByTestId('Progress');
    expect(progress).toBeInTheDocument();

    rerender(<Progress value={50} size="md" />);
    progress = screen.getByTestId('Progress');
    expect(progress).toBeInTheDocument();

    rerender(<Progress value={50} size="lg" />);
    progress = screen.getByTestId('Progress');
    expect(progress).toBeInTheDocument();
  });

  it('shows label when showLabel is true', () => {
    renderWithTheme(<Progress value={50} showLabel />);
    
    const label = screen.getByTestId('Progress-label');
    expect(label).toBeInTheDocument();
    expect(label).toHaveTextContent('50%');
  });

  it('shows custom label when provided', () => {
    renderWithTheme(<Progress value={50} showLabel label="Custom Label" />);
    
    const label = screen.getByTestId('Progress-label');
    expect(label).toHaveTextContent('Custom Label');
  });

  it('does not show label when showLabel is false', () => {
    renderWithTheme(<Progress value={50} showLabel={false} />);
    
    const label = screen.queryByTestId('Progress-label');
    expect(label).not.toBeInTheDocument();
  });

  it('applies custom className', () => {
    renderWithTheme(<Progress value={50} className="custom-progress" />);
    
    const progress = screen.getByTestId('Progress');
    expect(progress).toHaveClass('custom-progress');
  });

  it('applies custom data-testid', () => {
    renderWithTheme(<Progress value={50} data-testid="custom-progress" />);
    
    const progress = screen.getByTestId('custom-progress');
    expect(progress).toBeInTheDocument();
  });
});

describe('CircularProgress', () => {
  it('renders with default props', () => {
    renderWithTheme(<Progress.Circular value={50} />);
    
    const circularProgress = screen.getByTestId('CircularProgress');
    const svg = screen.getByTestId('CircularProgress-svg');
    const background = screen.getByTestId('CircularProgress-background');
    const progress = screen.getByTestId('CircularProgress-progress');
    
    expect(circularProgress).toBeInTheDocument();
    expect(svg).toBeInTheDocument();
    expect(background).toBeInTheDocument();
    expect(progress).toBeInTheDocument();
  });

  it('renders with custom max value', () => {
    renderWithTheme(<Progress.Circular value={25} max={50} />);
    
    const circularProgress = screen.getByTestId('CircularProgress');
    expect(circularProgress).toBeInTheDocument();
  });

  it('shows label when showLabel is true', () => {
    renderWithTheme(<Progress.Circular value={50} showLabel />);
    
    const label = screen.getByTestId('CircularProgress-label');
    expect(label).toBeInTheDocument();
    expect(label).toHaveTextContent('50%');
  });

  it('shows custom label when provided', () => {
    renderWithTheme(<Progress.Circular value={50} showLabel label="Custom Label" />);
    
    const label = screen.getByTestId('CircularProgress-label');
    expect(label).toHaveTextContent('Custom Label');
  });

  it('renders with different sizes', () => {
    const { rerender } = renderWithTheme(<Progress.Circular value={50} size="sm" />);
    let circularProgress = screen.getByTestId('CircularProgress');
    expect(circularProgress).toBeInTheDocument();

    rerender(<Progress.Circular value={50} size="md" />);
    circularProgress = screen.getByTestId('CircularProgress');
    expect(circularProgress).toBeInTheDocument();

    rerender(<Progress.Circular value={50} size="lg" />);
    circularProgress = screen.getByTestId('CircularProgress');
    expect(circularProgress).toBeInTheDocument();
  });

  it('applies custom className', () => {
    renderWithTheme(<Progress.Circular value={50} className="custom-circular" />);
    
    const circularProgress = screen.getByTestId('CircularProgress');
    expect(circularProgress).toHaveClass('custom-circular');
  });

  it('applies custom data-testid', () => {
    renderWithTheme(<Progress.Circular value={50} data-testid="custom-circular" />);
    
    const circularProgress = screen.getByTestId('custom-circular');
    expect(circularProgress).toBeInTheDocument();
  });
});

describe('ProgressContainer', () => {
  it('renders with children', () => {
    renderWithTheme(
      <Progress.Container>
        <Progress value={50} />
        <Progress.Circular value={75} />
      </Progress.Container>
    );
    
    const container = screen.getByTestId('ProgressContainer');
    const progress = screen.getByTestId('Progress');
    const circularProgress = screen.getByTestId('CircularProgress');
    
    expect(container).toBeInTheDocument();
    expect(progress).toBeInTheDocument();
    expect(circularProgress).toBeInTheDocument();
  });

  it('applies custom className', () => {
    renderWithTheme(
      <Progress.Container className="custom-container">
        <Progress value={50} />
      </Progress.Container>
    );
    
    const container = screen.getByTestId('ProgressContainer');
    expect(container).toHaveClass('custom-container');
  });

  it('applies custom data-testid', () => {
    renderWithTheme(
      <Progress.Container data-testid="custom-container">
        <Progress value={50} />
      </Progress.Container>
    );
    
    const container = screen.getByTestId('custom-container');
    expect(container).toBeInTheDocument();
  });
});
