import React, { useState } from 'react'
import { Card, Field, Input, StepHeader, BtnRow, Btn, SectionDivider } from './UI.jsx'

export default function Step2AddRoles({ roles, onAddRole, onRemoveRole, onEditRole, onNext, onBack }) {
  const [title, setTitle] = useState('')
  const [count, setCount] = useState('')

  function handleAdd() {
    if (!title.trim()) { alert('Please enter a role title.'); return }
    onAddRole({ title: title.trim(), count: count.trim() || '1' })
    setTitle(''); setCount('')
  }

  return (
    <div>
      <StepHeader stepNum={2} total={4} title="Add roles to your team" sub="Add the roles that exist on your team today. You'll map each one in the next step." />
      <Card>
        {roles.length > 0 && (
          <div style={{ marginBottom: '1rem' }}>
            {roles.map((r, i) => (
              <div key={r.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', background: 'var(--color-surface-2)', border: '0.5px solid var(--color-border)', borderRadius: 'var(--radius-md)', marginBottom: '8px' }}>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 500 }}>{r.title}</div>
                  <div style={{ fontSize: '12px', color: 'var(--color-text-tertiary)' }}>{r.count} FTE{r.data ? ' · mapped' : ''}</div>
                </div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <Btn onClick={() => onEditRole(i)} style={{ padding: '5px 10px', fontSize: '12px', background: r.data ? 'var(--color-blue-text)' : 'transparent', color: r.data ? '#fff' : 'var(--color-text-secondary)', border: `0.5px solid ${r.data ? 'var(--color-blue-text)' : 'var(--color-border)'}`, borderRadius: 'var(--radius-sm)' }}>{r.data ? 'Edit' : 'Map'}</Btn>
                  <Btn onClick={() => onRemoveRole(r.id)} style={{ padding: '5px 10px', fontSize: '12px', color: 'var(--color-text-secondary)', border: '0.5px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}>Remove</Btn>
                </div>
              </div>
            ))}
          </div>
        )}
        <SectionDivider>Add a role</SectionDivider>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '12px' }}>
          <Field label="Role title">
            <Input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Global Process Owner" onKeyDown={e => e.key === 'Enter' && handleAdd()} />
          </Field>
          <Field label="Headcount">
            <Input value={count} onChange={e => setCount(e.target.value)} placeholder="e.g. 4" onKeyDown={e => e.key === 'Enter' && handleAdd()} />
          </Field>
        </div>
        <Btn onClick={handleAdd} style={{ marginTop: '-4px' }}>+ Add role</Btn>
      </Card>
      <BtnRow>
        <Btn variant="primary" onClick={onNext} disabled={roles.length === 0}>Continue to role deep dives</Btn>
        <Btn variant="ghost" onClick={onBack}>← Back</Btn>
      </BtnRow>
    </div>
  )
}
