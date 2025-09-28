import React, { FC, ReactNode, useState, createContext, useContext } from 'react';
import { StyledTabs, StyledTabsList, StyledTabsTab, StyledTabsPanel, StyledTabsContent } from './Tabs.style';

type TabsContextType = {
	activeTab: string;
	setActiveTab: (value: string) => void;
};

const TabsContext = createContext<TabsContextType | undefined>(undefined);

const useTabsContext = () => {
	const context = useContext(TabsContext);
	if (!context) {
		throw new Error('Tabs components must be used within a Tabs component');
	}
	return context;
};

type TabsProps = {
	children: ReactNode;
	defaultValue?: string;
	value?: string;
	onValueChange?: (value: string) => void;
	orientation?: 'horizontal' | 'vertical';
	className?: string;
	'data-testid'?: string;
};

export const Tabs: FC<TabsProps> = ({
	children,
	defaultValue,
	value,
	onValueChange,
	orientation = 'horizontal',
	className,
	'data-testid': dataTestId = 'Tabs',
}) => {
	const [internalValue, setInternalValue] = useState(defaultValue || '');
	const isControlled = value !== undefined;
	const activeTab = isControlled ? value : internalValue;

	const setActiveTab = (newValue: string) => {
		if (!isControlled) {
			setInternalValue(newValue);
		}
		onValueChange?.(newValue);
	};

	const contextValue: TabsContextType = {
		activeTab,
		setActiveTab,
	};

	return (
		<TabsContext.Provider value={contextValue}>
			<StyledTabs
				$orientation={orientation}
				className={className}
				data-testid={dataTestId}
			>
				{children}
			</StyledTabs>
		</TabsContext.Provider>
	);
};

type TabsListProps = {
	children: ReactNode;
	className?: string;
	'data-testid'?: string;
};

export const TabsList: FC<TabsListProps> = ({
	children,
	className,
	'data-testid': dataTestId = 'TabsList',
}) => {
	return (
		<StyledTabsList
			role="tablist"
			className={className}
			data-testid={dataTestId}
		>
			{children}
		</StyledTabsList>
	);
};

type TabsTabProps = {
	value: string;
	children: ReactNode;
	disabled?: boolean;
	className?: string;
	'data-testid'?: string;
};

export const TabsTab: FC<TabsTabProps> = ({
	value,
	children,
	disabled = false,
	className,
	'data-testid': dataTestId = 'TabsTab',
}) => {
	const { activeTab, setActiveTab } = useTabsContext();
	const isActive = activeTab === value;

	const handleClick = () => {
		if (!disabled) {
			setActiveTab(value);
		}
	};

	const handleKeyDown = (e: React.KeyboardEvent) => {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			handleClick();
		}
	};

	return (
		<StyledTabsTab
			role="tab"
			tabIndex={disabled ? -1 : 0}
			aria-selected={isActive}
			aria-disabled={disabled}
			onClick={handleClick}
			onKeyDown={handleKeyDown}
			$active={isActive}
			$disabled={disabled}
			className={className}
			data-testid={dataTestId}
		>
			{children}
		</StyledTabsTab>
	);
};

type TabsPanelProps = {
	value: string;
	children: ReactNode;
	className?: string;
	'data-testid'?: string;
};

export const TabsPanel: FC<TabsPanelProps> = ({
	value,
	children,
	className,
	'data-testid': dataTestId = 'TabsPanel',
}) => {
	const { activeTab } = useTabsContext();
	const isActive = activeTab === value;

	if (!isActive) {
		return null;
	}

	return (
		<StyledTabsPanel
			role="tabpanel"
			aria-labelledby={`tab-${value}`}
			className={className}
			data-testid={dataTestId}
		>
			{children}
		</StyledTabsPanel>
	);
};

type TabsContentProps = {
	children: ReactNode;
	className?: string;
	'data-testid'?: string;
};

export const TabsContent: FC<TabsContentProps> = ({
	children,
	className,
	'data-testid': dataTestId = 'TabsContent',
}) => {
	return (
		<StyledTabsContent
			className={className}
			data-testid={dataTestId}
		>
			{children}
		</StyledTabsContent>
	);
};

// Attach sub-components to Tabs
Tabs.List = TabsList;
Tabs.Tab = TabsTab;
Tabs.Panel = TabsPanel;
Tabs.Content = TabsContent;
