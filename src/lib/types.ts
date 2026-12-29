export type Goal = 'clinica' | 'pesquisa' | 'ambos'
export type EnglishLevel = 'basico' | 'intermediario' | 'avancado' | 'fluente'
export type ExamStatus = 'nao' | 'estudando' | 'aprovado' | 'reprovado'
export type Horizon = 24 | 36

export type Profile = {
  name: string
  specialty: string
  backupSpecialty: string
  graduationYear: number | null
  residencyBrazil: boolean
  cetInProgress: boolean
  yearsPractice: number
  english: EnglishLevel
  step1: ExamStatus
  step2Score: number | null
  step2Status: ExamStatus
  oetPassed: boolean
  usceMonths: number
  publications: number
  journalArticles: number
  citations: number
  hIndex: number
  lattes: boolean
  orcid: boolean
  scholar: boolean
  medhub: boolean
  familyInUs: boolean
  budgetUsd: number
  goal: Goal
  needsVisa: boolean
  openToUnderserved: boolean
  horizonMonths: Horizon
}

export type Task = {
  id: string
  phase: string
  monthLabel: string
  title: string
  detail: string
  how: string[]
  doneWhen: string
  track: 'clinica' | 'pesquisa' | 'ambos' | 'base'
}

export type PathwayId =
  | 'match-j1'
  | 'match-h1b'
  | 'niw-dhanasar'
  | 'physician-niw'
  | 'eb1a'
  | 'eb1b'
  | 'eb2-perm'
  | 'o1'
  | 'family'

export type FitLevel = 'alto' | 'medio' | 'baixo' | 'depois'
