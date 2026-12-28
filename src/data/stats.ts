export const DATA_AS_OF = '28 de dezembro de 2026'

export const match2026 = {
  source: 'NRMP, Results and Data: 2026 Main Residency Match',
  url: 'https://www.nrmp.org/wp-content/uploads/2026/05/Main_Match_Results_and_Data-2026.pdf',
  nonUsImgActive: 11944,
  nonUsImgMatched: 6733,
  nonUsImgMatchRate: 56.4,
  nonUsImgVisaNeededRate: 54.4,
  nonUsImgNoVisaRate: 67.9,
  nonUsImgPlacementActive: 59.9,
  usImgMatchRate: 70.0,
  usMdMatchRate: 93.5,
}

export const matchHistory = [
  { year: 2022, rate: 58.1 },
  { year: 2023, rate: 59.4 },
  { year: 2024, rate: 58.5 },
  { year: 2025, rate: 58.0 },
  { year: 2026, rate: 56.4 },
]

export const usmle = {
  source: 'USMLE Performance Data',
  url: 'https://www.usmle.org/performance-data',
  step1ImgFirst2025: 75,
  step1ImgRepeat2025: 54,
  step2ImgFirst2024_25: 90,
  step2ImgRepeat2024_25: 64,
  step3ImgFirst2025: 88,
  step3ImgRepeat2025: 63,
  step2Pass: 218,
  step3Pass: 200,
  note: 'A nota mínima do Step 2 CK subiu de 214 para 218 em 1º de julho de 2025. As taxas de 2024–2025 ainda cobrem provas anteriores a essa mudança.',
}

export type SpecialtyStat = {
  id: string
  name: string
  chartingMatchRate: number | null
  step2MatchedMean: number | null
  step2UnmatchedMean: number | null
  pubsMatchedMean: number | null
  applicants2026: number
  matches2026: number
  positions2026: number
  filledByNonUsImg: number
  imgFriendly: boolean
}

export const specialties: SpecialtyStat[] = [
  {
    id: 'im',
    name: 'Medicina interna',
    chartingMatchRate: 53.6,
    step2MatchedMean: 248,
    step2UnmatchedMean: 242,
    pubsMatchedMean: 7.0,
    applicants2026: 7764,
    matches2026: 3448,
    positions2026: 11194,
    filledByNonUsImg: 30.8,
    imgFriendly: true,
  },
  {
    id: 'fm',
    name: 'Medicina de família',
    chartingMatchRate: 60.8,
    step2MatchedMean: 231,
    step2UnmatchedMean: 227,
    pubsMatchedMean: null,
    applicants2026: 2804,
    matches2026: 962,
    positions2026: 5491,
    filledByNonUsImg: 17.5,
    imgFriendly: true,
  },
  {
    id: 'peds',
    name: 'Pediatria',
    chartingMatchRate: 77.6,
    step2MatchedMean: 240,
    step2UnmatchedMean: 230,
    pubsMatchedMean: 5.1,
    applicants2026: 1482,
    matches2026: 684,
    positions2026: 3126,
    filledByNonUsImg: 21.9,
    imgFriendly: true,
  },
  {
    id: 'psych',
    name: 'Psiquiatria',
    chartingMatchRate: 51.6,
    step2MatchedMean: 240,
    step2UnmatchedMean: 233,
    pubsMatchedMean: 8.0,
    applicants2026: 428,
    matches2026: 222,
    positions2026: 2516,
    filledByNonUsImg: 8.8,
    imgFriendly: true,
  },
  {
    id: 'neuro',
    name: 'Neurologia',
    chartingMatchRate: 48.7,
    step2MatchedMean: 245,
    step2UnmatchedMean: 240,
    pubsMatchedMean: 13.3,
    applicants2026: 666,
    matches2026: 175,
    positions2026: 1003,
    filledByNonUsImg: 17.4,
    imgFriendly: true,
  },
  {
    id: 'path',
    name: 'Patologia',
    chartingMatchRate: 43.8,
    step2MatchedMean: 240,
    step2UnmatchedMean: 235,
    pubsMatchedMean: 12.1,
    applicants2026: 401,
    matches2026: 170,
    positions2026: 636,
    filledByNonUsImg: 26.7,
    imgFriendly: true,
  },
  {
    id: 'em',
    name: 'Medicina de emergência',
    chartingMatchRate: 52.0,
    step2MatchedMean: 239,
    step2UnmatchedMean: 233,
    pubsMatchedMean: 8.0,
    applicants2026: 207,
    matches2026: 93,
    positions2026: 3198,
    filledByNonUsImg: 2.9,
    imgFriendly: false,
  },
  {
    id: 'anes',
    name: 'Anestesiologia',
    chartingMatchRate: 43.3,
    step2MatchedMean: 248,
    step2UnmatchedMean: 245,
    pubsMatchedMean: 12.0,
    applicants2026: 243,
    matches2026: 82,
    positions2026: 1865,
    filledByNonUsImg: 4.4,
    imgFriendly: false,
  },
  {
    id: 'obgyn',
    name: 'Ginecologia e obstetrícia',
    chartingMatchRate: 34.4,
    step2MatchedMean: 251,
    step2UnmatchedMean: 241,
    pubsMatchedMean: 11.4,
    applicants2026: 152,
    matches2026: 45,
    positions2026: 1638,
    filledByNonUsImg: 2.7,
    imgFriendly: false,
  },
  {
    id: 'gs',
    name: 'Cirurgia geral',
    chartingMatchRate: 26.6,
    step2MatchedMean: 249,
    step2UnmatchedMean: 244,
    pubsMatchedMean: 22.2,
    applicants2026: 554,
    matches2026: 128,
    positions2026: 1807,
    filledByNonUsImg: 7.1,
    imgFriendly: false,
  },
  {
    id: 'dr',
    name: 'Radiologia diagnóstica',
    chartingMatchRate: 45.2,
    step2MatchedMean: 252,
    step2UnmatchedMean: 250,
    pubsMatchedMean: 20.4,
    applicants2026: 118,
    matches2026: 19,
    positions2026: 156,
    filledByNonUsImg: 12.2,
    imgFriendly: false,
  },
  {
    id: 'other',
    name: 'Outra especialidade',
    chartingMatchRate: 52.8,
    step2MatchedMean: 245,
    step2UnmatchedMean: 240,
    pubsMatchedMean: 8.3,
    applicants2026: 18959,
    matches2026: 6733,
    positions2026: 41126,
    filledByNonUsImg: 16.4,
    imgFriendly: false,
  },
]

