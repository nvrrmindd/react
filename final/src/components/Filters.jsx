import { useEffect, useState } from 'react'
import useDebounce from '../hooks/useDebounce'
import { CATEGORIES, DEMANDS, FORMATS, LEVELS, RISKS, SORTS } from '../constants'

export default function Filters({ filters, onChange, onReset }) {
  const [text, setText] = useState(filters.search)
  const debouncedText = useDebounce(text, 400)

  // URL changed from outside (Back button, Reset) -> update the input
  useEffect(() => {
    setText(filters.search)
  }, [filters.search])

  // send search to the URL only after the user stopped typing,
  // and only if it really changed (no duplicate requests)
  useEffect(() => {
    if (debouncedText.trim() !== filters.search) onChange({ search: debouncedText.trim() })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedText])

  const select = (name, label, options) => (
    <label className="filter">
      <span className="small muted">{label}</span>
      <select className="input" value={filters[name]} onChange={(e) => onChange({ [name]: e.target.value })}>
        {options.map(([value, text]) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </select>
    </label>
  )

  return (
    <div className="filters" role="search">
      <label className="filter search">
        <span className="small muted">Search</span>
        <input
          className="input"
          type="search"
          placeholder="Profession, field or skill…"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </label>
      {select('category', 'Field', [['', 'All fields'], ...CATEGORIES.map((c) => [c, c])])}
      {select('level', 'Level', [['', 'All levels'], ...LEVELS.map((l) => [l, l])])}
      {select('aiRisk', 'AI risk', [['', 'Any risk'], ...RISKS.map((r) => [r, r])])}
      {select('demand', 'Demand', [['', 'Any demand'], ...DEMANDS.map((d) => [d, d])])}
      {select('format', 'Format', [['', 'Any format'], ...FORMATS.map((f) => [f, f])])}
      {select('minSalary', 'Min salary', [
        ['', 'Any salary'],
        ['1000', '$1 000+'],
        ['2000', '$2 000+'],
        ['3000', '$3 000+'],
      ])}
      {select('sort', 'Sort by', SORTS)}
      <button className="btn ghost" onClick={onReset}>
        Reset
      </button>
    </div>
  )
}
