import { anesthesiaStats } from '../data/dossier'
import { match2026, specialties, type SpecialtyStat } from '../data/stats'
import type { FitLevel, PathwayId, Profile } from './types'

export type Factor = {
  label: string
  impact: number
  note: string
}

export type PathwayScore = {
  id: PathwayId
  score: number
  fit: FitLevel
  headline: string
  reasons: string[]
  next: string
}

export type Analysis = {
  specialty: SpecialtyStat
  backup: SpecialtyStat
  yearsSinceGraduation: number | null
  matchIndex: number
  matchBand: string
  matchFactors: Factor[]
  officialFloor: number
  officialFloorLabel: string
  targetMatchYear: number
  stretchMatchYear: number
  residencyStart: string
  greenCardWindow: string
  recommendedPath: string
  nextSteps: { title: string; detail: string; page: string }[]
  pathways: PathwayScore[]
  studyFocus: string[]
  warnings: string[]
  blockers: string[]
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n))
}

function yearsSince(year: number | null) {
  if (!year) return null
  return 2026 - year
}

function rankedRate(specialty: SpecialtyStat) {
  if (specialty.id === 'anes') return anesthesiaStats.rankedMatchRate
  if (!specialty.applicants2026) return match2026.nonUsImgVisaNeededRate
  return (specialty.matches2026 / specialty.applicants2026) * 100
}

function fitFromScore(score: number, later = false): FitLevel {
  if (later) return 'depois'
  if (score >= 68) return 'alto'
  if (score >= 46) return 'medio'
  return 'baixo'
}

