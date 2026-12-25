import { ChevronDown } from 'lucide-react'

interface CategorySelectProps {
  label: string
  all: string
  options: string[]
  value: string
  onChange: (value: string) => void
}

export function CategorySelect({ label, all, options, value, onChange }: CategorySelectProps) {
  return (
    <div className="category-select">
      <span aria-hidden="true">{value || all}</span>
      <select aria-label={label} value={value} onChange={event => onChange(event.target.value)}>
        <option value="">{all}</option>
        {options.map(option => <option key={option}>{option}</option>)}
      </select>
      <ChevronDown aria-hidden="true" />
    </div>
  )
}
