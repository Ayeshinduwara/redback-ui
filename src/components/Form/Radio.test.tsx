import { render, screen, fireEvent } from '@testing-library/react';
import { Radio, RadioGroup } from './Radio';
import { Form, useFormContext } from './Form';
import { renderWithTheme } from '../../../jest.utils';

describe('<Radio />', () => {
  it('renders with label', () => {
    renderWithTheme(
      <Form>
        <Radio name="test" value="option1" label="Option 1" />
      </Form>
    );
    
    expect(screen.getByLabelText('Option 1')).toBeInTheDocument();
    expect(screen.getByRole('radio')).toBeInTheDocument();
  });

  it('renders without label', () => {
    renderWithTheme(
      <Form>
        <Radio name="test" value="option1" />
      </Form>
    );
    
    expect(screen.getByRole('radio')).toBeInTheDocument();
  });

  it('handles controlled component behavior', () => {
    const handleChange = jest.fn();
    const { rerender } = renderWithTheme(
      <Form>
        <Radio name="test" value="option1" label="Option 1" checked={false} onChange={handleChange} />
      </Form>
    );
    
    const radio = screen.getByRole('radio');
    expect(radio).not.toBeChecked();
    
    fireEvent.click(radio);
    expect(handleChange).toHaveBeenCalledWith('option1');
    
    // Value should not change internally if controlled
    expect(radio).not.toBeChecked();
    
    rerender(
      <Form>
        <Radio name="test" value="option1" label="Option 1" checked={true} onChange={handleChange} />
      </Form>
    );
    expect(radio).toBeChecked();
  });

  it('handles uncontrolled component behavior', () => {
    renderWithTheme(
      <Form>
        <Radio name="test" value="option1" label="Option 1" />
      </Form>
    );
    
    const radio = screen.getByRole('radio');
    expect(radio).not.toBeChecked();
    
    fireEvent.click(radio);
    expect(radio).toBeChecked();
  });

  it('integrates with form context', () => {
    renderWithTheme(
      <Form>
        <Radio name="test" value="option1" label="Option 1" />
      </Form>
    );
    
    const radio = screen.getByRole('radio');
    fireEvent.click(radio);
    
    // Form context should be updated
    expect(radio).toBeChecked();
  });

  it('applies disabled state', () => {
    renderWithTheme(
      <Form>
        <Radio name="test" value="option1" label="Option 1" disabled />
      </Form>
    );
    
    const radio = screen.getByRole('radio');
    expect(radio).toBeDisabled();
  });

  it('applies required attribute', () => {
    renderWithTheme(
      <Form>
        <Radio name="test" value="option1" label="Option 1" required />
      </Form>
    );
    
    const radio = screen.getByRole('radio');
    expect(radio).toBeRequired();
  });

  it('calls onChange when clicked', () => {
    const handleChange = jest.fn();
    renderWithTheme(
      <Form>
        <Radio name="test" value="option1" label="Option 1" onChange={handleChange} />
      </Form>
    );
    
    const radio = screen.getByRole('radio');
    fireEvent.click(radio);
    
    expect(handleChange).toHaveBeenCalledWith('option1');
  });

  it('updates form context on change', () => {
    const TestComponent = () => {
      const { values } = useFormContext();
      return (
        <div>
          <Radio name="test" value="option1" label="Option 1" />
          <div data-testid="form-value">{values.test}</div>
        </div>
      );
    };
    
    renderWithTheme(
      <Form>
        <TestComponent />
      </Form>
    );
    
    const radio = screen.getByRole('radio');
    const formValue = screen.getByTestId('form-value');
    
    expect(formValue).toHaveTextContent('');
    
    fireEvent.click(radio);
    expect(formValue).toHaveTextContent('option1');
  });

  it('marks field as touched on blur', () => {
    const TestComponent = () => {
      const { touched } = useFormContext();
      return (
        <div>
          <Radio name="test" value="option1" label="Option 1" />
          <div data-testid="touched">{String(touched.test)}</div>
        </div>
      );
    };
    
    renderWithTheme(
      <Form>
        <TestComponent />
      </Form>
    );
    
    const radio = screen.getByRole('radio');
    const touched = screen.getByTestId('touched');
    
    expect(touched).toHaveTextContent('false');
    
    fireEvent.blur(radio);
    expect(touched).toHaveTextContent('true');
  });
});

describe('<RadioGroup />', () => {
  const options = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3', disabled: true },
  ];

  it('renders all radio options', () => {
    renderWithTheme(
      <Form>
        <RadioGroup name="test" options={options} />
      </Form>
    );
    
    expect(screen.getByLabelText('Option 1')).toBeInTheDocument();
    expect(screen.getByLabelText('Option 2')).toBeInTheDocument();
    expect(screen.getByLabelText('Option 3')).toBeInTheDocument();
    
    const radios = screen.getAllByRole('radio');
    expect(radios).toHaveLength(3);
  });

  it('handles controlled component behavior', () => {
    const handleChange = jest.fn();
    const { rerender } = renderWithTheme(
      <Form>
        <RadioGroup name="test" options={options} value="option1" onChange={handleChange} />
      </Form>
    );
    
    const option1 = screen.getByLabelText('Option 1');
    const option2 = screen.getByLabelText('Option 2');
    
    expect(option1).toBeChecked();
    expect(option2).not.toBeChecked();
    
    fireEvent.click(option2);
    expect(handleChange).toHaveBeenCalledWith('option2');
    
    // Value should not change internally if controlled
    expect(option1).toBeChecked();
    expect(option2).not.toBeChecked();
    
    rerender(
      <Form>
        <RadioGroup name="test" options={options} value="option2" onChange={handleChange} />
      </Form>
    );
    expect(option1).not.toBeChecked();
    expect(option2).toBeChecked();
  });

  it('applies disabled state to individual options', () => {
    renderWithTheme(
      <Form>
        <RadioGroup name="test" options={options} />
      </Form>
    );
    
    const option3 = screen.getByLabelText('Option 3');
    expect(option3).toBeDisabled();
  });

  it('applies disabled state to all options', () => {
    renderWithTheme(
      <Form>
        <RadioGroup name="test" options={options} disabled />
      </Form>
    );
    
    const radios = screen.getAllByRole('radio');
    radios.forEach(radio => {
      expect(radio).toBeDisabled();
    });
  });

  it('applies required attribute to all options', () => {
    renderWithTheme(
      <Form>
        <RadioGroup name="test" options={options} required />
      </Form>
    );
    
    const radios = screen.getAllByRole('radio');
    radios.forEach(radio => {
      expect(radio).toBeRequired();
    });
  });

  it('updates form context on change', () => {
    const TestComponent = () => {
      const { values } = useFormContext();
      return (
        <div>
          <RadioGroup name="test" options={options} />
          <div data-testid="form-value">{values.test}</div>
        </div>
      );
    };
    
    renderWithTheme(
      <Form>
        <TestComponent />
      </Form>
    );
    
    const option2 = screen.getByLabelText('Option 2');
    const formValue = screen.getByTestId('form-value');
    
    expect(formValue).toHaveTextContent('');
    
    fireEvent.click(option2);
    expect(formValue).toHaveTextContent('option2');
  });
});