export function analyze(profile: Profile): Analysis {
  const specialty = specialties.find((s) => s.id === profile.specialty) ?? specialties[0]
  const backup = specialties.find((s) => s.id === profile.backupSpecialty) ?? specialties[0]
  const yog = yearsSince(profile.graduationYear)
  const factors: Factor[] = []
  const officialFloor = rankedRate(specialty)
  let index = officialFloor

  factors.push({
    label: `Piso oficial: ${officialFloor.toFixed(1).replace('.', ',')}%`,
    impact: 0,
    note:
      specialty.id === 'anes'
        ? anesthesiaStats.note
        : `No Match 2026, ${specialty.matches2026} IMGs estrangeiros fizeram match em ${specialty.name.toLowerCase()} entre ${specialty.applicants2026} que ranquearam a especialidade.`,
  })

  if (profile.needsVisa) {
    index -= 4
    factors.push({
      label: 'Precisa de visto',
      impact: -4,
      note: 'A taxa de IMG estrangeiro com visto no Match 2026 foi 54,4%, abaixo dos 67,9% de quem não precisava.',
    })
  }

  if (specialty.id === 'anes' || !specialty.imgFriendly) {
    index -= 6
    factors.push({
      label: `${specialty.name} é pouco permeável a IMG`,
      impact: -6,
      note: `Em 2026, IMGs estrangeiros ocuparam ${specialty.filledByNonUsImg.toFixed(1).replace('.', ',')}% das vagas de ${specialty.name.toLowerCase()}.`,
    })
  }

  if (profile.step2Score) {
    const target = specialty.id === 'anes' ? 255 : (specialty.step2MatchedMean ?? 245)
    const gap = profile.step2Score - target
    const adj = clamp(gap * 0.55, -16, 6)
    index += adj
    factors.push({
      label: `Step 2 CK ${profile.step2Score}`,
      impact: Math.round(adj),
      note:
        specialty.id === 'anes'
          ? `A média dos aprovados foi 248 e a dos não aprovados 245. A meta pessimista deste plano é 255 ou mais.`
          : `A média dos IMGs estrangeiros aprovados foi ${specialty.step2MatchedMean ?? 245}.`,
    })
  } else if (profile.step2Status === 'reprovado') {
    index -= 14
    factors.push({
      label: 'Step 2 CK reprovado',
      impact: -14,
      note: 'Uma tentativa extra pesa mais em especialidade competitiva.',
    })
  } else {
    index -= 12
    factors.push({
      label: 'Step 2 CK ainda sem nota',
      impact: -12,
      note: 'Sem Step 2 o índice não usa a média do grupo como se a nota já existisse.',
    })
  }

  if (profile.step1 === 'aprovado') {
    index += 1
    factors.push({
      label: 'Step 1 aprovado',
      impact: 1,
      note: 'Cumpre o mínimo. Não aumenta chance de anestesiologia sozinho.',
    })
  } else if (profile.step1 === 'reprovado') {
    index -= 10
    factors.push({
      label: 'Reprovação no Step 1',
      impact: -10,
      note: 'Em 2025, só 54% dos IMGs passaram na repetição.',
    })
  } else {
    index -= 8
    factors.push({
      label: 'Step 1 ainda não prestado',
      impact: -8,
      note: 'Em 2025, 75% dos IMGs de primeira viagem passaram. Os 25% restantes atrasam o ciclo inteiro.',
    })
  }

  if (yog != null) {
    if (yog <= 3) {
      index += 2
      factors.push({
        label: `Formado há ${yog} anos`,
        impact: 2,
        note: 'A formatura em 2024 ajuda o filtro de YOG. Não compensa falta de nota, USCE e cartas.',
      })
    } else if (yog <= 5) {
      factors.push({
        label: `Formado há ${yog} anos`,
        impact: 0,
        note: 'A janela ainda existe, com USCE recente.',
      })
    } else {
      index -= 10
      factors.push({
        label: `Formado há ${yog} anos`,
        impact: -10,
        note: 'YOG alto reduz a lista de programas.',
      })
    }
  }

  if (profile.usceMonths >= 3) {
    index += 4
    factors.push({
      label: `${profile.usceMonths} meses de USCE`,
      impact: 4,
      note: 'Ajuda, desde que haja carta americana da especialidade.',
    })
  } else if (profile.usceMonths >= 1) {
    index -= 4
    factors.push({
      label: `${profile.usceMonths} mês(es) de USCE`,
      impact: -4,
      note: 'Um mês isolado raramente segura candidatura de anestesiologia.',
    })
  } else {
    index -= 12
    factors.push({
      label: 'Sem USCE',
      impact: -12,
      note: 'Sem experiência e carta americanas, anestesiologia fica ainda mais fechada.',
    })
  }

  if (profile.journalArticles >= 8) {
    index += 1
    factors.push({
      label: `${profile.journalArticles} artigos completos`,
      impact: 1,
      note: 'A quantidade supera a média de 12 produtos dos aprovados em anestesiologia. Quase tudo é exercício, reabilitação ou neurologia, não anestesia.',
    })
  }

  if (profile.english === 'fluente' || profile.oetPassed) {
    index += 1
    factors.push({
      label: 'Inglês clínico encaminhado',
      impact: 1,
      note: 'OET continua obrigatório para o Pathway, mesmo com inglês fluente.',
    })
  } else if (profile.english === 'basico') {
    index -= 10
    factors.push({
      label: 'Inglês ainda básico',
      impact: -10,
      note: 'Sem inglês clínico, USMLE, OET e entrevista travam o calendário.',
    })
  } else {
    index -= 3
    factors.push({
      label: 'Inglês ainda não comprovado',
      impact: -3,
      note: 'O nível informado ainda não foi medido por OET Medicine.',
    })
  }

  if (profile.cetInProgress) {
    factors.push({
      label: 'CET de anestesiologia em curso',
      impact: 0,
      note: 'Mostra direção clínica. Não substitui residência americana e compete com o tempo de USMLE.',
    })
  }

  if (!profile.oetPassed) {
    index -= 4
    factors.push({
      label: 'OET Medicine pendente',
      impact: -4,
      note: 'Sem os quatro mínimos na mesma aplicação não há Pathway nem Match.',
    })
  }

  const examCap = profile.step1 === 'aprovado' && (profile.step2Score ?? 0) >= 250 && profile.usceMonths >= 2 ? 62 : 38
  index = clamp(Math.round(index), 6, examCap)

  const matchBand =
    index >= 50 ? 'ainda abaixo do necessário para anestesiologia' : index >= 28 ? 'preparação inicial, longe do Match' : 'bloqueado até provas, USCE e cartas'

  const stretchReady =
    profile.step1 === 'aprovado' && (profile.step2Score ?? 0) >= 255 && profile.oetPassed && profile.usceMonths >= 2
  const stretchMatchYear = 2029
  const targetMatchYear = stretchReady ? 2029 : 2030
  const residencyStart = `julho de ${targetMatchYear}`

  const researchStrength =
    (profile.journalArticles >= 8 ? 8 : 3) +
    (profile.citations >= 200 ? 6 : profile.citations >= 50 ? 3 : 1) +
    (profile.lattes && profile.orcid && profile.scholar ? 3 : 0) +
    (profile.medhub ? 2 : 0)

  const niwScore = clamp(18 + researchStrength, 12, 36)
  const eb1Score = clamp(8 + researchStrength * 0.4, 8, 24)
  const o1Score = clamp(14 + researchStrength * 0.5, 10, 32)

  const pathways: PathwayScore[] = [
    {
      id: 'match-j1',
      score: index,
      fit: fitFromScore(index),
      headline: 'Única porta realista para clinicar, ainda estreita',
      reasons: [
        `Índice pessimista ${index}/100, ${matchBand}.`,
        `Em 2026, 82 de 243 IMGs estrangeiros que ranquearam anestesiologia fizeram match: 33,7%.`,
        'Sem Step 2, USCE e cartas americanas, esse 33,7% não se aplica a você.',
      ],
      next: 'Confirmar WDOMS, abrir MyIntealth e começar Step 1 com data-alvo.',
    },
    {
      id: 'match-h1b',
      score: 18,
      fit: 'baixo',
      headline: 'Lista ainda menor em anestesiologia',
      reasons: [
        'Poucos programas patrocinam H-1B, e menos ainda em anestesia.',
        'Exige Step 3 antes do início da residência.',
      ],
      next: 'Tratar H-1B como exceção. O cenário-base é J-1.',
    },
    {
      id: 'niw-dhanasar',
      score: niwScore,
      fit: 'baixo',
      headline: 'Dossiê acadêmico existe; o NIW ainda não',
      reasons: [
        'Taxa oficial de decisões no FY2026: 47,4%, em queda desde 95,7% no FY2022.',
        'Há 101.854 NIW pendentes. PhD e 249 citações não bastam sem empreendimento de interesse nacional americano.',
        'O MedHub, hoje, é produto educacional brasileiro sem desfecho publicado nem uso americano documentado.',
      ],
      next: 'Não protocolar NIW em 2027. Primeiro medir uso, desfecho e relevância para os EUA.',
    },
    {
      id: 'physician-niw',
      score: 28,
      fit: 'depois',
      headline: 'Só depois da licença americana',
      reasons: [
        'Pede 5 anos de clínica em área carente ou VA.',
        'Tempo em J-1 não conta para esses 5 anos.',
      ],
      next: 'Guardar para depois da residência, se aceitar área carente.',
    },
    {
      id: 'eb1a',
      score: eb1Score,
      fit: 'baixo',
      headline: 'Fora do padrão atual de aclamação',
      reasons: [
        'Taxa oficial no FY2026: 37,4%; no 4º trimestre, 27,7%.',
        'Índice h 9 e produção brasileira de exercício/EM não equivalem a topo sustentado da área.',
      ],
      next: 'Reavaliar só depois de impacto independente, prêmios e reconhecimento fora do próprio círculo.',
    },
    {
      id: 'eb1b',
      score: 16,
      fit: 'depois',
      headline: 'Depende de oferta acadêmica americana',
      reasons: [
        'A taxa de 93,9% existe porque o empregador já filtrou o caso.',
        'Hoje não há oferta permanente nos EUA.',
      ],
      next: 'Só entra se surgir faculty ou pesquisa contratada nos EUA.',
    },
    {
      id: 'eb2-perm',
      score: 22,
      fit: 'depois',
      headline: 'Caminho do empregador, depois do emprego',
      reasons: [
        'A taxa do I-140 E21 foi 97,2%. Isso não mede a chance de receber oferta.',
        'A fila EB-2 do Brasil em dezembro de 2026 estava em 1º de abril de 2025.',
      ],
      next: 'Planejar com o hospital no fim da residência ou no waiver.',
    },
    {
      id: 'o1',
      score: o1Score,
      fit: 'baixo',
      headline: 'Ponte improvável no estágio atual',
      reasons: [
        'A taxa de petições O descreve dossiês já montados, não a chance de um médico sem convite americano.',
        'Não substitui residência se o objetivo for clinicar.',
      ],
      next: 'Usar só se surgir empregador ou agente americano com projeto concreto.',
    },
    {
      id: 'family',
      score: profile.familyInUs ? 70 : 8,
      fit: profile.familyInUs ? 'medio' : 'baixo',
      headline: profile.familyInUs ? 'Pode andar em paralelo, sem liberar a clínica' : 'Sem parentesco qualificável, a via não existe',
      reasons: [
        profile.familyInUs
          ? 'Green card familiar não substitui USMLE, ECFMG e residência americana.'
          : 'Sem familiar cidadão ou residente, essa via não se aplica.',
      ],
      next: profile.familyInUs ? 'Separar o processo familiar da licença médica.' : 'Seguir o plano profissional.',
    },
  ]

  const blockers = [
    profile.step1 !== 'aprovado' ? 'Step 1 ainda não aprovado' : null,
    profile.step2Status !== 'aprovado' ? 'Step 2 CK ainda sem nota' : null,
    !profile.oetPassed ? 'OET Medicine pendente' : null,
    profile.usceMonths < 2 ? 'Sem USCE e sem carta americana' : null,
    profile.cetInProgress ? 'CET e USMLE disputam o mesmo calendário' : null,
    profile.budgetUsd < 25000 ? 'Orçamento curto para USCE, viagem e material' : null,
  ].filter((item): item is string => Boolean(item))

  const nextSteps: Analysis['nextSteps'] = [
    {
      title: 'Confirmar a escola no WDOMS',
      detail: 'A UNOESTE Guarujá, F0007454, tem nota ECFMG para formados de 2024 em diante. Guarde o print oficial.',
      page: 'curriculo',
    },
    {
      title: 'Alinhar Lattes, ORCID e Scholar',
      detail: 'Inclua o CET, a docência e as obras que hoje estão só em um dos registros.',
      page: 'curriculo',
    },
    {
      title: 'Fechar o Step 1 na primeira tentativa',
      detail: 'Sem essa aprovação o Match 2029 sai do calendário e o plano-base vai para 2030.',
      page: 'estudos',
    },
    {
      title: 'Tratar anestesiologia como alvo duro',
      detail: `Mantenha ${backup.name.toLowerCase()} como plano B. Em 2026, só 82 IMGs estrangeiros entraram em anestesia PGY-1.`,
      page: 'estatisticas',
    },
    {
      title: 'Medir o MedHub antes de falar em NIW',
      detail: 'Usuários, retenção, desfecho e uso fora do Brasil precisam existir antes de qualquer petição.',
      page: 'plano',
    },
  ]

  const warnings = [
    'O índice pessoal é pessimista de propósito. Ele não é probabilidade jurídica nem garantia de visto.',
    'A taxa de 54,4% do Match 2026 descreve IMGs estrangeiros com visto em todas as especialidades. Em anestesiologia o piso útil é 33,7% entre quem ranqueou a área, e só depois de nota, USCE e cartas.',
    'O NIW em 47,4% não autoriza consulta médica e não deve ser lido como chance atual do seu dossiê.',
    'O Conrad 30 estava autorizado até 19 de março de 2027. Quem for de J-1 precisa acompanhar a reautorização.',
  ]
  if (profile.budgetUsd < 25000) {
    warnings.push('US$ 15 mil cobre taxas oficiais com pouca folga. USCE, passagem, material e meses sem plantão costumam ultrapassar esse valor.')
  }

  const studyFocus = [
    profile.step1 !== 'aprovado' ? 'Step 1' : null,
    profile.step2Status !== 'aprovado' ? 'Step 2 CK' : null,
    !profile.oetPassed ? 'OET Medicine' : null,
    profile.english !== 'fluente' ? 'Inglês clínico' : null,
    'Anestesiologia e plano B',
    profile.goal !== 'clinica' ? 'Produção científica' : null,
  ].filter((item): item is string => Boolean(item))

  const recommendedPath = `Plano-base pessimista: Match ${targetMatchYear} em ${specialty.name.toLowerCase()}, com ${backup.name.toLowerCase()} como plano B. O Match ${stretchMatchYear} só entra se Step 1 passar em 2027, Step 2 ficar em 255 ou mais, houver USCE com carta antes da abertura do ERAS em junho de 2028 e o OET estiver aprovado. NIW, EB-1A e O-1 ficam abaixo do corte até existir impacto verificável.`

  return {
    specialty,
    backup,
    yearsSinceGraduation: yog,
    matchIndex: index,
    matchBand,
    matchFactors: factors,
    officialFloor,
    officialFloorLabel:
      specialty.id === 'anes'
        ? 'IMGs estrangeiros que ranquearam anestesiologia e fizeram match, 2026'
        : `IMGs estrangeiros que ranquearam ${specialty.name.toLowerCase()} e fizeram match, 2026`,
    targetMatchYear,
    stretchMatchYear,
    residencyStart,
    greenCardWindow: `depois da residência, em geral ${targetMatchYear + 4} a ${targetMatchYear + 8}, por causa da fila EB-2 e do waiver`,
    recommendedPath,
    nextSteps,
    pathways,
    studyFocus,
    warnings,
    blockers,
  }
}
