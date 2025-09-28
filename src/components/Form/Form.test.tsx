import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Form, useFormContext } from './Form';
import { renderWithTheme } from '../../../jest.utils';

// Mock child component to test form context
const MockFormField = ({ name, label }: { name: string; label: string }) => {
  const { values, setValue, errors, touched } = useFormContext();
  
  return (
    <div>
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        value={values[name] || ''}
        onChange={(e) => setValue(name, e.target.value)}
        data-testid={`input-${name}`}
      />
      {errors[name] && touched[name] && (
        <div data-testid={`error-${name}`}>{errors[name]}</div>
      )}
    </div>
  );
};

describe('<Form />', () => {
  it('renders with children', () => {
    renderWithTheme(
      <Form>
        <div data-testid="form-child">Test Content</div>
      </Form>
    );
    expect(screen.getByTestId('form-child')).toBeInTheDocument();
  });

  it('provides form context to children', () => {
    renderWithTheme(
      <Form>
        <MockFormField name="test" label="Test Field" />
      </Form>
    );
    expect(screen.getByLabelText('Test Field')).toBeInTheDocument();
  });

  it('handles form submission', async () => {
    const handleSubmit = jest.fn();
    renderWithTheme(
      <Form onSubmit={handleSubmit}>
        <MockFormField name="test" label="Test Field" />
        <button type="submit" data-testid="submit-button">Submit</button>
      </Form>
    );

    fireEvent.click(screen.getByTestId('submit-button'));
    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith({});
    });
  });

  it('validates form on submission', async () => {
    const validationSchema = {
      test: (value: string) => value ? undefined : 'Required field'
    };
    
    renderWithTheme(
      <Form validationSchema={validationSchema}>
        <MockFormField name="test" label="Test Field" />
        <button type="submit" data-testid="submit-button">Submit</button>
      </Form>
    );

    fireEvent.click(screen.getByTestId('submit-button'));
    
    await waitFor(() => {
      expect(screen.getByTestId('error-test')).toHaveTextContent('Required field');
    });
  });

  it('clears errors when field value changes', async () => {
    const validationSchema = {
      test: (value: string) => value ? undefined : 'Required field'
    };
    
    renderWithTheme(
      <Form validationSchema={validationSchema}>
        <MockFormField name="test" label="Test Field" />
        <button type="submit" data-testid="submit-button">Submit</button>
      </Form>
    );

    // Submit to trigger validation error
    fireEvent.click(screen.getByTestId('submit-button'));
    
    await waitFor(() => {
      expect(screen.getByTestId('error-test')).toHaveTextContent('Required field');
    });

    // Type in field to clear error
    fireEvent.change(screen.getByTestId('input-test'), { target: { value: 'test value' } });
    
    await waitFor(() => {
      expect(screen.queryByTestId('error-test')).not.toBeInTheDocument();
    });
  });

  it('handles async form submission', async () => {
    const handleSubmit = jest.fn().mockResolvedValue(undefined);
    renderWithTheme(
      <Form onSubmit={handleSubmit}>
        <MockFormField name="test" label="Test Field" />
        <button type="submit" data-testid="submit-button">Submit</button>
      </Form>
    );

    fireEvent.click(screen.getByTestId('submit-button'));
    
    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalled();
    });
  });

  it('prevents multiple submissions when already submitting', async () => {
    const handleSubmit = jest.fn().mockImplementation(() => new Promise(resolve => setTimeout(resolve, 100)));
    renderWithTheme(
      <Form onSubmit={handleSubmit}>
        <MockFormField name="test" label="Test Field" />
        <button type="submit" data-testid="submit-button">Submit</button>
      </Form>
    );

    // Click submit multiple times quickly
    fireEvent.click(screen.getByTestId('submit-button'));
    fireEvent.click(screen.getByTestId('submit-button'));
    fireEvent.click(screen.getByTestId('submit-button'));
    
    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledTimes(1);
    });
  });

  it('uses initial values', () => {
    const initialValues = { test: 'initial value' };
    renderWithTheme(
      <Form initialValues={initialValues}>
        <MockFormField name="test" label="Test Field" />
      </Form>
    );

    expect(screen.getByTestId('input-test')).toHaveValue('initial value');
  });

  it('handles field blur validation', async () => {
    const validationSchema = {
      test: (value: string) => value ? undefined : 'Required field'
    };
    
    renderWithTheme(
      <Form validationSchema={validationSchema} onSubmit={jest.fn()}>
        <MockFormField name="test" label="Test Field" />
      </Form>
    );

    const input = screen.getByTestId('input-test');
    
    // Focus and blur without value
    fireEvent.focus(input);
    fireEvent.blur(input);
    
    await waitFor(() => {
      expect(screen.getByTestId('error-test')).toHaveTextContent('Required field');
    });
  });
});
