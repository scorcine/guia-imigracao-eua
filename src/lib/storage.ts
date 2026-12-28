import type { Profile } from './types'

const PROFILE_KEY = 'rota-eua-profile'
const TASKS_KEY = 'rota-eua-tasks'
const DOCS_KEY = 'rota-eua-docs'

export const defaultProfile: Profile = {
  name: '',
  specialty: 'im',
  graduationYear: null,
  residencyBrazil: false,
  yearsPractice: 0,
  english: 'intermediario',
  step1: 'nao',
  step2Score: null,
  step2Status: 'nao',
  oetPassed: false,
  usceMonths: 0,
  publications: 0,
  citations: 0,
  lattes: true,
  orcid: true,
  scholar: true,
  familyInUs: false,
  budgetUsd: 15000,
  goal: 'ambos',
  needsVisa: true,
  openToUnderserved: true,
  horizonMonths: 36,
}

export function loadProfile(): Profile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY)
    if (!raw) return defaultProfile
    return { ...defaultProfile, ...JSON.parse(raw) }
  } catch {
    return defaultProfile
  }
}

export function saveProfile(profile: Profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
}

export function loadChecks(key: 'tasks' | 'docs'): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(key === 'tasks' ? TASKS_KEY : DOCS_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

export function saveChecks(key: 'tasks' | 'docs', value: Record<string, boolean>) {
  localStorage.setItem(key === 'tasks' ? TASKS_KEY : DOCS_KEY, JSON.stringify(value))
}
