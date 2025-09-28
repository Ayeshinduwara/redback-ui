import React from 'react';
import { Tabs } from './Tabs';
import type { Meta, StoryObj } from '@storybook/react';

const meta = {
	title: 'Components/Tabs',
	component: Tabs,
	parameters: {
		layout: 'padded',
	},
	tags: ['autodocs'],
	argTypes: {
		orientation: {
			control: { type: 'select' },
			options: ['horizontal', 'vertical'],
		},
	},
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: (args) => (
		<Tabs {...args} defaultValue="tab1">
			<Tabs.List>
				<Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
				<Tabs.Tab value="tab2">Tab 2</Tabs.Tab>
				<Tabs.Tab value="tab3">Tab 3</Tabs.Tab>
			</Tabs.List>
			<Tabs.Panel value="tab1">
				<h3>Content for Tab 1</h3>
				<p>This is the content for the first tab. It can contain any React elements.</p>
			</Tabs.Panel>
			<Tabs.Panel value="tab2">
				<h3>Content for Tab 2</h3>
				<p>This is the content for the second tab. It can contain any React elements.</p>
			</Tabs.Panel>
			<Tabs.Panel value="tab3">
				<h3>Content for Tab 3</h3>
				<p>This is the content for the third tab. It can contain any React elements.</p>
			</Tabs.Panel>
		</Tabs>
	),
};

export const WithDisabledTab: Story = {
	render: (args) => (
		<Tabs {...args} defaultValue="tab1">
			<Tabs.List>
				<Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
				<Tabs.Tab value="tab2" disabled>Disabled Tab</Tabs.Tab>
				<Tabs.Tab value="tab3">Tab 3</Tabs.Tab>
			</Tabs.List>
			<Tabs.Panel value="tab1">
				<h3>Content for Tab 1</h3>
				<p>This tab is enabled and clickable.</p>
			</Tabs.Panel>
			<Tabs.Panel value="tab2">
				<h3>Content for Disabled Tab</h3>
				<p>This content should not be visible since the tab is disabled.</p>
			</Tabs.Panel>
			<Tabs.Panel value="tab3">
				<h3>Content for Tab 3</h3>
				<p>This tab is also enabled and clickable.</p>
			</Tabs.Panel>
		</Tabs>
	),
};

export const VerticalOrientation: Story = {
	render: (args) => (
		<Tabs {...args} defaultValue="tab1" orientation="vertical">
			<Tabs.List>
				<Tabs.Tab value="tab1">Settings</Tabs.Tab>
				<Tabs.Tab value="tab2">Profile</Tabs.Tab>
				<Tabs.Tab value="tab3">Notifications</Tabs.Tab>
			</Tabs.List>
			<Tabs.Panel value="tab1">
				<h3>Settings</h3>
				<p>Configure your application settings here.</p>
			</Tabs.Panel>
			<Tabs.Panel value="tab2">
				<h3>Profile</h3>
				<p>Manage your profile information here.</p>
			</Tabs.Panel>
			<Tabs.Panel value="tab3">
				<h3>Notifications</h3>
				<p>Control your notification preferences here.</p>
			</Tabs.Panel>
		</Tabs>
	),
};

export const WithFormContent: Story = {
	render: (args) => (
		<Tabs {...args} defaultValue="personal">
			<Tabs.List>
				<Tabs.Tab value="personal">Personal Info</Tabs.Tab>
				<Tabs.Tab value="contact">Contact Details</Tabs.Tab>
				<Tabs.Tab value="preferences">Preferences</Tabs.Tab>
			</Tabs.List>
			<Tabs.Panel value="personal">
				<form>
					<div style={{ marginBottom: '1rem' }}>
						<label htmlFor="firstName">First Name:</label>
						<input id="firstName" type="text" style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }} />
					</div>
					<div style={{ marginBottom: '1rem' }}>
						<label htmlFor="lastName">Last Name:</label>
						<input id="lastName" type="text" style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }} />
					</div>
				</form>
			</Tabs.Panel>
			<Tabs.Panel value="contact">
				<form>
					<div style={{ marginBottom: '1rem' }}>
						<label htmlFor="email">Email:</label>
						<input id="email" type="email" style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }} />
					</div>
					<div style={{ marginBottom: '1rem' }}>
						<label htmlFor="phone">Phone:</label>
						<input id="phone" type="tel" style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }} />
					</div>
				</form>
			</Tabs.Panel>
			<Tabs.Panel value="preferences">
				<form>
					<div style={{ marginBottom: '1rem' }}>
						<label>
							<input type="checkbox" style={{ marginRight: '0.5rem' }} />
							Email notifications
						</label>
					</div>
					<div style={{ marginBottom: '1rem' }}>
						<label>
							<input type="checkbox" style={{ marginRight: '0.5rem' }} />
							SMS notifications
						</label>
					</div>
				</form>
			</Tabs.Panel>
		</Tabs>
	),
};

export const ManyTabs: Story = {
	render: (args) => (
		<Tabs {...args} defaultValue="tab1">
			<Tabs.List>
				<Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
				<Tabs.Tab value="tab2">Tab 2</Tabs.Tab>
				<Tabs.Tab value="tab3">Tab 3</Tabs.Tab>
				<Tabs.Tab value="tab4">Tab 4</Tabs.Tab>
				<Tabs.Tab value="tab5">Tab 5</Tabs.Tab>
				<Tabs.Tab value="tab6">Tab 6</Tabs.Tab>
				<Tabs.Tab value="tab7">Tab 7</Tabs.Tab>
			</Tabs.List>
			<Tabs.Panel value="tab1">
				<h3>Content for Tab 1</h3>
				<p>This demonstrates how tabs handle overflow with many tabs.</p>
			</Tabs.Panel>
			<Tabs.Panel value="tab2">
				<h3>Content for Tab 2</h3>
				<p>This is the second tab content.</p>
			</Tabs.Panel>
			<Tabs.Panel value="tab3">
				<h3>Content for Tab 3</h3>
				<p>This is the third tab content.</p>
			</Tabs.Panel>
			<Tabs.Panel value="tab4">
				<h3>Content for Tab 4</h3>
				<p>This is the fourth tab content.</p>
			</Tabs.Panel>
			<Tabs.Panel value="tab5">
				<h3>Content for Tab 5</h3>
				<p>This is the fifth tab content.</p>
			</Tabs.Panel>
			<Tabs.Panel value="tab6">
				<h3>Content for Tab 6</h3>
				<p>This is the sixth tab content.</p>
			</Tabs.Panel>
			<Tabs.Panel value="tab7">
				<h3>Content for Tab 7</h3>
				<p>This is the seventh tab content.</p>
			</Tabs.Panel>
		</Tabs>
	),
};
