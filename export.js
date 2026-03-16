import { useState, useEffect } from 'react'

const STORAGE_KEY = 'role-evolution-teams'

export function useTeams() {
  const [teams, setTeams] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch { return [] }
  })

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(teams)) } catch {}
  }, [teams])

  function createTeam(teamData) {
    const team = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), ...teamData, roles: [] }
    setTeams(prev => [team, ...prev])
    return team.id
  }

  function updateTeam(id, updates) {
    setTeams(prev => prev.map(t => t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t))
  }

  function deleteTeam(id) {
    setTeams(prev => prev.filter(t => t.id !== id))
  }

  function getTeam(id) {
    return teams.find(t => t.id === id)
  }

  function addRole(teamId, role) {
    const newRole = { id: crypto.randomUUID(), ...role, data: null }
    setTeams(prev => prev.map(t => t.id === teamId ? { ...t, roles: [...t.roles, newRole], updatedAt: new Date().toISOString() } : t))
    return newRole.id
  }

  function updateRole(teamId, roleId, updates) {
    setTeams(prev => prev.map(t => t.id === teamId
      ? { ...t, roles: t.roles.map(r => r.id === roleId ? { ...r, ...updates } : r), updatedAt: new Date().toISOString() }
      : t))
  }

  function deleteRole(teamId, roleId) {
    setTeams(prev => prev.map(t => t.id === teamId
      ? { ...t, roles: t.roles.filter(r => r.id !== roleId), updatedAt: new Date().toISOString() }
      : t))
  }

  return { teams, createTeam, updateTeam, deleteTeam, getTeam, addRole, updateRole, deleteRole }
}
