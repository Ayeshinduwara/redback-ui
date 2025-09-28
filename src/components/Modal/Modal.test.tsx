import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Modal } from './Modal';
import { renderWithTheme } from '../../../jest.utils';

// Mock createPortal to render in the same container for testing
jest.mock('react-dom', () => ({
	...jest.requireActual('react-dom'),
	createPortal: (node: React.ReactNode) => node,
}));

describe('<Modal />', () => {
	const mockOnClose = jest.fn();

	beforeEach(() => {
		mockOnClose.mockClear();
	});

	it('renders when isOpen is true', () => {
		renderWithTheme(
			<Modal isOpen={true} onClose={mockOnClose}>
				<Modal.Body>Modal content</Modal.Body>
			</Modal>
		);
		
		expect(screen.getByText('Modal content')).toBeInTheDocument();
	});

	it('does not render when isOpen is false', () => {
		renderWithTheme(
			<Modal isOpen={false} onClose={mockOnClose}>
				<Modal.Body>Modal content</Modal.Body>
			</Modal>
		);
		
		expect(screen.queryByText('Modal content')).not.toBeInTheDocument();
	});

	it('calls onClose when backdrop is clicked', () => {
		renderWithTheme(
			<Modal isOpen={true} onClose={mockOnClose}>
				<Modal.Body>Modal content</Modal.Body>
			</Modal>
		);
		
		fireEvent.click(screen.getByTestId('Modal-overlay'));
		expect(mockOnClose).toHaveBeenCalledTimes(1);
	});

	it('does not call onClose when modal content is clicked', () => {
		renderWithTheme(
			<Modal isOpen={true} onClose={mockOnClose}>
				<Modal.Body>Modal content</Modal.Body>
			</Modal>
		);
		
		fireEvent.click(screen.getByTestId('Modal'));
		expect(mockOnClose).not.toHaveBeenCalled();
	});

	it('calls onClose when escape key is pressed', () => {
		renderWithTheme(
			<Modal isOpen={true} onClose={mockOnClose}>
				<Modal.Body>Modal content</Modal.Body>
			</Modal>
		);
		
		fireEvent.keyDown(document, { key: 'Escape' });
		expect(mockOnClose).toHaveBeenCalledTimes(1);
	});

	it('does not call onClose when escape key is pressed if closeOnEscape is false', () => {
		renderWithTheme(
			<Modal isOpen={true} onClose={mockOnClose} closeOnEscape={false}>
				<Modal.Body>Modal content</Modal.Body>
			</Modal>
		);
		
		fireEvent.keyDown(document, { key: 'Escape' });
		expect(mockOnClose).not.toHaveBeenCalled();
	});

	it('does not call onClose when backdrop is clicked if closeOnBackdropClick is false', () => {
		renderWithTheme(
			<Modal isOpen={true} onClose={mockOnClose} closeOnBackdropClick={false}>
				<Modal.Body>Modal content</Modal.Body>
			</Modal>
		);
		
		fireEvent.click(screen.getByTestId('Modal-overlay'));
		expect(mockOnClose).not.toHaveBeenCalled();
	});

	it('renders with different sizes', () => {
		const { rerender } = renderWithTheme(
			<Modal isOpen={true} onClose={mockOnClose} size="sm">
				<Modal.Body>Small modal</Modal.Body>
			</Modal>
		);
		expect(screen.getByText('Small modal')).toBeInTheDocument();

		rerender(
			<Modal isOpen={true} onClose={mockOnClose} size="lg">
				<Modal.Body>Large modal</Modal.Body>
			</Modal>
		);
		expect(screen.getByText('Large modal')).toBeInTheDocument();

		rerender(
			<Modal isOpen={true} onClose={mockOnClose} size="fullscreen">
				<Modal.Body>Fullscreen modal</Modal.Body>
			</Modal>
		);
		expect(screen.getByText('Fullscreen modal')).toBeInTheDocument();
	});

	it('has proper accessibility attributes', () => {
		renderWithTheme(
			<Modal isOpen={true} onClose={mockOnClose}>
				<Modal.Body>Modal content</Modal.Body>
			</Modal>
		);
		
		const modal = screen.getByTestId('Modal');
		expect(modal).toHaveAttribute('role', 'dialog');
		expect(modal).toHaveAttribute('aria-modal', 'true');
		expect(modal).toHaveAttribute('tabIndex', '-1');
	});

	it('applies custom className', () => {
		renderWithTheme(
			<Modal isOpen={true} onClose={mockOnClose} className="custom-modal">
				<Modal.Body>Modal content</Modal.Body>
			</Modal>
		);
		
		expect(screen.getByTestId('Modal')).toHaveClass('custom-modal');
	});

	it('applies custom data-testid', () => {
		renderWithTheme(
			<Modal isOpen={true} onClose={mockOnClose} data-testid="custom-modal">
				<Modal.Body>Modal content</Modal.Body>
			</Modal>
		);
		
		expect(screen.getByTestId('custom-modal')).toBeInTheDocument();
	});
});

