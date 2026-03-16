import React from 'react'

// ── Button ──────────────────────────────────────────────────────────────────
export function Btn({ children, variant = 'secondary', onClick, disabled, style, type = 'button' }) {
  const base = {
    fontFamily: 'var(--font-sans)', cursor: disabled ? 'not-allowed' : 'pointer',
    borderRadius: 'var(--radius-md)', fontSize: '14px', fontWeight: 500,
    padding: '9px 18px', border: 'none', transition: 'opacity 0.15s',
    opacity: disabled ? 0.5 : 1, lineHeight: 1.4,
  }
  const variants = {
    primary: { background: 'var(--color-text-primary)', color: '#fff' },
    secondary: { background: 'transparent', border: '0.5px solid var(--color-border-strong)', color: 'var(--color-text-primary)' },
    ghost: { background: 'transparent', color: 'var(--color-text-secondary)', padding: '9px 8px', fontSize: '13px', fontWeight: 400 },
    danger: { background: 'var(--color-red-bg)', border: '0.5px solid var(--color-red-border)', color: 'var(--color-red-text)' },
  }
  return <button type={type} onClick={onClick} disabled={disabled} style={{ ...base, ...variants[variant], ...style }}>{children}</button>
}

// ── Card ────────────────────────────────────────────────────────────────────
export function Card({ children, style }) {
  return <div style={{ background: 'var(--color-surface)', border: '0.5px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.25rem', marginBottom: '1rem', ...style }}>{children}</div>
}

// ── Field ───────────────────────────────────────────────────────────────────
export function Field({ label, hint, children }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      {label && <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--color-text-secondary)', marginBottom: '5px' }}>{label}{hint && <span style={{ fontWeight: 400, color: 'var(--color-text-tertiary)', marginLeft: 6 }}>{hint}</span>}</div>}
      {children}
    </div>
  )
}

// ── Input ───────────────────────────────────────────────────────────────────
export function Input({ value, onChange, placeholder, onKeyDown, style }) {
  return <input value={value} onChange={onChange} onKeyDown={onKeyDown} placeholder={placeholder}
    style={{ width: '100%', padding: '9px 12px', border: '0.5px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: '14px', background: 'var(--color-surface)', color: 'var(--color-text-primary)', outline: 'none', ...style }} />
}

// ── Textarea ────────────────────────────────────────────────────────────────
export function Textarea({ value, onChange, placeholder, rows = 3 }) {
  return <textarea value={value} onChange={onChange} placeholder={placeholder} rows={rows}
    style={{ width: '100%', padding: '9px 12px', border: '0.5px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: '14px', background: 'var(--color-surface)', color: 'var(--color-text-primary)', resize: 'vertical', outline: 'none', fontFamily: 'var(--font-sans)', lineHeight: 1.5 }} />
}

// ── SectionDivider ──────────────────────────────────────────────────────────
export function SectionDivider({ children }) {
  return <div style={{ fontSize: '12px', fontWeight: 500, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.07em', borderBottom: '0.5px solid var(--color-border)', paddingBottom: '7px', marginBottom: '12px', marginTop: '4px' }}>{children}</div>
}

// ── Badge ───────────────────────────────────────────────────────────────────
export function Badge({ children, bg, color, style }) {
  return <span style={{ display: 'inline-block', borderRadius: '20px', padding: '3px 10px', fontSize: '12px', fontWeight: 500, background: bg, color, ...style }}>{children}</span>
}

// ── TagInput ────────────────────────────────────────────────────────────────
export function TagInput({ tags, onAdd, onRemove, placeholder }) {
  const [val, setVal] = React.useState('')
  const add = () => { if (val.trim()) { onAdd(val.trim()); setVal('') } }
  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', marginBottom: tags.length ? '10px' : 0 }}>
        {tags.map((t, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: 'var(--color-surface-2)', border: '0.5px solid var(--color-border)', borderRadius: '20px', padding: '4px 10px', fontSize: '13px', color: 'var(--color-text-secondary)' }}>
            {t}
            <span onClick={() => onRemove(i)} style={{ cursor: 'pointer', color: 'var(--color-text-tertiary)', fontSize: '15px', lineHeight: 1 }}>×</span>
          </span>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '8px' }}>
        <Input value={val} onChange={e => setVal(e.target.value)} placeholder={placeholder} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), add())} />
        <Btn onClick={add} style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>Add</Btn>
      </div>
    </div>
  )
}

// ── Chip ────────────────────────────────────────────────────────────────────
export function Chip({ children, selected, onClick }) {
  return (
    <span onClick={onClick} style={{ display: 'inline-block', border: selected ? 'none' : '0.5px solid var(--color-border-strong)', borderRadius: '20px', padding: '6px 16px', fontSize: '13px', cursor: 'pointer', color: selected ? '#fff' : 'var(--color-text-secondary)', background: selected ? 'var(--color-text-primary)' : 'transparent', fontWeight: selected ? 500 : 400 }}>{children}</span>
  )
}

// ── UncertainToggle ─────────────────────────────────────────────────────────
export function UncertainToggle({ checked, onChange }) {
  return (
    <div onClick={onChange} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '9px 14px', background: checked ? 'var(--color-amber-bg)' : 'var(--color-surface-2)', border: `0.5px solid ${checked ? 'var(--color-amber-border)' : 'var(--color-border)'}`, borderRadius: 'var(--radius-md)', cursor: 'pointer', marginBottom: '1rem', userSelect: 'none' }}>
      <div style={{ width: 17, height: 17, border: `0.5px solid ${checked ? 'var(--color-amber-text)' : 'var(--color-border-strong)'}`, borderRadius: '4px', background: checked ? 'var(--color-amber-text)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', color: '#fff', flexShrink: 0 }}>{checked ? '✓' : ''}</div>
      <span style={{ fontSize: '13px', color: checked ? 'var(--color-amber-text)' : 'var(--color-text-secondary)', fontWeight: checked ? 500 : 400 }}>I'm not sure yet — flag as uncertain</span>
    </div>
  )
}

// ── AiBadge ─────────────────────────────────────────────────────────────────
export function AiBadge() {
  return <span style={{ display: 'inline-flex', alignItems: 'center', background: 'var(--color-blue-bg)', color: 'var(--color-blue-text)', borderRadius: '20px', padding: '3px 10px', fontSize: '12px', fontWeight: 500 }}>AI assist</span>
}

// ── ProgressBar ─────────────────────────────────────────────────────────────
export function ProgressBar({ current, total }) {
  return (
    <div style={{ display: 'flex', gap: '4px', marginBottom: '2rem' }}>
      {Array.from({ length: total }, (_, i) => (
        <div key={i} style={{ height: '3px', flex: 1, borderRadius: '2px', background: i + 1 < current ? 'var(--color-text-primary)' : i + 1 === current ? 'var(--color-text-secondary)' : 'var(--color-border)' }} />
      ))}
    </div>
  )
}

// ── StepHeader ──────────────────────────────────────────────────────────────
export function StepHeader({ stepNum, total, title, sub }) {
  return (
    <div style={{ marginBottom: '1.5rem' }}>
      <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '3px' }}>Step {stepNum} of {total}</div>
      <h1 style={{ fontSize: '22px', fontWeight: 500, color: 'var(--color-text-primary)', marginBottom: '5px' }}>{title}</h1>
      {sub && <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{sub}</p>}
    </div>
  )
}

// ── BtnRow ──────────────────────────────────────────────────────────────────
export function BtnRow({ children }) {
  return <div style={{ display: 'flex', gap: '10px', marginTop: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>{children}</div>
}
