import React from 'react'
import { Btn } from './UI.jsx'

export default function TeamDashboard({ teams, onSelectTeam, onNewTeam, onDeleteTeam }) {
  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', padding: '3rem 1.5rem' }}>
      {/* Header */}
      <div style={{ marginBottom: '2.5rem' }}>
        <div style={{ fontSize: '11px', fontWeight: 500, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>Workforce planning</div>
        <h1 style={{ fontSize: '28px', fontWeight: 500, color: 'var(--color-text-primary)', marginBottom: '8px' }}>Role Evolution Planner</h1>
        <p style={{ fontSize: '15px', color: 'var(--color-text-secondary)', lineHeight: 1.6, maxWidth: '480px' }}>
          Help leaders think through how their team's roles will evolve as AI capabilities are introduced — and what development each person will need to get there.
        </p>
      </div>

      {teams.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem 2rem', background: 'var(--color-surface)', border: '0.5px solid var(--color-border)', borderRadius: 'var(--radius-lg)', marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '32px', marginBottom: '12px' }}>↗</div>
          <div style={{ fontSize: '16px', fontWeight: 500, marginBottom: '6px' }}>No teams yet</div>
          <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>Start by mapping your first team.</p>
          <Btn variant="primary" onClick={onNewTeam}>Map a team</Btn>
        </div>
      ) : (
        <>
          <div style={{ marginBottom: '1rem' }}>
            {teams.map(team => {
              const mapped = team.roles.filter(r => r.data).length
              const total = team.roles.length
              const pct = total ? Math.round((mapped / total) * 100) : 0
              return (
                <div key={team.id} style={{ background: 'var(--color-surface)', border: '0.5px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.25rem', marginBottom: '10px', cursor: 'pointer' }} onClick={() => onSelectTeam(team.id)}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '16px', fontWeight: 500, marginBottom: '3px' }}>{team.name}</div>
                      <div style={{ fontSize: '13px', color: 'var(--color-text-tertiary)' }}>
                        {team.leader && `${team.leader}  ·  `}{team.horizon}  ·  Updated {new Date(team.updatedAt).toLocaleDateString()}
                      </div>
                      {total > 0 && (
                        <div style={{ marginTop: '10px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>
                            <span>{mapped} of {total} roles mapped</span>
                            <span>{pct}%</span>
                          </div>
                          <div style={{ height: '3px', borderRadius: '2px', background: 'var(--color-border)', overflow: 'hidden' }}>
                            <div style={{ height: '100%', borderRadius: '2px', background: 'var(--color-text-primary)', width: `${pct}%`, transition: 'width 0.3s' }} />
                          </div>
                        </div>
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: '6px', marginLeft: '16px' }}>
                      <Btn onClick={e => { e.stopPropagation(); onSelectTeam(team.id) }} style={{ padding: '6px 14px', fontSize: '13px' }}>{mapped === total && total > 0 ? 'View map' : 'Continue'}</Btn>
                      <Btn variant="danger" onClick={e => { e.stopPropagation(); if (confirm(`Delete "${team.name}"?`)) onDeleteTeam(team.id) }} style={{ padding: '6px 10px', fontSize: '13px' }}>Delete</Btn>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          <Btn variant="primary" onClick={onNewTeam}>+ Map another team</Btn>
        </>
      )}
    </div>
  )
}
