import { useState } from 'react'

function EyeIcon(props) {
  const open = props.open

  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      {open ? (
        <>
          <path
            d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="2" />
        </>
      ) : (
        <>
          <path
            d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M4 4l16 16" stroke="currentColor" strokeWidth="2" />
        </>
      )}
    </svg>
  )
}

export function PasswordField(props) {
  const id = props.id
  const label = props.label
  const placeholder = props.placeholder
  const required = props.required ?? true
  const name = props.name
  const value = props.value
  const onChange = props.onChange
  const [visible, setVisible] = useState(false)

  return (
    <label className="block" htmlFor={id}>
      <span className="mb-2 block text-sm font-medium text-ink">{label}</span>
      <span className="relative block">
        <input
          id={id}
          name={name}
          type={visible ? 'text' : 'password'}
          required={required}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full rounded-lg border border-line bg-surface py-3 pl-4 pr-12 text-ink outline-none transition placeholder:text-muted focus:border-primary"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted transition hover:text-ink"
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          <EyeIcon open={visible} />
        </button>
      </span>
    </label>
  )
}