describe('Modal sub-components', () => {
	const mockOnClose = jest.fn();

	beforeEach(() => {
		mockOnClose.mockClear();
	});

	it('renders Modal.Header with close button', () => {
		renderWithTheme(
			<Modal isOpen={true} onClose={mockOnClose}>
				<Modal.Header onClose={mockOnClose}>
					<Modal.Title>Modal Title</Modal.Title>
				</Modal.Header>
			</Modal>
		);
		
		expect(screen.getByText('Modal Title')).toBeInTheDocument();
		expect(screen.getByTestId('modal-close-button')).toBeInTheDocument();
	});

	it('renders Modal.Header without close button', () => {
		renderWithTheme(
			<Modal isOpen={true} onClose={mockOnClose}>
				<Modal.Header showCloseButton={false}>
					<Modal.Title>Modal Title</Modal.Title>
				</Modal.Header>
			</Modal>
		);
		
		expect(screen.getByText('Modal Title')).toBeInTheDocument();
		expect(screen.queryByTestId('modal-close-button')).not.toBeInTheDocument();
	});

	it('calls onClose when close button is clicked', () => {
		renderWithTheme(
			<Modal isOpen={true} onClose={mockOnClose}>
				<Modal.Header onClose={mockOnClose}>
					<Modal.Title>Modal Title</Modal.Title>
				</Modal.Header>
			</Modal>
		);
		
		fireEvent.click(screen.getByTestId('modal-close-button'));
		expect(mockOnClose).toHaveBeenCalledTimes(1);
	});

	it('renders Modal.Body', () => {
		renderWithTheme(
			<Modal isOpen={true} onClose={mockOnClose}>
				<Modal.Body>Modal body content</Modal.Body>
			</Modal>
		);
		
		expect(screen.getByText('Modal body content')).toBeInTheDocument();
	});

	it('renders Modal.Footer', () => {
		renderWithTheme(
			<Modal isOpen={true} onClose={mockOnClose}>
				<Modal.Footer>
					<button>Cancel</button>
					<button>Save</button>
				</Modal.Footer>
			</Modal>
		);
		
		expect(screen.getByText('Cancel')).toBeInTheDocument();
		expect(screen.getByText('Save')).toBeInTheDocument();
	});

	it('renders Modal.Title', () => {
		renderWithTheme(
			<Modal isOpen={true} onClose={mockOnClose}>
				<Modal.Header>
					<Modal.Title>Modal Title</Modal.Title>
				</Modal.Header>
			</Modal>
		);
		
		expect(screen.getByText('Modal Title')).toBeInTheDocument();
		expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
	});

	it('applies custom className to sub-components', () => {
		renderWithTheme(
			<Modal isOpen={true} onClose={mockOnClose}>
				<Modal.Header className="custom-header">
					<Modal.Title>Title</Modal.Title>
				</Modal.Header>
				<Modal.Body className="custom-body">Body</Modal.Body>
				<Modal.Footer className="custom-footer">Footer</Modal.Footer>
			</Modal>
		);
		
		expect(screen.getByTestId('ModalHeader')).toHaveClass('custom-header');
		expect(screen.getByTestId('ModalBody')).toHaveClass('custom-body');
		expect(screen.getByTestId('ModalFooter')).toHaveClass('custom-footer');
	});
});

describe('Complete Modal example', () => {
	const mockOnClose = jest.fn();

	beforeEach(() => {
		mockOnClose.mockClear();
	});

	it('renders a complete modal with all sub-components', () => {
		renderWithTheme(
			<Modal isOpen={true} onClose={mockOnClose} size="md">
				<Modal.Header onClose={mockOnClose}>
					<Modal.Title>Modal Title</Modal.Title>
				</Modal.Header>
				<Modal.Body>
					<p>This is the modal body content.</p>
					<p>It can contain any React elements.</p>
				</Modal.Body>
				<Modal.Footer>
					<button onClick={mockOnClose}>Cancel</button>
					<button>Save</button>
				</Modal.Footer>
			</Modal>
		);

		expect(screen.getByText('Modal Title')).toBeInTheDocument();
		expect(screen.getByText('This is the modal body content.')).toBeInTheDocument();
		expect(screen.getByText('It can contain any React elements.')).toBeInTheDocument();
		expect(screen.getByText('Cancel')).toBeInTheDocument();
		expect(screen.getByText('Save')).toBeInTheDocument();
		expect(screen.getByTestId('modal-close-button')).toBeInTheDocument();
	});
});

describe('Focus management', () => {
	const mockOnClose = jest.fn();

	beforeEach(() => {
		mockOnClose.mockClear();
	});

	it('focuses the modal when opened', () => {
		renderWithTheme(
			<Modal isOpen={true} onClose={mockOnClose}>
				<Modal.Body>Modal content</Modal.Body>
			</Modal>
		);
		
		const modal = screen.getByTestId('Modal');
		expect(modal).toHaveFocus();
	});

	it('handles tab navigation within modal', () => {
		renderWithTheme(
			<Modal isOpen={true} onClose={mockOnClose}>
				<Modal.Header onClose={mockOnClose}>
					<Modal.Title>Modal Title</Modal.Title>
				</Modal.Header>
				<Modal.Body>
					<input data-testid="input1" />
					<input data-testid="input2" />
				</Modal.Body>
				<Modal.Footer>
					<button data-testid="button1">Cancel</button>
					<button data-testid="button2">Save</button>
				</Modal.Footer>
			</Modal>
		);
		
		const input1 = screen.getByTestId('input1');
		const input2 = screen.getByTestId('input2');
		const button1 = screen.getByTestId('button1');
		const button2 = screen.getByTestId('button2');
		
		// Focus first element
		input1.focus();
		expect(input1).toHaveFocus();
		
		// Test that elements are focusable
		input2.focus();
		expect(input2).toHaveFocus();
		
		button1.focus();
		expect(button1).toHaveFocus();
		
		button2.focus();
		expect(button2).toHaveFocus();
	});
});