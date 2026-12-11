import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function SearchableSelect({
  id,
  label,
  value,
  options,
  onChange,
  placeholder = 'Select option...',
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const wrapperRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const filtered = options.filter((opt) =>
    opt.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="dater-field searchable-select" ref={wrapperRef}>
      <label htmlFor={id}>{label}</label>
      <button
        id={id}
        type="button"
        className="searchable-select__trigger"
        onClick={() => {
          setOpen((prev) => !prev);
          setQuery('');
        }}
        aria-expanded={open}
      >
        <span>{value || placeholder}</span>
        <ChevronDown size={15} aria-hidden="true" />
      </button>

      {open && (
        <div className="searchable-select__menu">
          <input
            type="text"
            className="searchable-select__search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search options..."
            autoFocus
          />
          <div className="searchable-select__list" role="listbox">
            {filtered.length === 0 ? (
              <span style={{ padding: '0.45rem 0.65rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                No matching option
              </span>
            ) : (
              filtered.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  role="option"
                  aria-selected={opt === value}
                  className={`searchable-select__option ${
                    opt === value ? 'searchable-select__option--selected' : ''
                  }`}
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                >
                  {opt}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
