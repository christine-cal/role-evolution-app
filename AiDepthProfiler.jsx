import React, { useState } from 'react'
import { StepHeader, Btn, BtnRow, Badge } from './UI.jsx'
import { SKILL_AREAS, DEPTH_COLORS, EVOLUTION_COLORS, HEADCOUNT_COLORS } from '../utils/constants.js'
import { exportToPDF, exportToWord, buildExportText } from '../utils/export.js'

function DepthPills({ profile }) {
  if (!profile) return null
  const pills = SKILL_AREAS.map(area => {
    const p = profile[area.id]
    if (!p?.level || p.level === 'Not needed') return null
    const c = DEPTH_COLORS[p.level]
    return (
      <span key={area.id} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', borderRadius: '20px', padding: '2px 8px', fontSize: '11px', fontWeight: 500, background: c.bg, color: c.text, border: `0.5px solid ${c.border}` }}>
        {area.label}
        {p.priority === 'required' && <span style={{ fontSize: '10px', fontWeight: 600, color: 'var(--color-green-text)' }}>R</span>}
        {p.priority === 'nice-to-have' && <span style={{ fontSize: '10px', color: 'var(--color-amber-text)' }}>N</span>}
      </span>
    )
  }).filter(Boolean)
  if (!pills.length) return null
  return (
    <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '0.5px solid var(--color-border)' }}>
      <div style={{ fontSize: '10px', fontWeight: 500, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '5px' }}>AI depth profile</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>{pills}</div>
    </div>
  )
}

function RoleRow({ role }) {
  const d = role.data
  const ec = d.risk && EVOLUTION_COLORS[d.risk]
  const hcc = d.hc && HEADCOUNT_COLORS[d.hc]
  return (
    <div style={{ background: 'var(--color-surface)', border: '0.5px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1rem 1.25rem', marginBottom: '8px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '16px', alignItems: 'start' }}>
        <div>
          <div style={{ fontSize: '15px', fontWeight: 500 }}>{role.title}</div>
          <div style={{ fontSize: '12px', color: 'var(--color-text-tertiary)' }}>{role.count} FTE</div>
          {d.notes && <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '4px', lineHeight: 1.4, fontStyle: 'italic' }}>{d.notes}</div>}
        </div>
        <div>
          {ec ? <span style={{ display: 'inline-block', borderRadius: '20px', padding: '3px 10px', fontSize: '12px', fontWeight: 500, background: ec.bg, color: ec.text }}>{d.risk}</span> : <span style={{ color: 'var(--color-text-tertiary)', fontSize: '13px' }}>—</span>}
          {d.riskUncertain && <div style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', background: 'var(--color-amber-bg)', color: 'var(--color-amber-text)', borderRadius: '20px', padding: '2px 7px', fontSize: '11px', fontWeight: 500, marginTop: '4px' }}>? uncertain</div>}
        </div>
        <div>
          <div style={{ height: '6px', borderRadius: '3px', background: 'var(--color-border)', overflow: 'hidden', marginBottom: '3px' }}>
            <div style={{ height: '100%', borderRadius: '3px', background: 'var(--color-blue-text)', width: `${d.aiLevel}%` }} />
          </div>
          <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>{d.aiLevel}%</div>
        </div>
        <div>
          {hcc ? <span style={{ display: 'inline-block', borderRadius: '20px', padding: '3px 10px', fontSize: '12px', fontWeight: 500, background: hcc.bg, color: hcc.text }}>{d.hc}</span> : <span style={{ color: 'var(--color-text-tertiary)', fontSize: '13px' }}>—</span>}
          {d.hcUncertain && <div style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', background: 'var(--color-amber-bg)', color: 'var(--color-amber-text)', borderRadius: '20px', padding: '2px 7px', fontSize: '11px', fontWeight: 500, marginTop: '4px' }}>? uncertain</div>}
        </div>
      </div>
      <DepthPills profile={d.depthProfile} />
    </div>
  )
}

export default function Step4Map({ team, onEditRoles, onRestart }) {
  const [exporting, setExporting] = useState(null)
  const [showText, setShowText] = useState(false)
  const mapped = team.roles.filter(r => r.data)
  const totalHC = mapped.reduce((s, r) => s + (parseInt(r.count) || 0), 0)
  const atRisk = mapped.filter(r => ['transformed','automated','eliminated'].includes(r.data.risk)).length
  const uncertain = mapped.filter(r => r.data.riskUncertain || r.data.hcUncertain).length

  async function handlePDF() {
    setExporting('pdf')
    try { await exportToPDF(team) } catch (e) { alert('PDF export failed. Try the text export instead.') }
    setExporting(null)
  }

  async function handleWord() {
    setExporting('word')
    try { await exportToWord(team) } catch (e) { alert('Word export failed. Try the text export instead.') }
    setExporting(null)
  }

  const stats = [
    { val: mapped.length, label: 'roles mapped' },
    { val: totalHC, label: 'total headcount' },
    { val: atRisk, label: 'transforming / automated' },
    { val: uncertain, label: 'uncertain flags' },
  ]

  return (
    <div>
      <StepHeader stepNum={4} total={4} title={`${team.name} — evolution map`} sub={`Planning horizon: ${team.horizon}`} />

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginBottom: '1.5rem' }}>
        {stats.map(s => (
          <div key={s.label} style={{ background: 'var(--color-surface-2)', borderRadius: 'var(--radius-md)', padding: '1rem', textAlign: 'center' }}>
            <div style={{ fontSize: '28px', fontWeight: 500 }}>{s.val}</div>
            <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Column headers */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '16px', padding: '0 1.25rem', marginBottom: '6px' }}>
        {['Role', 'Evolution type', 'AI involvement', 'Headcount'].map(l => (
          <div key={l} style={{ fontSize: '11px', fontWeight: 500, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{l}</div>
        ))}
      </div>

      {mapped.length === 0
        ? <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-tertiary)', fontSize: '14px' }}>No roles mapped yet. Go back and complete at least one role deep dive.</div>
        : mapped.map(r => <RoleRow key={r.id} role={r} />)
      }

      <BtnRow>
        <Btn variant="primary" onClick={handlePDF} disabled={exporting === 'pdf'}>{exporting === 'pdf' ? 'Exporting…' : 'Export PDF'}</Btn>
        <Btn onClick={handleWord} disabled={exporting === 'word'}>{exporting === 'word' ? 'Exporting…' : 'Export Word doc'}</Btn>
        <Btn onClick={() => setShowText(v => !v)}>Export text</Btn>
        <Btn onClick={onEditRoles}>Edit roles</Btn>
        <Btn variant="ghost" onClick={onRestart}>Start over</Btn>
      </BtnRow>

      {showText && (
        <div style={{ background: 'var(--color-surface-2)', border: '0.5px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.25rem', marginTop: '1rem' }}>
          <pre style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--color-text-secondary)', whiteSpace: 'pre-wrap', lineHeight: 1.6, maxHeight: '320px', overflowY: 'auto' }}>{buildExportText(team)}</pre>
          <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
            <Btn onClick={() => { navigator.clipboard.writeText(buildExportText(team)) }}>Copy to clipboard</Btn>
            <Btn variant="ghost" onClick={() => setShowText(false)}>Close</Btn>
          </div>
        </div>
      )}
    </div>
  )
}
