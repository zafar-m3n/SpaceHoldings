import ReactSelect from 'react-select'

/**
 * Brand-styled dropdown built on react-select. `name` renders a hidden input,
 * so the value is sent with the surrounding <form> like a native select.
 */
export default function Select({ name, options, defaultValue, placeholder = 'Choose one', required = false, inputId, isSearchable = false }) {
  const initial = options.find((o) => o.value === defaultValue) ?? null
  return (
    <ReactSelect
      inputId={inputId}
      name={name}
      options={options}
      defaultValue={initial}
      placeholder={placeholder}
      isSearchable={isSearchable}
      required={required}
      unstyled
      classNames={{
        control: ({ isFocused }) =>
          `min-h-12 cursor-pointer border-b bg-transparent text-[16px] transition-colors ${isFocused ? 'border-teal' : 'border-ink/35 hover:border-ink'}`,
        valueContainer: () => 'gap-1 py-2',
        placeholder: () => 'text-slate/80',
        singleValue: () => 'text-ink',
        indicatorsContainer: () => 'text-slate',
        dropdownIndicator: ({ selectProps }) => `p-1 transition-transform duration-200 ${selectProps.menuIsOpen ? 'rotate-180 text-teal' : ''}`,
        indicatorSeparator: () => 'hidden',
        menu: () => 'mt-2 border border-ink/10 bg-white py-1 shadow-[0_24px_60px_-30px_rgba(17,17,17,.45)]',
        menuList: () => 'max-h-72',
        option: ({ isFocused, isSelected }) =>
          `cursor-pointer px-4 py-2.5 text-[15px] ${isSelected ? 'bg-teal text-white' : isFocused ? 'bg-paper text-ink' : 'text-ink'}`,
        noOptionsMessage: () => 'px-4 py-2.5 text-slate',
      }}
    />
  )
}
