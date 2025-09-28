import React from 'react';
import { render, screen } from '@testing-library/react';
import { renderWithTheme } from '../../../jest.utils';
import { Badge } from './Badge';

describe('Badge', () => {
  it('renders with count', () => {
    renderWithTheme(<Badge count={5}>Button</Badge>);
    
    const badge = screen.getByTestId('Badge-badge');
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveTextContent('5');
  });

  it('renders with dot variant', () => {
    renderWithTheme(<Badge dot>Button</Badge>);
    
    const badge = screen.getByTestId('Badge-badge');
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveTextContent('');
  });

  it('renders without children when only count is provided', () => {
    renderWithTheme(<Badge count={3} />);
    
    const badge = screen.getByTestId('Badge-badge');
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveTextContent('3');
  });

  it('does not render when count is 0 and showZero is false', () => {
    renderWithTheme(<Badge count={0} showZero={false}>Button</Badge>);
    
    const badge = screen.queryByTestId('Badge-badge');
    expect(badge).not.toBeInTheDocument();
  });

  it('renders when count is 0 and showZero is true', () => {
    renderWithTheme(<Badge count={0} showZero={true}>Button</Badge>);
    
    const badge = screen.getByTestId('Badge-badge');
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveTextContent('0');
  });

  it('respects max count', () => {
    renderWithTheme(<Badge count={150} max={99}>Button</Badge>);
    
    const badge = screen.getByTestId('Badge-badge');
    expect(badge).toHaveTextContent('99+');
  });

  it('renders with different variants', () => {
    const { rerender } = renderWithTheme(<Badge count={5} variant="primary">Button</Badge>);
    let badge = screen.getByTestId('Badge-badge');
    expect(badge).toBeInTheDocument();

    rerender(<Badge count={5} variant="success">Button</Badge>);
    badge = screen.getByTestId('Badge-badge');
    expect(badge).toBeInTheDocument();

    rerender(<Badge count={5} variant="error">Button</Badge>);
    badge = screen.getByTestId('Badge-badge');
    expect(badge).toBeInTheDocument();

    rerender(<Badge count={5} variant="outline">Button</Badge>);
    badge = screen.getByTestId('Badge-badge');
    expect(badge).toBeInTheDocument();
  });

  it('renders with different sizes', () => {
    const { rerender } = renderWithTheme(<Badge count={5} size="sm">Button</Badge>);
    let badge = screen.getByTestId('Badge-badge');
    expect(badge).toBeInTheDocument();

    rerender(<Badge count={5} size="md">Button</Badge>);
    badge = screen.getByTestId('Badge-badge');
    expect(badge).toBeInTheDocument();

    rerender(<Badge count={5} size="lg">Button</Badge>);
    badge = screen.getByTestId('Badge-badge');
    expect(badge).toBeInTheDocument();
  });

  it('renders with custom color', () => {
    renderWithTheme(<Badge count={5} color="secondary">Button</Badge>);
    
    const badge = screen.getByTestId('Badge-badge');
    expect(badge).toBeInTheDocument();
  });

  it('applies custom className', () => {
    renderWithTheme(<Badge count={5} className="custom-badge">Button</Badge>);
    
    const container = screen.getByTestId('Badge');
    expect(container).toHaveClass('custom-badge');
  });

  it('applies custom data-testid', () => {
    renderWithTheme(<Badge count={5} data-testid="custom-badge">Button</Badge>);
    
    const container = screen.getByTestId('custom-badge');
    expect(container).toBeInTheDocument();
  });

  it('renders children correctly', () => {
    renderWithTheme(<Badge count={5}>Test Button</Badge>);
    
    const container = screen.getByTestId('Badge');
    expect(container).toHaveTextContent('Test Button');
  });
});

describe('BadgeContainer', () => {
  it('renders with children and badge', () => {
    renderWithTheme(
      <Badge.Container badge={<Badge count={5} />}>
        <button>Button</button>
      </Badge.Container>
    );
    
    const container = screen.getByTestId('BadgeContainer');
    const button = screen.getByText('Button');
    const badge = screen.getByTestId('Badge-badge');
    
    expect(container).toBeInTheDocument();
    expect(button).toBeInTheDocument();
    expect(badge).toBeInTheDocument();
  });

  it('applies custom className', () => {
    renderWithTheme(
      <Badge.Container className="custom-container" badge={<Badge count={5} />}>
        <button>Button</button>
      </Badge.Container>
    );
    
    const container = screen.getByTestId('BadgeContainer');
    expect(container).toHaveClass('custom-container');
  });

  it('applies custom data-testid', () => {
    renderWithTheme(
      <Badge.Container data-testid="custom-container" badge={<Badge count={5} />}>
        <button>Button</button>
      </Badge.Container>
    );
    
    const container = screen.getByTestId('custom-container');
    expect(container).toBeInTheDocument();
  });
});
