import React, { FC, useCallback, useState, useMemo } from 'react';
import { StyledValuePicker, StyledValuePickerLabel, StyledMultiValue, StyledMultiValueLabel, StyledMultiValueRemove, StyledClearButton, StyledSelectAllButton } from './ValuePicker.style';
import Select, { SingleValue, MultiValue, ActionMeta, components, OptionProps, MultiValueProps } from 'react-select';
import { useTheme } from 'styled-components';
import { ThemeColor } from '../../types';

type ValuePickerOption = {
	value: number | string;
	label: string;
	description?: string;
	disabled?: boolean;
	group?: string;
};

type ValuePickerProps = {
	label: string;
	options: ValuePickerOption[];
	onChange: (value: number | string | (number | string)[]) => void;
	defaultValue?: number | string | (number | string)[];
	multiSelect?: boolean;
	searchable?: boolean;
	clearable?: boolean;
	disabled?: boolean;
	loading?: boolean;
	placeholder?: string;
	noOptionsMessage?: string;
	className?: string;
	'data-testid'?: string;
};

type GroupedOption = {
	label: string;
	options: ValuePickerOption[];
};

// Custom Option component for better styling
const CustomOption: FC<OptionProps<ValuePickerOption, boolean, GroupedOption>> = (props) => {
	const { children, isSelected, isFocused, isDisabled, innerRef, innerProps } = props;
	
	return (
		<div
			ref={innerRef}
			{...innerProps}
			style={{
				padding: '8px 12px',
				cursor: isDisabled ? 'not-allowed' : 'pointer',
				backgroundColor: isFocused ? 'rgba(0, 0, 0, 0.1)' : 'transparent',
				opacity: isDisabled ? 0.5 : 1,
				borderBottom: '1px solid #f0f0f0',
			}}
		>
			<div style={{ fontWeight: isSelected ? 'bold' : 'normal' }}>
				{children}
			</div>
		</div>
	);
};

// Custom MultiValue component
const CustomMultiValue: FC<MultiValueProps<ValuePickerOption, boolean, GroupedOption>> = (props) => {
	const { children, removeProps } = props;
	
	return (
		<StyledMultiValue>
			<StyledMultiValueLabel>{children}</StyledMultiValueLabel>
			<StyledMultiValueRemove {...removeProps}>×</StyledMultiValueRemove>
		</StyledMultiValue>
	);
};

export const ValuePicker: FC<ValuePickerProps> = ({
	label,
	options,
	onChange,
	defaultValue,
	multiSelect = false,
	searchable = true,
	clearable = true,
	disabled = false,
	loading = false,
	placeholder = 'Select an option...',
	noOptionsMessage = 'No options available',
	className,
	'data-testid': dataTestId = 'ValuePicker',
}) => {
	const redbackTheme = useTheme();
	
	// Group options if they have group property
	const groupedOptions = useMemo(() => {
		const groups = options.reduce((acc, option) => {
			const group = option.group || 'Default';
			if (!acc[group]) {
				acc[group] = [];
			}
			acc[group].push(option);
			return acc;
		}, {} as Record<string, ValuePickerOption[]>);
		
		return Object.entries(groups).map(([groupLabel, groupOptions]) => ({
			label: groupLabel,
			options: groupOptions,
		}));
	}, [options]);
	
	// Find initial selected options
	const getInitialValue = useCallback(() => {
		if (multiSelect) {
			const values = Array.isArray(defaultValue) ? defaultValue : (defaultValue ? [defaultValue] : []);
			return options.filter(option => values.includes(option.value));
		} else {
			const value = Array.isArray(defaultValue) ? defaultValue[0] : defaultValue;
			return options.find(option => option.value === value) || null;
		}
	}, [defaultValue, options, multiSelect]);
	
	const [selectedOptions, setSelectedOptions] = useState(getInitialValue);
	
	const handleChange = useCallback(
		(selected: SingleValue<ValuePickerOption> | MultiValue<ValuePickerOption>, actionMeta: ActionMeta<ValuePickerOption>) => {
			if (multiSelect) {
				const multiSelected = selected as MultiValue<ValuePickerOption>;
				setSelectedOptions(multiSelected);
				onChange(multiSelected.map(option => option.value));
			} else {
				const singleSelected = selected as SingleValue<ValuePickerOption>;
				setSelectedOptions(singleSelected);
				onChange(singleSelected?.value || '');
			}
		},
		[onChange, multiSelect]
	);
	
	const handleClearAll = useCallback(() => {
		if (multiSelect) {
			setSelectedOptions([]);
			onChange([]);
		} else {
			setSelectedOptions(null);
			onChange('');
		}
	}, [onChange, multiSelect]);
	
	const handleSelectAll = useCallback(() => {
		if (multiSelect) {
			const allOptions = options.filter(option => !option.disabled);
			setSelectedOptions(allOptions);
			onChange(allOptions.map(option => option.value));
		}
	}, [onChange, multiSelect, options]);
	
	const customComponents = {
		Option: CustomOption,
		MultiValue: CustomMultiValue,
		IndicatorSeparator: () => null,
		DropdownIndicator: () => null,
	};
	
	const selectProps = {
		value: selectedOptions,
		onChange: handleChange,
		options: groupedOptions.length > 1 ? groupedOptions : options,
		isMulti: multiSelect,
		isSearchable: searchable,
		isClearable: clearable,
		isDisabled: disabled,
		isLoading: loading,
		placeholder,
		noOptionsMessage: () => noOptionsMessage,
		components: customComponents,
		closeMenuOnSelect: !multiSelect,
		hideSelectedOptions: false,
		theme: (theme: any) => ({
			...theme,
			colors: {
				...theme.colors,
				primary25: redbackTheme?.colors?.subtle || '#f3f4f6',
				primary: redbackTheme?.colors?.primary || '#3b82f6',
				primary50: redbackTheme?.colors?.subtle || '#f3f4f6',
				neutral0: redbackTheme?.colors?.background?.primary || '#ffffff',
				neutral20: redbackTheme?.colors?.border?.light || '#e5e7eb',
				neutral30: redbackTheme?.colors?.border?.medium || '#d1d5db',
				neutral50: redbackTheme?.colors?.text?.secondary || '#6b7280',
				neutral80: redbackTheme?.colors?.text?.primary || '#1f2937',
			},
		}),
	};
	
	return (
		<StyledValuePicker className={className} data-testid={dataTestId}>
			<StyledValuePickerLabel>
				<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
					<span>{label}</span>
					{multiSelect && (
						<div style={{ display: 'flex', gap: '8px' }}>
							<StyledSelectAllButton
								type="button"
								onClick={handleSelectAll}
								disabled={disabled}
								data-testid={`${dataTestId}-select-all`}
							>
								Select All
							</StyledSelectAllButton>
							<StyledClearButton
								type="button"
								onClick={handleClearAll}
								disabled={disabled || (Array.isArray(selectedOptions) ? selectedOptions.length === 0 : !selectedOptions)}
								data-testid={`${dataTestId}-clear`}
							>
								Clear All
							</StyledClearButton>
						</div>
					)}
				</div>
				<Select {...selectProps} />
			</StyledValuePickerLabel>
		</StyledValuePicker>
	);
};

export default ValuePicker;