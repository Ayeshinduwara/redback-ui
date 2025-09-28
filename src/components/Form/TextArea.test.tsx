import { render, screen, fireEvent } from '@testing-library/react';
import { TextArea } from './TextArea';
import { Form, useFormContext } from './Form';
import { renderWithTheme } from '../../../jest.utils';

describe('<TextArea />', () => {
  it('renders with label', () => {
    renderWithTheme(
      <Form>
        <TextArea name="test" label="Test TextArea" />
      </Form>
    );
    
    expect(screen.getByLabelText('Test TextArea')).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('renders without label', () => {
    renderWithTheme(
      <Form>
        <TextArea name="test" />
      </Form>
    );
    
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('handles controlled component behavior', () => {
    const handleChange = jest.fn();
    const { rerender } = renderWithTheme(
      <Form>
        <TextArea name="test" label="Test TextArea" value="initial" onChange={handleChange} />
      </Form>
    );
    
    const textarea = screen.getByRole('textbox');
    expect(textarea).toHaveValue('initial');
    
    fireEvent.change(textarea, { target: { value: 'updated' } });
    expect(handleChange).toHaveBeenCalledWith('updated');
    
    // Value should not change internally if controlled
    expect(textarea).toHaveValue('initial');
    
    rerender(
      <Form>
        <TextArea name="test" label="Test TextArea" value="updated" onChange={handleChange} />
      </Form>
    );
    expect(textarea).toHaveValue('updated');
  });

  it('handles uncontrolled component behavior', () => {
    renderWithTheme(
      <Form>
        <TextArea name="test" label="Test TextArea" defaultValue="initial" />
      </Form>
    );
    
    const textarea = screen.getByRole('textbox');
    expect(textarea).toHaveValue('initial');
    
    fireEvent.change(textarea, { target: { value: 'updated' } });
    expect(textarea).toHaveValue('updated');
  });

  it('integrates with form context', () => {
    renderWithTheme(
      <Form>
        <TextArea name="test" label="Test TextArea" />
      </Form>
    );
    
    const textarea = screen.getByRole('textbox');
    fireEvent.change(textarea, { target: { value: 'test value' } });
    
    // Form context should be updated
    expect(textarea).toHaveValue('test value');
  });

  it('applies disabled state', () => {
    renderWithTheme(
      <Form>
        <TextArea name="test" label="Test TextArea" disabled />
      </Form>
    );
    
    const textarea = screen.getByRole('textbox');
    expect(textarea).toBeDisabled();
  });

  it('applies readonly state', () => {
    renderWithTheme(
      <Form>
        <TextArea name="test" label="Test TextArea" readonly />
      </Form>
    );
    
    const textarea = screen.getByRole('textbox');
    expect(textarea).toHaveAttribute('readOnly');
  });

  it('applies required attribute', () => {
    renderWithTheme(
      <Form>
        <TextArea name="test" label="Test TextArea" required />
      </Form>
    );
    
    const textarea = screen.getByRole('textbox');
    expect(textarea).toBeRequired();
  });

  it('renders different sizes', () => {
    const { rerender } = renderWithTheme(
      <Form>
        <TextArea name="test" label="Small TextArea" size="sm" />
      </Form>
    );
    
    const textarea = screen.getByRole('textbox');
    expect(textarea).toHaveStyle('font-size: 0.875rem');
    
    rerender(
      <Form>
        <TextArea name="test" label="Large TextArea" size="lg" />
      </Form>
    );
    
    expect(textarea).toHaveStyle('font-size: 1.125rem');
  });

  it('shows helper text', () => {
    renderWithTheme(
      <Form>
        <TextArea name="test" label="Test TextArea" helperText="This is helper text" />
      </Form>
    );
    
    expect(screen.getByText('This is helper text')).toBeInTheDocument();
  });

  it('shows error message', () => {
    renderWithTheme(
      <Form>
        <TextArea name="test" label="Test TextArea" error="This is an error" />
      </Form>
    );
    
    expect(screen.getByText('This is an error')).toBeInTheDocument();
  });

  it('shows success message', () => {
    renderWithTheme(
      <Form>
        <TextArea name="test" label="Test TextArea" success="This is success" />
      </Form>
    );
    
    expect(screen.getByText('This is success')).toBeInTheDocument();
  });

  it('shows warning message', () => {
    renderWithTheme(
      <Form>
        <TextArea name="test" label="Test TextArea" warning="This is a warning" />
      </Form>
    );
    
    expect(screen.getByText('This is a warning')).toBeInTheDocument();
  });

  it('shows character count when enabled', () => {
    renderWithTheme(
      <Form>
        <TextArea name="test" label="Test TextArea" showCharCount maxLength={10} defaultValue="hello" />
      </Form>
    );
    
    expect(screen.getByText('5/10')).toBeInTheDocument();
  });

  it('enforces max length', () => {
    renderWithTheme(
      <Form>
        <TextArea name="test" label="Test TextArea" maxLength={5} />
      </Form>
    );
    
    const textarea = screen.getByRole('textbox');
    fireEvent.change(textarea, { target: { value: 'this is too long' } });
    
    // Should not update value if it exceeds maxLength
    expect(textarea).toHaveValue('');
  });

  it('handles auto-resize when enabled', () => {
    renderWithTheme(
      <Form>
        <TextArea name="test" label="Test TextArea" autoResize minRows={2} maxRows={5} />
      </Form>
    );
    
    const textarea = screen.getByRole('textbox');
    expect(textarea).toHaveAttribute('rows', '2');
  });

  it('calls onFocus and onBlur events', () => {
    const handleFocus = jest.fn();
    const handleBlur = jest.fn();
    
    renderWithTheme(
      <Form>
        <TextArea name="test" label="Test TextArea" onFocus={handleFocus} onBlur={handleBlur} />
      </Form>
    );
    
    const textarea = screen.getByRole('textbox');
    
    fireEvent.focus(textarea);
    expect(handleFocus).toHaveBeenCalledTimes(1);
    
    fireEvent.blur(textarea);
    expect(handleBlur).toHaveBeenCalledTimes(1);
  });

  it('updates form context on change', () => {
    const TestComponent = () => {
      const { values } = useFormContext();
      return (
        <div>
          <TextArea name="test" label="Test TextArea" />
          <div data-testid="form-value">{values.test}</div>
        </div>
      );
    };
    
    renderWithTheme(
      <Form>
        <TestComponent />
      </Form>
    );
    
    const textarea = screen.getByRole('textbox');
    const formValue = screen.getByTestId('form-value');
    
    expect(formValue).toHaveTextContent('');
    
    fireEvent.change(textarea, { target: { value: 'test value' } });
    expect(formValue).toHaveTextContent('test value');
  });

  it('marks field as touched on blur', () => {
    const TestComponent = () => {
      const { touched } = useFormContext();
      return (
        <div>
          <TextArea name="test" label="Test TextArea" />
          <div data-testid="touched">{String(touched.test)}</div>
        </div>
      );
    };
    
    renderWithTheme(
      <Form>
        <TestComponent />
      </Form>
    );
    
    const textarea = screen.getByRole('textbox');
    const touched = screen.getByTestId('touched');
    
    expect(touched).toHaveTextContent('false');
    
    fireEvent.blur(textarea);
    expect(touched).toHaveTextContent('true');
  });

  it('shows required asterisk when required', () => {
    renderWithTheme(
      <Form>
        <TextArea name="test" label="Required TextArea" required />
      </Form>
    );
    
    expect(screen.getByText('Required TextArea')).toBeInTheDocument();
    expect(screen.getByText('*')).toBeInTheDocument();
  });
});
