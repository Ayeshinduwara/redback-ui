import React, { FC, ReactNode, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { StyledModalOverlay, StyledModalContent } from './Modal.style';

type ModalSize = 'sm' | 'md' | 'lg' | 'fullscreen';

type ModalProps = {
	isOpen: boolean;
	onClose: () => void;
	size?: ModalSize;
	children: ReactNode;
	closeOnBackdropClick?: boolean;
	closeOnEscape?: boolean;
	className?: string;
	'data-testid'?: string;
};

const ModalBase: FC<ModalProps> = ({
	isOpen,
	onClose,
	size = 'md',
	children,
	closeOnBackdropClick = true,
	closeOnEscape = true,
	className,
	'data-testid': dataTestId = 'Modal',
}) => {
	const modalRef = useRef<HTMLDivElement>(null);
	const previousActiveElement = useRef<HTMLElement | null>(null);

	// Handle escape key
	const handleEscape = useCallback((e: KeyboardEvent) => {
		if (closeOnEscape && e.key === 'Escape') {
			onClose();
		}
	}, [closeOnEscape, onClose]);

	// Handle backdrop click
	const handleBackdropClick = useCallback((e: React.MouseEvent) => {
		if (closeOnBackdropClick && e.target === e.currentTarget) {
			onClose();
		}
	}, [closeOnBackdropClick, onClose]);

	// Focus management
	useEffect(() => {
		if (isOpen) {
			// Store the currently focused element
			previousActiveElement.current = document.activeElement as HTMLElement;
			
			// Focus the modal
			if (modalRef.current) {
				modalRef.current.focus();
			}
			
			// Add escape key listener
			document.addEventListener('keydown', handleEscape);
			
			// Prevent body scroll
			document.body.style.overflow = 'hidden';
		} else {
			// Restore focus to the previously focused element
			if (previousActiveElement.current) {
				previousActiveElement.current.focus();
			}
			
			// Remove escape key listener
			document.removeEventListener('keydown', handleEscape);
			
			// Restore body scroll
			document.body.style.overflow = 'unset';
		}

		// Cleanup
		return () => {
			document.removeEventListener('keydown', handleEscape);
			document.body.style.overflow = 'unset';
		};
	}, [isOpen, handleEscape]);

	// Focus trap
	const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
		if (e.key === 'Tab') {
			const focusableElements = modalRef.current?.querySelectorAll(
				'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
			) as NodeListOf<HTMLElement>;
			
			if (focusableElements && focusableElements.length > 0) {
				const firstElement = focusableElements[0];
				const lastElement = focusableElements[focusableElements.length - 1];
				
				if (e.shiftKey) {
					// Shift + Tab
					if (document.activeElement === firstElement) {
						e.preventDefault();
						lastElement.focus();
					}
				} else {
					// Tab
					if (document.activeElement === lastElement) {
						e.preventDefault();
						firstElement.focus();
					}
				}
			}
		}
	}, []);

	if (!isOpen) return null;

	return createPortal(
		<StyledModalOverlay
			onClick={handleBackdropClick}
			data-testid={`${dataTestId}-overlay`}
		>
			<StyledModalContent
				ref={modalRef}
				$size={size}
				className={className}
				data-testid={dataTestId}
				role="dialog"
				aria-modal="true"
				tabIndex={-1}
				onKeyDown={handleKeyDown}
			>
				{children}
			</StyledModalContent>
		</StyledModalOverlay>,
		document.body
	);
};

// Sub-components
type ModalHeaderProps = {
	children: ReactNode;
	onClose?: () => void;
	showCloseButton?: boolean;
	className?: string;
	'data-testid'?: string;
};

export const ModalHeader: FC<ModalHeaderProps> = ({
	children,
	onClose,
	showCloseButton = true,
	className,
	'data-testid': dataTestId = 'ModalHeader',
}) => (
	<div className={`modal-header ${className || ''}`} data-testid={dataTestId}>
		<div className="modal-header-content">
			{children}
		</div>
		{showCloseButton && onClose && (
			<button
				className="modal-close-button"
				onClick={onClose}
				aria-label="Close modal"
				data-testid="modal-close-button"
			>
				×
			</button>
		)}
	</div>
);

type ModalBodyProps = {
	children: ReactNode;
	className?: string;
	'data-testid'?: string;
};

export const ModalBody: FC<ModalBodyProps> = ({
	children,
	className,
	'data-testid': dataTestId = 'ModalBody',
}) => (
	<div className={`modal-body ${className || ''}`} data-testid={dataTestId}>
		{children}
	</div>
);

type ModalFooterProps = {
	children: ReactNode;
	className?: string;
	'data-testid'?: string;
};

export const ModalFooter: FC<ModalFooterProps> = ({
	children,
	className,
	'data-testid': dataTestId = 'ModalFooter',
}) => (
	<div className={`modal-footer ${className || ''}`} data-testid={dataTestId}>
		{children}
	</div>
);

type ModalTitleProps = {
	children: ReactNode;
	className?: string;
	'data-testid'?: string;
};

export const ModalTitle: FC<ModalTitleProps> = ({
	children,
	className,
	'data-testid': dataTestId = 'ModalTitle',
}) => (
	<h2 className={`modal-title ${className || ''}`} data-testid={dataTestId}>
		{children}
	</h2>
);

type ModalComponent = FC<ModalProps> & {
	Header: FC<ModalHeaderProps>;
	Body: FC<ModalBodyProps>;
	Footer: FC<ModalFooterProps>;
	Title: FC<ModalTitleProps>;
};

export const Modal = ModalBase as unknown as ModalComponent;

// Attach sub-components to Modal
Modal.Header = ModalHeader;
Modal.Body = ModalBody;
Modal.Footer = ModalFooter;
Modal.Title = ModalTitle;