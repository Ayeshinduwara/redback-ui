import React from 'react';
import { render, screen } from '@testing-library/react';
import { renderWithTheme } from '../../../jest.utils';
import { Spinner } from './Spinner';

describe('Spinner', () => {
  it('renders with default props', () => {
    renderWithTheme(<Spinner />);
    
    const spinner = screen.getByTestId('Spinner');
    const spinnerElement = screen.getByTestId('Spinner-spinner');
    const label = screen.getByTestId('Spinner-label');
    
    expect(spinner).toBeInTheDocument();
    expect(spinnerElement).toBeInTheDocument();
    expect(label).toHaveTextContent('Loading...');
    expect(spinner).toHaveAttribute('role', 'status');
    expect(spinner).toHaveAttribute('aria-label', 'Loading...');
  });

  it('renders with custom label', () => {
    renderWithTheme(<Spinner label="Please wait..." />);
    
    const label = screen.getByTestId('Spinner-label');
    expect(label).toHaveTextContent('Please wait...');
  });

  it('renders without label when label is empty', () => {
    renderWithTheme(<Spinner label="" />);
    
    const label = screen.queryByTestId('Spinner-label');
    expect(label).not.toBeInTheDocument();
  });

  it('renders with different sizes', () => {
    const { rerender } = renderWithTheme(<Spinner size="sm" />);
    let spinnerElement = screen.getByTestId('Spinner-spinner');
    expect(spinnerElement).toHaveStyle('width: 16px');
    expect(spinnerElement).toHaveStyle('height: 16px');

    rerender(<Spinner size="md" />);
    spinnerElement = screen.getByTestId('Spinner-spinner');
    expect(spinnerElement).toHaveStyle('width: 24px');
    expect(spinnerElement).toHaveStyle('height: 24px');

    rerender(<Spinner size="lg" />);
    spinnerElement = screen.getByTestId('Spinner-spinner');
    expect(spinnerElement).toHaveStyle('width: 32px');
    expect(spinnerElement).toHaveStyle('height: 32px');
  });

  it('renders with different variants', () => {
    const { rerender } = renderWithTheme(<Spinner variant="primary" />);
    let spinnerElement = screen.getByTestId('Spinner-spinner');
    expect(spinnerElement).toHaveStyle('border-top-color: rgb(59, 130, 246)');

    rerender(<Spinner variant="success" />);
    spinnerElement = screen.getByTestId('Spinner-spinner');
    expect(spinnerElement).toHaveStyle('border-top-color: rgb(16, 185, 129)');

    rerender(<Spinner variant="error" />);
    spinnerElement = screen.getByTestId('Spinner-spinner');
    expect(spinnerElement).toHaveStyle('border-top-color: rgb(239, 68, 68)');
  });

  it('renders with custom color', () => {
    renderWithTheme(<Spinner color="secondary" />);
    
    const spinnerElement = screen.getByTestId('Spinner-spinner');
    expect(spinnerElement).toHaveStyle('border-top-color: rgb(107, 114, 128)');
  });

  it('applies custom className', () => {
    renderWithTheme(<Spinner className="custom-spinner" />);
    
    const spinner = screen.getByTestId('Spinner');
    expect(spinner).toHaveClass('custom-spinner');
  });

  it('applies custom data-testid', () => {
    renderWithTheme(<Spinner data-testid="custom-spinner" />);
    
    const spinner = screen.getByTestId('custom-spinner');
    expect(spinner).toBeInTheDocument();
  });

  it('has proper accessibility attributes', () => {
    renderWithTheme(<Spinner label="Loading data..." />);
    
    const spinner = screen.getByTestId('Spinner');
    expect(spinner).toHaveAttribute('role', 'status');
    expect(spinner).toHaveAttribute('aria-label', 'Loading data...');
  });

  it('has animation class', () => {
    renderWithTheme(<Spinner />);
    
    const spinnerElement = screen.getByTestId('Spinner-spinner');
    const computedStyle = window.getComputedStyle(spinnerElement);
    expect(computedStyle.animationName).toBe('spin');
    expect(computedStyle.animationDuration).toBe('1s');
    expect(computedStyle.animationTimingFunction).toBe('linear');
    expect(computedStyle.animationIterationCount).toBe('infinite');
  });
});
