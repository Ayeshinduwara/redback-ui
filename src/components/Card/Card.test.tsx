import { render, screen, fireEvent } from '@testing-library/react';
import { Card } from './Card';
import { renderWithTheme } from '../../../jest.utils';

describe('<Card />', () => {
  it('renders with children', () => {
    renderWithTheme(
      <Card>
        <div data-testid="card-content">Test Content</div>
      </Card>
    );
    expect(screen.getByTestId('card-content')).toBeInTheDocument();
  });

  it('renders with different variants', () => {
    const { rerender } = renderWithTheme(
      <Card variant="elevated" data-testid="elevated-card">
        <div>Content</div>
      </Card>
    );
    expect(screen.getByTestId('elevated-card')).toBeInTheDocument();

    rerender(
      <Card variant="outlined" data-testid="outlined-card">
        <div>Content</div>
      </Card>
    );
    expect(screen.getByTestId('outlined-card')).toBeInTheDocument();

    rerender(
      <Card variant="filled" data-testid="filled-card">
        <div>Content</div>
      </Card>
    );
    expect(screen.getByTestId('filled-card')).toBeInTheDocument();
  });

  it('handles click events when clickable', () => {
    const handleClick = jest.fn();
    renderWithTheme(
      <Card clickable onClick={handleClick} data-testid="clickable-card">
        <div>Content</div>
      </Card>
    );
    
    fireEvent.click(screen.getByTestId('clickable-card'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('does not handle click events when not clickable', () => {
    const handleClick = jest.fn();
    renderWithTheme(
      <Card onClick={handleClick} data-testid="non-clickable-card">
        <div>Content</div>
      </Card>
    );
    
    fireEvent.click(screen.getByTestId('non-clickable-card'));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('handles keyboard events when clickable', () => {
    const handleClick = jest.fn();
    renderWithTheme(
      <Card clickable onClick={handleClick} data-testid="clickable-card">
        <div>Content</div>
      </Card>
    );
    
    const card = screen.getByTestId('clickable-card');
    fireEvent.keyDown(card, { key: 'Enter' });
    expect(handleClick).toHaveBeenCalledTimes(1);
    
    fireEvent.keyDown(card, { key: ' ' });
    expect(handleClick).toHaveBeenCalledTimes(2);
  });

  it('shows loading state', () => {
    renderWithTheme(
      <Card loading data-testid="loading-card">
        <div>Content</div>
      </Card>
    );
    
    expect(screen.getByTestId('card-loading')).toBeInTheDocument();
    expect(screen.getByTestId('loading-card')).toHaveStyle('pointer-events: none');
  });

  it('shows selected state', () => {
    renderWithTheme(
      <Card selected data-testid="selected-card">
        <div>Content</div>
      </Card>
    );
    
    expect(screen.getByTestId('selected-card')).toBeInTheDocument();
  });

  it('applies hoverable styles', () => {
    renderWithTheme(
      <Card hoverable data-testid="hoverable-card">
        <div>Content</div>
      </Card>
    );
    
    expect(screen.getByTestId('hoverable-card')).toBeInTheDocument();
  });

  it('has proper accessibility attributes when clickable', () => {
    renderWithTheme(
      <Card clickable selected data-testid="clickable-card">
        <div>Content</div>
      </Card>
    );
    
    const card = screen.getByTestId('clickable-card');
    expect(card).toHaveAttribute('role', 'button');
    expect(card).toHaveAttribute('tabIndex', '0');
    expect(card).toHaveAttribute('aria-pressed', 'true');
  });

  it('does not have accessibility attributes when not clickable', () => {
    renderWithTheme(
      <Card data-testid="non-clickable-card">
        <div>Content</div>
      </Card>
    );
    
    const card = screen.getByTestId('non-clickable-card');
    expect(card).not.toHaveAttribute('role');
    expect(card).not.toHaveAttribute('tabIndex');
    expect(card).not.toHaveAttribute('aria-pressed');
  });

  it('prevents click when loading', () => {
    const handleClick = jest.fn();
    renderWithTheme(
      <Card clickable loading onClick={handleClick} data-testid="loading-card">
        <div>Content</div>
      </Card>
    );
    
    fireEvent.click(screen.getByTestId('loading-card'));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('applies custom className', () => {
    renderWithTheme(
      <Card className="custom-class" data-testid="custom-card">
        <div>Content</div>
      </Card>
    );
    
    expect(screen.getByTestId('custom-card')).toHaveClass('custom-class');
  });
});

describe('Card sub-components', () => {
  it('renders Card.Header', () => {
    renderWithTheme(
      <Card>
        <Card.Header data-testid="card-header">
          <div>Header Content</div>
        </Card.Header>
      </Card>
    );
    expect(screen.getByTestId('card-header')).toBeInTheDocument();
  });

  it('renders Card.Body', () => {
    renderWithTheme(
      <Card>
        <Card.Body data-testid="card-body">
          <div>Body Content</div>
        </Card.Body>
      </Card>
    );
    expect(screen.getByTestId('card-body')).toBeInTheDocument();
  });

  it('renders Card.Footer', () => {
    renderWithTheme(
      <Card>
        <Card.Footer data-testid="card-footer">
          <div>Footer Content</div>
        </Card.Footer>
      </Card>
    );
    expect(screen.getByTestId('card-footer')).toBeInTheDocument();
  });

  it('renders Card.Title', () => {
    renderWithTheme(
      <Card>
        <Card.Header>
          <Card.Title data-testid="card-title">Card Title</Card.Title>
        </Card.Header>
      </Card>
    );
    expect(screen.getByTestId('card-title')).toBeInTheDocument();
    expect(screen.getByText('Card Title')).toBeInTheDocument();
  });

  it('renders Card.Subtitle', () => {
    renderWithTheme(
      <Card>
        <Card.Header>
          <Card.Subtitle data-testid="card-subtitle">Card Subtitle</Card.Subtitle>
        </Card.Header>
      </Card>
    );
    expect(screen.getByTestId('card-subtitle')).toBeInTheDocument();
    expect(screen.getByText('Card Subtitle')).toBeInTheDocument();
  });

  it('renders Card.Actions', () => {
    renderWithTheme(
      <Card>
        <Card.Header>
          <Card.Actions data-testid="card-actions">
            <button>Action</button>
          </Card.Actions>
        </Card.Header>
      </Card>
    );
    expect(screen.getByTestId('card-actions')).toBeInTheDocument();
    expect(screen.getByText('Action')).toBeInTheDocument();
  });

  it('renders Card.Image', () => {
    renderWithTheme(
      <Card>
        <Card.Image 
          src="test-image.jpg" 
          alt="Test Image" 
          data-testid="card-image" 
        />
      </Card>
    );
    expect(screen.getByTestId('card-image')).toBeInTheDocument();
    expect(screen.getByAltText('Test Image')).toBeInTheDocument();
  });
});

describe('Complete Card example', () => {
  it('renders a complete card with all sub-components', () => {
    renderWithTheme(
      <Card hoverable clickable data-testid="complete-card">
        <Card.Image src="test.jpg" alt="Test" />
        <Card.Header>
          <div>
            <Card.Title>Card Title</Card.Title>
            <Card.Subtitle>Card Subtitle</Card.Subtitle>
          </div>
          <Card.Actions>
            <button>Action</button>
          </Card.Actions>
        </Card.Header>
        <Card.Body>
          <p>Card body content goes here</p>
        </Card.Body>
        <Card.Footer>
          <button>Learn More</button>
        </Card.Footer>
      </Card>
    );

    expect(screen.getByTestId('complete-card')).toBeInTheDocument();
    expect(screen.getByText('Card Title')).toBeInTheDocument();
    expect(screen.getByText('Card Subtitle')).toBeInTheDocument();
    expect(screen.getByText('Card body content goes here')).toBeInTheDocument();
    expect(screen.getByText('Action')).toBeInTheDocument();
    expect(screen.getByText('Learn More')).toBeInTheDocument();
    expect(screen.getByAltText('Test')).toBeInTheDocument();
  });
});
