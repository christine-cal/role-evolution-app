import React, { useState } from 'react'
import { Card, Field, Input, Textarea, Chip, StepHeader, BtnRow, Btn } from './UI.jsx'
import { HORIZONS } from '../utils/constants.js'

export default function Step1TeamSetup({ initialData, onNext }) {
  const [name, setName] = useState(initialData?.name || '')
  const [leader, setLeader] = useState(initialData?.leader || '')
  const [horizon, setHorizon] = useState(initialData?.horizon || '1 year')
  const [aiContext, setAiContext] = useState(initialData?.aiContext || '')

  function handleNext() {
    if (!name.trim()) { alert('Please enter a team name.'); return }
    onNext({ name: name.trim(), leader: leader.trim(), horizon, aiContext: aiContext.trim() })
  }

  return (
    <div>
      <StepHeader stepNum={1} total={4} title="Set up your team" sub="Tell us about your team and how far out you're planning." />
      <Card>
        <Field label="Team name">
          <Input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Customer Experience Operations" />
        </Field>
        <Field label="Your name / role" hint="(optional)">
          <Input value={leader} onChange={e => setLeader(e.target.value)} placeholder="e.g. Maria Chen, VP Customer Experience" />
        </Field>
        <Field label="Planning horizon">
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {HORIZONS.map(h => <Chip key={h} selected={horizon === h} onClick={() => setHorizon(h)}>{h}</Chip>)}
          </div>
        </Field>
        <Field label="AI context for your team" hint="(optional — helps AI suggestions later)">
          <Textarea value={aiContext} onChange={e => setAiContext(e.target.value)} placeholder="e.g. Rolling out AI-powered CRM in Q2. Agentic ticket routing in pilot. Teams using Copilot for drafting." rows={3} />
        </Field>
      </Card>
      <BtnRow>
        <Btn variant="primary" onClick={handleNext}>Continue</Btn>
      </BtnRow>
    </div>
  )
}
