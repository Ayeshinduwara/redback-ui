import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { FormField } from './FormField';
import { Form } from './Form';
import { renderWithTheme } from '../../../jest.utils';

describe('<FormField />', () => {
  it('renders with label and children', () => {
    renderWithTheme(
      <Form onSubmit={jest.fn()}>
        <FormField label="Test Label">
          <input data-testid="test-input" />
        </FormField>
      </Form>
    );
    
    expect(screen.getByText('Test Label')).toBeInTheDocument();
    expect(screen.getByTestId('test-input')).toBeInTheDocument();
  });

  it('shows required asterisk when required', () => {
    renderWithTheme(
      <Form onSubmit={jest.fn()}>
        <FormField label="Required Field" required>
          <input data-testid="test-input" />
        </FormField>
      </Form>
    );
    
    expect(screen.getByText('Required Field')).toBeInTheDocument();
    expect(screen.getByText('*')).toBeInTheDocument();
  });

  it('shows error from form context', async () => {
    const validationSchema = {
      test: (value: string) => (value ? undefined : 'Field is required')
    };
    
    renderWithTheme(
      <Form validationSchema={validationSchema} onSubmit={jest.fn()}>
        <FormField name="test" label="Test Field">
          <input data-testid="test-input" />
        </FormField>
        <button type="submit">Submit</button>
      </Form>
    );
    
    // Trigger validation by submitting
    fireEvent.click(screen.getByRole('button', { name: /submit/i }));
    
    await waitFor(() => {
      expect(screen.getByText('Field is required')).toBeInTheDocument();
    });
  });

  it('shows provided error over form context error', () => {
    renderWithTheme(
      <Form onSubmit={jest.fn()}>
        <FormField label="Test Field" error="Custom error">
          <input data-testid="test-input" />
        </FormField>
      </Form>
    );
    
    expect(screen.getByText('Custom error')).toBeInTheDocument();
  });

  it('does not show error when field is not touched', () => {
    const validationSchema = {
      test: (value: string) => (value ? undefined : 'Field is required')
    };
    
    renderWithTheme(
      <Form validationSchema={validationSchema} onSubmit={jest.fn()}>
        <FormField name="test" label="Test Field">
          <input data-testid="test-input" />
        </FormField>
      </Form>
    );
    
    // Don't trigger validation, just render
    expect(screen.queryByText('Field is required')).not.toBeInTheDocument();
  });

  it('applies error styling to label when has error', () => {
    renderWithTheme(
      <Form onSubmit={jest.fn()}>
        <FormField label="Test Field" error="Error message">
          <input data-testid="test-input" />
        </FormField>
      </Form>
    );
    
    const label = screen.getByText('Test Field');
    // Check that the label has error styling by checking if it has the error class or style
    expect(label).toHaveStyle('color: rgb(132, 33, 58)'); // Error color from theme
  });

  it('renders without label', () => {
    renderWithTheme(
      <Form onSubmit={jest.fn()}>
        <FormField>
          <input data-testid="test-input" />
        </FormField>
      </Form>
    );
    
    expect(screen.getByTestId('test-input')).toBeInTheDocument();
    expect(screen.queryByText('Test Label')).not.toBeInTheDocument();
  });

  it('renders without name prop', () => {
    renderWithTheme(
      <Form onSubmit={jest.fn()}>
        <FormField label="Test Field">
          <input data-testid="test-input" />
        </FormField>
      </Form>
    );
    
    expect(screen.getByText('Test Field')).toBeInTheDocument();
    expect(screen.getByTestId('test-input')).toBeInTheDocument();
  });
});
