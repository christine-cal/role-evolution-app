import React, { useState } from 'react'
import { useTeams } from './hooks/useTeams.js'
import TeamDashboard from './components/TeamDashboard.jsx'
import Step1TeamSetup from './components/Step1TeamSetup.jsx'
import Step2AddRoles from './components/Step2AddRoles.jsx'
import Step3RoleDeepDive from './components/Step3RoleDeepDive.jsx'
import Step4Map from './components/Step4Map.jsx'
import { ProgressBar } from './components/UI.jsx'

// view: 'dashboard' | 'wizard'
// wizardStep: 1 | 2 | 3 | 4
// activeTeamId: string | null
// activeRoleIndex: number

export default function App() {
  const { teams, createTeam, updateTeam, deleteTeam, getTeam, addRole, updateRole, deleteRole } = useTeams()
  const [view, setView] = useState('dashboard')
  const [wizardStep, setWizardStep] = useState(1)
  const [activeTeamId, setActiveTeamId] = useState(null)
  const [activeRoleIndex, setActiveRoleIndex] = useState(0)

  const team = activeTeamId ? getTeam(activeTeamId) : null

  function goToDashboard() { setView('dashboard'); setActiveTeamId(null); setWizardStep(1) }

  function handleNewTeam() { setActiveTeamId(null); setWizardStep(1); setView('wizard') }

  function handleSelectTeam(id) {
    setActiveTeamId(id)
    const t = getTeam(id)
    if (!t) return
    const unmapped = t.roles.findIndex(r => !r.data)
    if (unmapped >= 0 && t.roles.length > 0) {
      setActiveRoleIndex(unmapped); setWizardStep(3)
    } else if (t.roles.length === 0) {
      setWizardStep(2)
    } else {
      setWizardStep(4)
    }
    setView('wizard')
  }

  // Step 1 → create or update team
  function handleStep1Next(data) {
    if (activeTeamId) {
      updateTeam(activeTeamId, data)
      setWizardStep(2)
    } else {
      const id = createTeam(data)
      setActiveTeamId(id)
      setWizardStep(2)
    }
  }

  // Step 2
  function handleAddRole(roleData) { if (activeTeamId) addRole(activeTeamId, roleData) }
  function handleRemoveRole(roleId) { if (activeTeamId) deleteRole(activeTeamId, roleId) }
  function handleEditRole(index) { setActiveRoleIndex(index); setWizardStep(3) }
  function handleStep2Next() {
    if (!team?.roles?.length) return
    setActiveRoleIndex(0); setWizardStep(3)
  }

  // Step 3
  function handleSaveRole(data) {
    if (!team) return
    const role = team.roles[activeRoleIndex]
    updateRole(activeTeamId, role.id, { data })
    const next = activeRoleIndex + 1
    if (next < team.roles.length) { setActiveRoleIndex(next) }
    else { setWizardStep(4) }
  }

  // Step 4
  function handleEditRoles() { setActiveRoleIndex(0); setWizardStep(3) }
  function handleRestart() { if (confirm('Start over? This will delete all roles for this team.')) { updateTeam(activeTeamId, { roles: [] }); setWizardStep(1) } }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
      {/* Top nav */}
      <div style={{ borderBottom: '0.5px solid var(--color-border)', background: 'var(--color-surface)', padding: '0 1.5rem', height: '52px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 10 }}>
        <div onClick={goToDashboard} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-text-primary)' }}>Role Evolution Planner</span>
        </div>
        {view === 'wizard' && team && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>{team.name}</span>
            <button onClick={goToDashboard} style={{ fontSize: '13px', color: 'var(--color-text-tertiary)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-sans)' }}>← All teams</button>
          </div>
        )}
      </div>

      {view === 'dashboard' && (
        <TeamDashboard teams={teams} onSelectTeam={handleSelectTeam} onNewTeam={handleNewTeam} onDeleteTeam={deleteTeam} />
      )}

      {view === 'wizard' && (
        <div style={{ maxWidth: '760px', margin: '0 auto', padding: '2rem 1.5rem' }}>
          <ProgressBar current={wizardStep} total={4} />

          {wizardStep === 1 && (
            <Step1TeamSetup initialData={team} onNext={handleStep1Next} />
          )}
          {wizardStep === 2 && team && (
            <Step2AddRoles
              roles={team.roles || []}
              onAddRole={handleAddRole}
              onRemoveRole={handleRemoveRole}
              onEditRole={handleEditRole}
              onNext={handleStep2Next}
              onBack={() => setWizardStep(1)}
            />
          )}
          {wizardStep === 3 && team && team.roles[activeRoleIndex] && (
            <Step3RoleDeepDive
              role={team.roles[activeRoleIndex]}
              roleIndex={activeRoleIndex}
              totalRoles={team.roles.length}
              team={team}
              onSave={handleSaveRole}
              onBack={() => setWizardStep(2)}
            />
          )}
          {wizardStep === 4 && team && (
            <Step4Map
              team={team}
              onEditRoles={handleEditRoles}
              onRestart={handleRestart}
            />
          )}
        </div>
      )}
    </div>
  )
}
