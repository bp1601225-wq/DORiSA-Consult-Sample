

import Select from 'react-select'
import type { Props as SelectProps, GroupBase } from 'react-select'



// Label
export const labelClass =
  "mb-2 block text-xs font-semibold text-[#14213e]"

// Input
export const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#14213e] outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10"

// Error
export const errorClass =
  "mt-1.5 text-xs font-medium text-red-500"

export type SelectOption = {
  value: string
  label: string
}

type CustomSelectProps = {
  options: SelectOption[]
  value: SelectOption | null
  onChange: (option: SelectOption | null) => void
  placeholder?: string
  isLoading?: boolean
  isDisabled?: boolean
  isClearable?: boolean
  isSearchable?: boolean
}

function CustomSelect({
  options,
  value,
  onChange,
  placeholder = 'Select an option...',
  isLoading = false,
  isDisabled = false,
  isClearable = true,
  isSearchable = true,
}: CustomSelectProps) {
  return (
    <Select<SelectOption, false, GroupBase<SelectOption>>
      options={options}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      isLoading={isLoading}
      isDisabled={isDisabled}
      isClearable={isClearable}
      isSearchable={isSearchable}
      styles={{
        control: (base, state) => ({
          ...base,
          minHeight: '44px',
          borderRadius: '8px',
          borderColor: state.isFocused ? '#a87932' : '#e2e8f0',
          boxShadow: 'none',
          '&:hover': {
            borderColor: '#a87932',
          },
          fontSize: '13px',
        }),
        option: (base, state) => ({
          ...base,
          fontSize: '13px',
          backgroundColor: state.isSelected
            ? '#14213e'
            : state.isFocused
              ? '#fef3c7'
              : 'white',
          color: state.isSelected ? 'white' : '#14213e',
          cursor: 'pointer',
        }),
        menu: (base) => ({
          ...base,
          zIndex: 50,
        }),
      }}
    />
  )
}

export default CustomSelect
