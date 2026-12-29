import { dossier } from '../data/dossier'
import type { Profile } from './types'

const PROFILE_KEY = 'rota-eua-profile-v2'
const TASKS_KEY = 'rota-eua-tasks-v2'
const DOCS_KEY = 'rota-eua-docs-v2'
const GUIDE_KEY = 'rota-eua-guide-v1'

export const defaultProfile: Profile = {
  name: dossier.name,
  specialty: 'anes',
  backupSpecialty: 'im',
  graduationYear: 2024,
  residencyBrazil: false,
  cetInProgress: true,
  yearsPractice: 2,
  english: 'intermediario',
  step1: 'nao',
  step2Score: null,
  step2Status: 'nao',
  oetPassed: false,
  usceMonths: 0,
  publications: dossier.lattesBibliographic,
  journalArticles: dossier.lattesArticles,
  citations: dossier.scholarCitations,
  hIndex: dossier.scholarH,
  lattes: true,
  orcid: true,
  scholar: true,
  medhub: true,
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

export function loadChecks(key: 'tasks' | 'docs' | 'guide'): Record<string, boolean> {
  try {
    const store = key === 'tasks' ? TASKS_KEY : key === 'docs' ? DOCS_KEY : GUIDE_KEY
    const raw = localStorage.getItem(store)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

export function saveChecks(key: 'tasks' | 'docs' | 'guide', value: Record<string, boolean>) {
  const store = key === 'tasks' ? TASKS_KEY : key === 'docs' ? DOCS_KEY : GUIDE_KEY
  localStorage.setItem(store, JSON.stringify(value))
}
