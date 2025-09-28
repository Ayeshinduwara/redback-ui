import { render, screen, fireEvent } from '@testing-library/react';
import { Switch } from './Switch';
import { Form, useFormContext } from './Form';
import { renderWithTheme } from '../../../jest.utils';

describe('<Switch />', () => {
  it('renders with label', () => {
    renderWithTheme(
      <Form>
        <Switch name="test" label="Test Switch" />
      </Form>
    );
    
    expect(screen.getByLabelText('Test Switch')).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).toBeInTheDocument();
  });

  it('renders without label', () => {
    renderWithTheme(
      <Form>
        <Switch name="test" />
      </Form>
    );
    
    expect(screen.getByRole('checkbox')).toBeInTheDocument();
  });

  it('handles controlled component behavior', () => {
    const handleChange = jest.fn();
    const { rerender } = renderWithTheme(
      <Form>
        <Switch name="test" label="Test Switch" checked={false} onChange={handleChange} />
      </Form>
    );
    
    const switchInput = screen.getByRole('checkbox');
    expect(switchInput).not.toBeChecked();
    
    fireEvent.click(switchInput);
    expect(handleChange).toHaveBeenCalledWith(true);
    
    // Value should not change internally if controlled
    expect(switchInput).not.toBeChecked();
    
    rerender(
      <Form>
        <Switch name="test" label="Test Switch" checked={true} onChange={handleChange} />
      </Form>
    );
    expect(switchInput).toBeChecked();
  });

  it('handles uncontrolled component behavior', () => {
    renderWithTheme(
      <Form>
        <Switch name="test" label="Test Switch" defaultChecked={false} />
      </Form>
    );
    
    const switchInput = screen.getByRole('checkbox');
    expect(switchInput).not.toBeChecked();
    
    fireEvent.click(switchInput);
    expect(switchInput).toBeChecked();
  });

  it('integrates with form context', () => {
    renderWithTheme(
      <Form>
        <Switch name="test" label="Test Switch" />
      </Form>
    );
    
    const switchInput = screen.getByRole('checkbox');
    fireEvent.click(switchInput);
    
    // Form context should be updated
    expect(switchInput).toBeChecked();
  });

  it('applies disabled state', () => {
    renderWithTheme(
      <Form>
        <Switch name="test" label="Test Switch" disabled />
      </Form>
    );
    
    const switchInput = screen.getByRole('checkbox');
    expect(switchInput).toBeDisabled();
  });

  it('applies required attribute', () => {
    renderWithTheme(
      <Form>
        <Switch name="test" label="Test Switch" required />
      </Form>
    );
    
    const switchInput = screen.getByRole('checkbox');
    expect(switchInput).toBeRequired();
  });

  it('renders different sizes', () => {
    const { rerender } = renderWithTheme(
      <Form>
        <Switch name="test" label="Small Switch" size="sm" />
      </Form>
    );
    
    const switchInput = screen.getByRole('checkbox');
    expect(switchInput).toHaveAttribute('data-size', 'sm');
    
    rerender(
      <Form>
        <Switch name="test" label="Large Switch" size="lg" />
      </Form>
    );
    
    expect(switchInput).toHaveAttribute('data-size', 'lg');
  });

  it('calls onChange when clicked', () => {
    const handleChange = jest.fn();
    renderWithTheme(
      <Form>
        <Switch name="test" label="Test Switch" onChange={handleChange} />
      </Form>
    );
    
    const switchInput = screen.getByRole('checkbox');
    fireEvent.click(switchInput);
    
    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it('updates form context on change', () => {
    const TestComponent = () => {
      const { values } = useFormContext();
      return (
        <div>
          <Switch name="test" label="Test Switch" />
          <div data-testid="form-value">{String(values.test)}</div>
        </div>
      );
    };
    
    renderWithTheme(
      <Form>
        <TestComponent />
      </Form>
    );
    
    const switchInput = screen.getByRole('checkbox');
    const formValue = screen.getByTestId('form-value');
    
    expect(formValue).toHaveTextContent('false');
    
    fireEvent.click(switchInput);
    expect(formValue).toHaveTextContent('true');
  });

  it('marks field as touched on blur', () => {
    const TestComponent = () => {
      const { touched } = useFormContext();
      return (
        <div>
          <Switch name="test" label="Test Switch" />
          <div data-testid="touched">{String(touched.test)}</div>
        </div>
      );
    };
    
    renderWithTheme(
      <Form>
        <TestComponent />
      </Form>
    );
    
    const switchInput = screen.getByRole('checkbox');
    const touched = screen.getByTestId('touched');
    
    expect(touched).toHaveTextContent('false');
    
    fireEvent.blur(switchInput);
    expect(touched).toHaveTextContent('true');
  });

  it('renders with default size when not specified', () => {
    renderWithTheme(
      <Form>
        <Switch name="test" label="Test Switch" />
      </Form>
    );
    
    const switchInput = screen.getByRole('checkbox');
    expect(switchInput).toHaveAttribute('data-size', 'md');
  });
});
