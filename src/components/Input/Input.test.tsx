import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from './Input';
import { RedbackUiThemeProvider } from '../../providers/RedbackUiThemeProvider/RedbackUiThemeProvider';
import { themes } from '../../themes';

// Helper function to render Input with theme provider
const renderWithTheme = (component: React.ReactElement) => {
  return render(
    <RedbackUiThemeProvider theme={themes.default}>
      {component}
    </RedbackUiThemeProvider>
  );
};

describe('Input', () => {
  it('renders with basic props', () => {
    renderWithTheme(<Input placeholder="Enter text" />);
    
    const input = screen.getByTestId('Input');
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('placeholder', 'Enter text');
    expect(input).toHaveAttribute('type', 'text');
  });

  it('renders with label', () => {
    renderWithTheme(<Input label="Test Label" />);
    
    expect(screen.getByText('Test Label')).toBeInTheDocument();
  });

  it('renders with required label', () => {
    renderWithTheme(<Input label="Required Field" required />);
    
    const label = screen.getByText('Required Field');
    expect(label).toBeInTheDocument();
    expect(screen.getByLabelText('required')).toBeInTheDocument();
  });

  it('handles controlled value', () => {
    const handleChange = jest.fn();
    renderWithTheme(
      <Input value="test value" onChange={handleChange} />
    );
    
    const input = screen.getByTestId('Input');
    expect(input).toHaveValue('test value');
    
    fireEvent.change(input, { target: { value: 'new value' } });
    expect(handleChange).toHaveBeenCalledWith('new value');
  });

  it('handles uncontrolled value', () => {
    const handleChange = jest.fn();
    renderWithTheme(
      <Input defaultValue="default value" onChange={handleChange} />
    );
    
    const input = screen.getByTestId('Input');
    expect(input).toHaveValue('default value');
    
    fireEvent.change(input, { target: { value: 'new value' } });
    expect(handleChange).toHaveBeenCalledWith('new value');
  });

  it('renders different input types', () => {
    const { rerender } = renderWithTheme(<Input type="email" />);
    expect(screen.getByTestId('Input')).toHaveAttribute('type', 'email');
    
    rerender(<Input type="password" />);
    expect(screen.getByTestId('Input')).toHaveAttribute('type', 'password');
    
    rerender(<Input type="number" />);
    expect(screen.getByTestId('Input')).toHaveAttribute('type', 'number');
  });

  it('renders different sizes', () => {
    const { rerender } = renderWithTheme(<Input size="sm" />);
    expect(screen.getByTestId('Input')).toHaveClass('input-sm');
    
    rerender(<Input size="md" />);
    expect(screen.getByTestId('Input')).toHaveClass('input-md');
    
    rerender(<Input size="lg" />);
    expect(screen.getByTestId('Input')).toHaveClass('input-lg');
  });

  it('renders disabled state', () => {
    renderWithTheme(<Input disabled />);
    
    const input = screen.getByTestId('Input');
    expect(input).toBeDisabled();
  });

  it('renders readonly state', () => {
    renderWithTheme(<Input readonly />);
    
    const input = screen.getByTestId('Input');
    expect(input).toHaveAttribute('readOnly');
  });

  it('renders error state', () => {
    renderWithTheme(<Input error="This field has an error" />);
    
    expect(screen.getByText('This field has an error')).toBeInTheDocument();
    expect(screen.getByTestId('Input')).toHaveClass('input-error');
  });

  it('renders success state', () => {
    renderWithTheme(<Input success="This field is valid" />);
    
    expect(screen.getByText('This field is valid')).toBeInTheDocument();
    expect(screen.getByTestId('Input')).toHaveClass('input-success');
  });

  it('renders warning state', () => {
    renderWithTheme(<Input warning="This field has a warning" />);
    
    expect(screen.getByText('This field has a warning')).toBeInTheDocument();
    expect(screen.getByTestId('Input')).toHaveClass('input-warning');
  });

  it('renders helper text', () => {
    renderWithTheme(<Input helperText="This is helper text" />);
    
    expect(screen.getByText('This is helper text')).toBeInTheDocument();
  });

  it('renders character count', () => {
    renderWithTheme(
      <Input 
        value="test" 
        maxLength={10} 
        showCharCount 
      />
    );
    
    expect(screen.getByText('4/10')).toBeInTheDocument();
  });

  it('shows over limit character count', () => {
    renderWithTheme(
      <Input 
        value="this is a very long text" 
        maxLength={10} 
        showCharCount 
      />
    );
    
    const charCount = screen.getByText('25/10');
    expect(charCount).toHaveClass('char-count-over-limit');
  });

  it('renders clearable input', () => {
    const handleChange = jest.fn();
    renderWithTheme(
      <Input 
        value="test value" 
        clearable 
        onChange={handleChange} 
      />
    );
    
    const clearButton = screen.getByLabelText('Clear input');
    expect(clearButton).toBeInTheDocument();
    
    fireEvent.click(clearButton);
    expect(handleChange).toHaveBeenCalledWith('');
  });

  it('renders password toggle', () => {
    renderWithTheme(<Input type="password" value="password123" />);
    
    const toggleButton = screen.getByLabelText('Show password');
    expect(toggleButton).toBeInTheDocument();
    
    fireEvent.click(toggleButton);
    expect(screen.getByLabelText('Hide password')).toBeInTheDocument();
    expect(screen.getByTestId('Input')).toHaveAttribute('type', 'text');
  });

  it('respects maxLength', () => {
    const handleChange = jest.fn();
    renderWithTheme(
      <Input 
        value="test" 
        maxLength={5} 
        onChange={handleChange} 
      />
    );
    
    const input = screen.getByTestId('Input');
    fireEvent.change(input, { target: { value: 'this is too long' } });
    
    // Should not call onChange with value longer than maxLength
    expect(handleChange).not.toHaveBeenCalledWith('this is too long');
  });

  it('handles focus and blur events', () => {
    const handleFocus = jest.fn();
    const handleBlur = jest.fn();
    
    renderWithTheme(
      <Input 
        onFocus={handleFocus} 
        onBlur={handleBlur} 
      />
    );
    
    const input = screen.getByTestId('Input');
    
    fireEvent.focus(input);
    expect(handleFocus).toHaveBeenCalled();
    
    fireEvent.blur(input);
    expect(handleBlur).toHaveBeenCalled();
  });

  it('forwards ref correctly', () => {
    const ref = jest.fn();
    renderWithTheme(<Input ref={ref} />);
    
    expect(ref).toHaveBeenCalled();
  });

  it('applies custom className', () => {
    renderWithTheme(<Input className="custom-class" />);
    
    const wrapper = screen.getByTestId('Input').parentElement;
    expect(wrapper).toHaveClass('custom-class');
  });

  it('renders with proper accessibility attributes', () => {
    renderWithTheme(
      <Input 
        id="test-input"
        name="testName"
        required
        aria-label="Test input"
      />
    );
    
    const input = screen.getByTestId('Input');
    expect(input).toHaveAttribute('id', 'test-input');
    expect(input).toHaveAttribute('name', 'testName');
    expect(input).toHaveAttribute('required');
    expect(input).toHaveAttribute('aria-label', 'Test input');
  });
});
