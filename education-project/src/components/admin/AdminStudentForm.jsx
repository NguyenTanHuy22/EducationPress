import { getStudentStatusLabels } from '../../api/api_data.js'

const inputClass =
  'w-full rounded-lg border border-line bg-surface px-4 py-3 text-ink outline-none transition focus:border-primary'

export function AdminStudentForm(props) {
  const values = props.values
  const onChange = props.onChange
  const onSubmit = props.onSubmit
  const submitLabel = props.submitLabel
  const showPassword = props.showPassword ?? true
  const passwordHint = props.passwordHint
  const studentStatusLabels = getStudentStatusLabels()

  function handleFieldChange(field, value) {
    onChange({ ...values, [field]: value })
  }

  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-ink">Họ tên*</span>
        <input
          type="text"
          required
          value={values.fullName}
          onChange={(e) => handleFieldChange('fullName', e.target.value)}
          className={inputClass}
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-ink">Username*</span>
        <input
          type="text"
          required
          value={values.username}
          onChange={(e) => handleFieldChange('username', e.target.value)}
          className={inputClass}
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-ink">Email*</span>
        <input
          type="email"
          required
          value={values.email}
          onChange={(e) => handleFieldChange('email', e.target.value)}
          className={inputClass}
        />
      </label>

      {showPassword ? (
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink">
            Mật khẩu{passwordHint ? '' : '*'}
          </span>
          <input
            type="text"
            required={!passwordHint}
            value={values.password}
            onChange={(e) => handleFieldChange('password', e.target.value)}
            placeholder={passwordHint ?? ''}
            className={inputClass}
          />
          {passwordHint ? (
            <span className="mt-1 block text-xs text-muted">{passwordHint}</span>
          ) : null}
        </label>
      ) : null}

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-ink">Trạng thái*</span>
        <select
          required
          value={values.status}
          onChange={(e) => handleFieldChange('status', e.target.value)}
          className={inputClass}
        >
          {Object.entries(studentStatusLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <button type="submit" className="btn-primary px-8">
        {submitLabel}
      </button>
    </form>
  )
}

export function emptyStudentFormValues() {
  return {
    fullName: '',
    username: '',
    email: '',
    password: '',
    status: 'approved',
  }
}

export function studentToFormValues(student) {
  return {
    fullName: student.fullName ?? '',
    username: student.username ?? '',
    email: student.email ?? '',
    password: '',
    status: student.status ?? 'pending',
  }
}