export const i140 = {
  source: 'USCIS, Form I-140 by Fiscal Year, Quarter and Case Status, FY2026 Q4',
  url: 'https://www.uscis.gov/sites/default/files/document/data/i140_fy2026_q4_v1.xlsx',
  fy: 'ano fiscal 2026 (outubro de 2025 a setembro de 2026)',
  rows: [
    {
      id: 'niw',
      name: 'EB-2 NIW',
      approved: 12919,
      denied: 14309,
      pending: 101854,
    },
    {
      id: 'eb1a',
      name: 'EB-1A habilidade extraordinária',
      approved: 6434,
      denied: 10769,
      pending: 29770,
    },
    {
      id: 'eb1b',
      name: 'EB-1B professor ou pesquisador',
      approved: 5731,
      denied: 375,
      pending: 1515,
    },
    {
      id: 'eb2',
      name: 'EB-2 com PERM (grau avançado)',
      approved: 54629,
      denied: 1567,
      pending: 14194,
    },
    {
      id: 'eb3',
      name: 'EB-3 profissionais e trabalhadores qualificados',
      approved: 83518,
      denied: 2293,
      pending: 63425,
    },
  ],
}

export function approvalRate(approved: number, denied: number) {
  return (approved / (approved + denied)) * 100
}

export const niwTrend = [
  { year: 'FY2022', rate: 95.7 },
  { year: 'FY2023', rate: 79.6 },
  { year: 'FY2024', rate: 71.0 },
  { year: 'FY2025', rate: 55.2 },
  { year: 'FY2026', rate: 47.4 },
]

export const visaBulletin = {
  source: 'USCIS / Department of State, Visa Bulletin de dezembro de 2026',
  url: 'https://www.uscis.gov/green-card/green-card-processes-and-procedures/visa-availability-priority-dates/when-to-file-your-adjustment-of-status-application-for-family-sponsored-or-employment-based-131',
  month: 'dezembro de 2026',
  note: 'Quem nasceu no Brasil usa a coluna “All Chargeability Areas Except Those Listed”. A data de prioridade precisa ser anterior à data publicada.',
  finalAction: [
    { category: 'EB-1', date: 'Disponível (Current)' },
    { category: 'EB-2, inclusive NIW', date: '1º de abril de 2025' },
    { category: 'EB-3 profissionais', date: '15 de junho de 2024' },
    { category: 'EB-3 other workers', date: '1º de junho de 2022' },
  ],
  filing: [
    { category: 'EB-1', date: 'Disponível (Current)' },
    { category: 'EB-2, inclusive NIW', date: '15 de março de 2026' },
    { category: 'EB-3 profissionais', date: '1º de agosto de 2024' },
  ],
}

export const h1b = {
  source: 'USCIS H-1B Electronic Registration Process; DHS final rule, 90 FR 60864',
  fy2026Eligible: 343981,
  fy2026Selected: 120141,
  fy2026Rate: 34.9,
  fy2027Registrations: 211600,
  wageWeighted: [
    { level: 'Nível I', rate: 15.3 },
    { level: 'Nível II', rate: 30.6 },
    { level: 'Nível III', rate: 45.9 },
    { level: 'Nível IV', rate: 61.2 },
  ],
  note: 'Residência e muitos hospitais acadêmicos são cap-exempt. O sorteio pesa mais para emprego clínico fora dessas instituições. A partir do FY2027 o sorteio é ponderado pelo salário.',
}

export const o1 = {
  source: 'USCIS Form I-129, petições O, compilado a partir dos workbooks trimestrais',
  fy2025Rate: 93.9,
  fy2026PartialRate: 91.0,
  note: 'A USCIS publica O-1A, O-1B e O-2 juntos. A taxa descreve decisões, não a chance de um médico específico.',
}

export const chartingOutcomes = {
  source: 'NRMP Charting Outcomes: IMGs, 2024 Main Residency Match',
  url: 'https://www.nrmp.org/wp-content/uploads/2024/09/Charting_Outcomes_IMG2024.pdf',
  nonUsMatchedStep2Mean: 244.8,
  nonUsUnmatchedStep2Mean: 240,
  nonUsPreferredMatchRate: 52.8,
  note: 'O relatório de 2024 mede match na especialidade preferida. As médias de Step 2 CK são do ciclo em que a nota mínima ainda era 214.',
}
