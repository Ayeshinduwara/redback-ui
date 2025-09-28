import React, { useState } from 'react';
import { Modal } from './Modal';
import { Button } from '../Button/Button';
import { fn } from '@storybook/test';
import type { Meta, StoryObj } from '@storybook/react';

const meta = {
	title: 'Components/Modal',
	component: Modal,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	argTypes: {
		onClose: { action: 'closed' },
		size: {
			control: { type: 'select' },
			options: ['sm', 'md', 'lg', 'fullscreen'],
		},
		closeOnBackdropClick: { control: 'boolean' },
		closeOnEscape: { control: 'boolean' },
	},
	args: {
		onClose: fn(),
	},
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

// Helper component for interactive stories
const ModalTrigger = ({ children, ...modalProps }: any) => {
	const [isOpen, setIsOpen] = useState(false);
	
	return (
		<>
			<Button label="Open Modal" onClick={() => setIsOpen(true)} />
			<Modal
				{...modalProps}
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
			>
				{children}
			</Modal>
		</>
	);
};

export const Default: Story = {
	render: (args) => (
		<ModalTrigger {...args}>
			<Modal.Body>
				<p>This is a basic modal with some content.</p>
			</Modal.Body>
		</ModalTrigger>
	),
};

export const Small: Story = {
	render: (args) => (
		<ModalTrigger {...args} size="sm">
			<Modal.Header onClose={() => {}}>
				<Modal.Title>Small Modal</Modal.Title>
			</Modal.Header>
			<Modal.Body>
				<p>This is a small modal (400px max width).</p>
			</Modal.Body>
			<Modal.Footer>
				<Button label="Close" onClick={() => {}} />
			</Modal.Footer>
		</ModalTrigger>
	),
};

export const Medium: Story = {
	render: (args) => (
		<ModalTrigger {...args} size="md">
			<Modal.Header onClose={() => {}}>
				<Modal.Title>Medium Modal</Modal.Title>
			</Modal.Header>
			<Modal.Body>
				<p>This is a medium modal (600px max width).</p>
				<p>It's the default size and works well for most content.</p>
			</Modal.Body>
			<Modal.Footer>
				<Button label="Cancel" onClick={() => {}} />
				<Button label="Save" onClick={() => {}} />
			</Modal.Footer>
		</ModalTrigger>
	),
};

export const Large: Story = {
	render: (args) => (
		<ModalTrigger {...args} size="lg">
			<Modal.Header onClose={() => {}}>
				<Modal.Title>Large Modal</Modal.Title>
			</Modal.Header>
			<Modal.Body>
				<p>This is a large modal (800px max width).</p>
				<p>Perfect for forms, detailed content, or data tables.</p>
				<p>It provides more space for complex layouts.</p>
			</Modal.Body>
			<Modal.Footer>
				<Button label="Cancel" onClick={() => {}} />
				<Button label="Save Changes" onClick={() => {}} />
			</Modal.Footer>
		</ModalTrigger>
	),
};

export const Fullscreen: Story = {
	render: (args) => (
		<ModalTrigger {...args} size="fullscreen">
			<Modal.Header onClose={() => {}}>
				<Modal.Title>Fullscreen Modal</Modal.Title>
			</Modal.Header>
			<Modal.Body>
				<p>This is a fullscreen modal that takes up the entire viewport.</p>
				<p>Great for immersive experiences, image galleries, or detailed editors.</p>
				<div style={{ height: '200vh', background: 'linear-gradient(45deg, #f0f0f0, #e0e0e0)' }}>
					<p>This content is scrollable to demonstrate the fullscreen experience.</p>
				</div>
			</Modal.Body>
			<Modal.Footer>
				<Button label="Close" onClick={() => {}} />
			</Modal.Footer>
		</ModalTrigger>
	),
};

export const WithoutCloseButton: Story = {
	render: (args) => (
		<ModalTrigger {...args}>
			<Modal.Header showCloseButton={false}>
				<Modal.Title>No Close Button</Modal.Title>
			</Modal.Header>
			<Modal.Body>
				<p>This modal doesn't have a close button in the header.</p>
				<p>Users must use the backdrop click or escape key to close it.</p>
			</Modal.Body>
			<Modal.Footer>
				<Button label="Close" onClick={() => {}} />
			</Modal.Footer>
		</ModalTrigger>
	),
};

export const NoBackdropClose: Story = {
	render: (args) => (
		<ModalTrigger {...args} closeOnBackdropClick={false}>
			<Modal.Header onClose={() => {}}>
				<Modal.Title>No Backdrop Close</Modal.Title>
			</Modal.Header>
			<Modal.Body>
				<p>This modal cannot be closed by clicking the backdrop.</p>
				<p>Users must use the close button or escape key.</p>
			</Modal.Body>
			<Modal.Footer>
				<Button label="Close" onClick={() => {}} />
			</Modal.Footer>
		</ModalTrigger>
	),
};

export const NoEscapeClose: Story = {
	render: (args) => (
		<ModalTrigger {...args} closeOnEscape={false}>
			<Modal.Header onClose={() => {}}>
				<Modal.Title>No Escape Close</Modal.Title>
			</Modal.Header>
			<Modal.Body>
				<p>This modal cannot be closed by pressing the Escape key.</p>
				<p>Users must use the close button or backdrop click.</p>
			</Modal.Body>
			<Modal.Footer>
				<Button label="Close" onClick={() => {}} />
			</Modal.Footer>
		</ModalTrigger>
	),
};

export const FormModal: Story = {
	render: (args) => (
		<ModalTrigger {...args} size="md">
			<Modal.Header onClose={() => {}}>
				<Modal.Title>Create New Item</Modal.Title>
			</Modal.Header>
			<Modal.Body>
				<form>
					<div style={{ marginBottom: '16px' }}>
						<label htmlFor="name">Name:</label>
						<input id="name" type="text" style={{ width: '100%', padding: '8px', marginTop: '4px' }} />
					</div>
					<div style={{ marginBottom: '16px' }}>
						<label htmlFor="description">Description:</label>
						<textarea id="description" style={{ width: '100%', padding: '8px', marginTop: '4px', height: '100px' }} />
					</div>
					<div>
						<label>
							<input type="checkbox" style={{ marginRight: '8px' }} />
							Make this item public
						</label>
					</div>
				</form>
			</Modal.Body>
			<Modal.Footer>
				<Button label="Cancel" onClick={() => {}} />
				<Button label="Create Item" onClick={() => {}} />
			</Modal.Footer>
		</ModalTrigger>
	),
};

export const ConfirmationModal: Story = {
	render: (args) => (
		<ModalTrigger {...args} size="sm">
			<Modal.Header onClose={() => {}}>
				<Modal.Title>Confirm Action</Modal.Title>
			</Modal.Header>
			<Modal.Body>
				<p>Are you sure you want to delete this item?</p>
				<p>This action cannot be undone.</p>
			</Modal.Body>
			<Modal.Footer>
				<Button label="Cancel" onClick={() => {}} />
				<Button label="Delete" color="error" onClick={() => {}} />
			</Modal.Footer>
		</ModalTrigger>
	),
};

export const LoadingModal: Story = {
	render: (args) => (
		<ModalTrigger {...args}>
			<Modal.Header onClose={() => {}}>
				<Modal.Title>Processing...</Modal.Title>
			</Modal.Header>
			<Modal.Body>
				<p>Please wait while we process your request.</p>
				<div style={{ textAlign: 'center', padding: '20px' }}>
					<div style={{ 
						width: '40px', 
						height: '40px', 
						border: '4px solid #f3f3f3',
						borderTop: '4px solid #3498db',
						borderRadius: '50%',
						animation: 'spin 1s linear infinite',
						margin: '0 auto'
					}} />
				</div>
			</Modal.Body>
		</ModalTrigger>
	),
};

export const AllSizes: Story = {
	render: () => (
		<div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
			<ModalTrigger size="sm">
				<Modal.Header onClose={() => {}}>
					<Modal.Title>Small</Modal.Title>
				</Modal.Header>
				<Modal.Body>Small modal content</Modal.Body>
			</ModalTrigger>
			<ModalTrigger size="md">
				<Modal.Header onClose={() => {}}>
					<Modal.Title>Medium</Modal.Title>
				</Modal.Header>
				<Modal.Body>Medium modal content</Modal.Body>
			</ModalTrigger>
			<ModalTrigger size="lg">
				<Modal.Header onClose={() => {}}>
					<Modal.Title>Large</Modal.Title>
				</Modal.Header>
				<Modal.Body>Large modal content</Modal.Body>
			</ModalTrigger>
			<ModalTrigger size="fullscreen">
				<Modal.Header onClose={() => {}}>
					<Modal.Title>Fullscreen</Modal.Title>
				</Modal.Header>
				<Modal.Body>Fullscreen modal content</Modal.Body>
			</ModalTrigger>
		</div>
	),
};
