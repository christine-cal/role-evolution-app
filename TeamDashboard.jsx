import React, { useState, useEffect } from 'react'
import { Card, Field, TagInput, Textarea, StepHeader, BtnRow, Btn, SectionDivider, AiBadge, UncertainToggle } from './UI.jsx'
import AiDepthProfiler from './AiDepthProfiler.jsx'
import { EVOLUTION_TYPES, HEADCOUNT_OPTIONS, SKILL_AREAS } from '../utils/constants.js'
import { suggestFutureTasksAndSkills } from '../utils/api.js'

function defaultDepthProfile() {
  const p = {}
  SKILL_AREAS.forEach(a => { p[a.id] = { level: null, priority: null } })
  return p
}

export default function Step3RoleDeepDive({ role, roleIndex, totalRoles, team, onSave, onBack }) {
  const d = role.data || {}
  const [todayTasks, setTodayTasks] = useState(d.todayTasks || [])
  const [todaySkills, setTodaySkills] = useState(d.todaySkills || [])
  const [futureTasks, setFutureTasks] = useState(d.futureTasks || [])
  const [futureSkills, setFutureSkills] = useState(d.futureSkills || [])
  const [aiLevel, setAiLevel] = useState(d.aiLevel ?? 40)
  const [risk, setRisk] = useState(d.risk || null)
  const [riskUncertain, setRiskUncertain] = useState(d.riskUncertain || false)
  const [hc, setHc] = useState(d.hc || null)
  const [hcUncertain, setHcUncertain] = useState(d.hcUncertain || false)
  const [notes, setNotes] = useState(d.notes || '')
  const [depthProfile, setDepthProfile] = useState(d.depthProfile || defaultDepthProfile())
  const [suggestLoading, setSuggestLoading] = useState(false)
  const [suggestError, setSuggestError] = useState(null)
  const [suggestions, setSuggestions] = useState(null)

  const aiLevelLabel = aiLevel < 20 ? 'Minimal' : aiLevel < 40 ? 'Light' : aiLevel < 60 ? 'Moderate' : aiLevel < 80 ? 'High' : 'Heavy'

  async function handleSuggest() {
    if (!todayTasks.length && !todaySkills.length) { alert('Add some tasks or skills first.'); return }
    setSuggestLoading(true); setSuggestError(null); setSuggestions(null)
    try {
      const result = await suggestFutureTasksAndSkills({ roleTitle: role.title, horizon: team.horizon, aiContext: team.aiContext, todayTasks, todaySkills })
      setSuggestions(result)
    } catch { setSuggestError('Could not generate suggestions. Add future tasks and skills manually.') }
    setSuggestLoading(false)
  }

  function acceptSuggestion(type, val) {
    if (type === 'task' && !futureTasks.includes(val)) setFutureTasks(p => [...p, val])
    if (type === 'skill' && !futureSkills.includes(val)) setFutureSkills(p => [...p, val])
  }

  function updateDepthProfile(areaId, val) {
    setDepthProfile(p => ({ ...p, [areaId]: val }))
  }

  function handleSave() {
    onSave({ todayTasks, todaySkills, futureTasks, futureSkills, aiLevel, risk, riskUncertain, hc, hcUncertain, notes, depthProfile })
  }

  const isLast = roleIndex >= totalRoles - 1

  return (
    <div>
      <StepHeader stepNum={3} total={4} title={role.title} sub={`Role ${roleIndex + 1} of ${totalRoles} · ${role.count} FTE`} />

      {/* Today */}
      <Card>
        <SectionDivider>Today — tasks</SectionDivider>
        <Field label="What are the main tasks this role performs today?">
          <TagInput tags={todayTasks} onAdd={v => setTodayTasks(p => [...p, v])} onRemove={i => setTodayTasks(p => p.filter((_, idx) => idx !== i))} placeholder="Type a task and press Enter…" />
        </Field>
        <SectionDivider>Today — skills</SectionDivider>
        <Field label="What skills does this role rely on most today?">
          <TagInput tags={todaySkills} onAdd={v => setTodaySkills(p => [...p, v])} onRemove={i => setTodaySkills(p => p.filter((_, idx) => idx !== i))} placeholder="Type a skill and press Enter…" />
        </Field>
      </Card>

      {/* AI suggestions → Future */}
      <Card>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
          <AiBadge />
          <Btn onClick={handleSuggest} disabled={suggestLoading} style={{ padding: '6px 14px', fontSize: '13px' }}>
            {suggestLoading ? 'Thinking…' : 'Generate AI suggestions ↗'}
          </Btn>
          {suggestError && <span style={{ fontSize: '12px', color: 'var(--color-red-text)' }}>{suggestError}</span>}
        </div>

        {suggestions && (
          <div style={{ marginBottom: '1rem' }}>
            {suggestions.futureTasks?.length > 0 && (
              <div style={{ border: '0.5px solid var(--color-blue-border)', borderRadius: 'var(--radius-md)', background: 'var(--color-blue-bg)', padding: '12px', marginBottom: '8px' }}>
                <div style={{ fontSize: '12px', fontWeight: 500, color: 'var(--color-blue-text)', marginBottom: '8px' }}>Suggested future tasks — click to add</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {suggestions.futureTasks.map((t, i) => (
                    <button key={i} onClick={() => acceptSuggestion('task', t)} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: '#fff', border: '0.5px solid var(--color-blue-border)', borderRadius: '20px', padding: '4px 12px', fontSize: '13px', color: 'var(--color-blue-text)', cursor: 'pointer', fontFamily: 'var(--font-sans)' }}>
                      <span style={{ fontSize: '14px' }}>+</span>{t}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {suggestions.futureSkills?.length > 0 && (
              <div style={{ border: '0.5px solid var(--color-blue-border)', borderRadius: 'var(--radius-md)', background: 'var(--color-blue-bg)', padding: '12px' }}>
                <div style={{ fontSize: '12px', fontWeight: 500, color: 'var(--color-blue-text)', marginBottom: '8px' }}>Suggested future skills — click to add</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {suggestions.futureSkills.map((s, i) => (
                    <button key={i} onClick={() => acceptSuggestion('skill', s)} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: '#fff', border: '0.5px solid var(--color-blue-border)', borderRadius: '20px', padding: '4px 12px', fontSize: '13px', color: 'var(--color-blue-text)', cursor: 'pointer', fontFamily: 'var(--font-sans)' }}>
                      <span style={{ fontSize: '14px' }}>+</span>{s}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <SectionDivider>Future — tasks</SectionDivider>
        <Field label="What tasks will this role perform in the future?">
          <TagInput tags={futureTasks} onAdd={v => setFutureTasks(p => [...p, v])} onRemove={i => setFutureTasks(p => p.filter((_, idx) => idx !== i))} placeholder="Add or edit future tasks…" />
        </Field>
        <SectionDivider>Future — skills</SectionDivider>
        <Field label="What skills will this role need in the future?">
          <TagInput tags={futureSkills} onAdd={v => setFutureSkills(p => [...p, v])} onRemove={i => setFutureSkills(p => p.filter((_, idx) => idx !== i))} placeholder="Add or edit future skills…" />
        </Field>
      </Card>

      {/* Evolution */}
      <Card>
        <SectionDivider>AI involvement level</SectionDivider>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '5px' }}>
          <span style={{ fontSize: '12px', color: 'var(--color-text-tertiary)' }}>Low</span>
          <input type="range" min={0} max={100} step={1} value={aiLevel} onChange={e => setAiLevel(Number(e.target.value))} style={{ flex: 1 }} />
          <span style={{ fontSize: '12px', color: 'var(--color-text-tertiary)' }}>High</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
          <span>{aiLevelLabel} AI involvement</span>
          <span style={{ fontWeight: 500 }}>{aiLevel}%</span>
        </div>

        <SectionDivider>Role evolution type</SectionDivider>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '8px' }}>
          {EVOLUTION_TYPES.map(et => (
            <div key={et.id} onClick={() => setRisk(r => r === et.id ? null : et.id)} style={{ border: `0.5px solid ${risk === et.id ? 'var(--color-blue-border)' : 'var(--color-border)'}`, borderRadius: 'var(--radius-md)', padding: '12px', cursor: 'pointer', textAlign: 'center', background: risk === et.id ? 'var(--color-blue-bg)' : 'transparent' }}>
              <div style={{ fontSize: '18px', marginBottom: '3px' }}>{et.icon}</div>
              <div style={{ fontSize: '13px', fontWeight: 500, color: risk === et.id ? 'var(--color-blue-text)' : 'var(--color-text-primary)' }}>{et.label}</div>
              <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', marginTop: '2px' }}>{et.desc}</div>
            </div>
          ))}
        </div>
        <UncertainToggle checked={riskUncertain} onChange={() => setRiskUncertain(v => !v)} />

        <SectionDivider>Headcount impact</SectionDivider>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginBottom: '8px' }}>
          {HEADCOUNT_OPTIONS.map(o => (
            <div key={o.id} onClick={() => setHc(h => h === o.id ? null : o.id)} style={{ border: `0.5px solid ${hc === o.id ? 'var(--color-blue-border)' : 'var(--color-border)'}`, borderRadius: 'var(--radius-md)', padding: '10px 8px', cursor: 'pointer', textAlign: 'center', background: hc === o.id ? 'var(--color-blue-bg)' : 'transparent' }}>
              <div style={{ fontSize: '13px', fontWeight: 500, color: hc === o.id ? 'var(--color-blue-text)' : 'var(--color-text-primary)' }}>{o.label}</div>
            </div>
          ))}
        </div>
        <UncertainToggle checked={hcUncertain} onChange={() => setHcUncertain(v => !v)} />
      </Card>

      {/* AI Depth Profile */}
      <AiDepthProfiler role={{ ...role, data: { ...role.data, futureTasks } }} team={team} profile={depthProfile} onChange={updateDepthProfile} />

      {/* Notes */}
      <Card>
        <SectionDivider>Notes & rationale</SectionDivider>
        <Field label="What's driving your thinking? Any caveats or open questions?">
          <Textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="e.g. This role's evolution depends on whether we move forward with the agentic routing pilot…" rows={3} />
        </Field>
      </Card>

      <BtnRow>
        <Btn variant="primary" onClick={handleSave}>{isLast ? 'Save & view map' : 'Save & next role'}</Btn>
        <Btn variant="ghost" onClick={onBack}>← Back to roles</Btn>
      </BtnRow>
    </div>
  )
}
