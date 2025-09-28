import { render, screen, fireEvent } from '@testing-library/react';
import { Checkbox } from './Checkbox';
import { Form, useFormContext } from './Form';
import { renderWithTheme } from '../../../jest.utils';

describe('<Checkbox />', () => {
  it('renders with label', () => {
    renderWithTheme(
      <Form>
        <Checkbox name="test" label="Test Checkbox" />
      </Form>
    );
    
    expect(screen.getByLabelText('Test Checkbox')).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).toBeInTheDocument();
  });

  it('renders without label', () => {
    renderWithTheme(
      <Form>
        <Checkbox name="test" />
      </Form>
    );
    
    expect(screen.getByRole('checkbox')).toBeInTheDocument();
  });

  it('handles controlled component behavior', () => {
    const handleChange = jest.fn();
    const { rerender } = renderWithTheme(
      <Form>
        <Checkbox name="test" label="Test Checkbox" checked={false} onChange={handleChange} />
      </Form>
    );
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
    
    fireEvent.click(checkbox);
    expect(handleChange).toHaveBeenCalledWith(true);
    
    // Value should not change internally if controlled
    expect(checkbox).not.toBeChecked();
    
    rerender(
      <Form>
        <Checkbox name="test" label="Test Checkbox" checked={true} onChange={handleChange} />
      </Form>
    );
    expect(checkbox).toBeChecked();
  });

  it('handles uncontrolled component behavior', () => {
    renderWithTheme(
      <Form>
        <Checkbox name="test" label="Test Checkbox" defaultChecked={false} />
      </Form>
    );
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
    
    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();
  });

  it('integrates with form context', () => {
    renderWithTheme(
      <Form>
        <Checkbox name="test" label="Test Checkbox" />
      </Form>
    );
    
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    
    // Form context should be updated
    expect(checkbox).toBeChecked();
  });

  it('applies disabled state', () => {
    renderWithTheme(
      <Form>
        <Checkbox name="test" label="Test Checkbox" disabled />
      </Form>
    );
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeDisabled();
  });

  it('applies required attribute', () => {
    renderWithTheme(
      <Form>
        <Checkbox name="test" label="Test Checkbox" required />
      </Form>
    );
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeRequired();
  });

  it('handles indeterminate state', () => {
    renderWithTheme(
      <Form>
        <Checkbox name="test" label="Test Checkbox" indeterminate />
      </Form>
    );
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toHaveAttribute('data-indeterminate', 'true');
  });

  it('calls onChange when clicked', () => {
    const handleChange = jest.fn();
    renderWithTheme(
      <Form>
        <Checkbox name="test" label="Test Checkbox" onChange={handleChange} />
      </Form>
    );
    
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    
    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it('updates form context on change', () => {
    const TestComponent = () => {
      const { values } = useFormContext();
      return (
        <div>
          <Checkbox name="test" label="Test Checkbox" />
          <div data-testid="form-value">{String(values.test)}</div>
        </div>
      );
    };
    
    renderWithTheme(
      <Form>
        <TestComponent />
      </Form>
    );
    
    const checkbox = screen.getByRole('checkbox');
    const formValue = screen.getByTestId('form-value');
    
    expect(formValue).toHaveTextContent('false');
    
    fireEvent.click(checkbox);
    expect(formValue).toHaveTextContent('true');
  });

  it('marks field as touched on blur', () => {
    const TestComponent = () => {
      const { touched } = Form.useFormContext();
      return (
        <div>
          <Checkbox name="test" label="Test Checkbox" />
          <div data-testid="touched">{String(touched.test)}</div>
        </div>
      );
    };
    
    renderWithTheme(
      <Form>
        <TestComponent />
      </Form>
    );
    
    const checkbox = screen.getByRole('checkbox');
    const touched = screen.getByTestId('touched');
    
    expect(touched).toHaveTextContent('false');
    
    fireEvent.blur(checkbox);
    expect(touched).toHaveTextContent('true');
  });
});
