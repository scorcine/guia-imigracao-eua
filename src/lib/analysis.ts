import { match2026, specialties, type SpecialtyStat } from '../data/stats'
import type { FitLevel, PathwayId, Profile } from './types'

export type Factor = {
  label: string
  impact: number
  note: string
}

export type PathwayScore = {
  id: PathwayId
  fit: FitLevel
  score: number
  headline: string
  reasons: string[]
  next: string
}

export type Analysis = {
  specialty: SpecialtyStat
  yearsSinceGraduation: number | null
  matchIndex: number
  matchBand: string
  matchFactors: Factor[]
  targetMatchYear: number
  residencyStart: string
  greenCardWindow: string
  recommendedPath: string
  nextSteps: { title: string; detail: string; page: string }[]
  pathways: PathwayScore[]
  studyFocus: string[]
  warnings: string[]
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n))
}

function yearsSince(year: number | null) {
  if (!year) return null
  return 2026 - year
}

function fitFromScore(score: number, later = false): FitLevel {
  if (later) return 'depois'
  if (score >= 72) return 'alto'
  if (score >= 48) return 'medio'
  return 'baixo'
}

export function analyze(profile: Profile): Analysis {
  const specialty = specialties.find((s) => s.id === profile.specialty) ?? specialties[0]
  const yog = yearsSince(profile.graduationYear)
  const factors: Factor[] = []
  let index = profile.needsVisa ? match2026.nonUsImgVisaNeededRate : match2026.nonUsImgNoVisaRate

  if (specialty.chartingMatchRate != null) {
    const delta = specialty.chartingMatchRate - 52.8
    index += delta * 0.45
    factors.push({
      label: `Especialidade: ${specialty.name}`,
      impact: Math.round(delta * 0.45),
      note: `No Charting Outcomes 2024, ${specialty.chartingMatchRate.toFixed(1)}% dos IMGs estrangeiros fizeram match na especialidade preferida.`,
    })
  }

  if (profile.step2Score) {
    const target = specialty.step2MatchedMean ?? 245
    const gap = profile.step2Score - target
    const adj = clamp(gap * 0.7, -18, 12)
    index += adj
    factors.push({
      label: `Step 2 CK ${profile.step2Score}`,
      impact: Math.round(adj),
      note: `A média dos IMGs estrangeiros aprovados em ${specialty.name.toLowerCase()} foi ${target}.`,
    })
  } else if (profile.step2Status === 'reprovado') {
    index -= 12
    factors.push({
      label: 'Step 2 CK ainda não aprovado após tentativa',
      impact: -12,
      note: 'Tentativas extras reduzem convites. Recupere a nota antes de aplicar.',
    })
  } else {
    factors.push({
      label: 'Step 2 CK ainda sem nota',
      impact: 0,
      note: 'Sem essa nota o índice usa só a média do grupo. A análise fica provisória.',
    })
  }

  if (profile.step1 === 'aprovado') {
    index += 3
    factors.push({ label: 'Step 1 aprovado', impact: 3, note: 'Requisito mínimo cumprido.' })
  } else if (profile.step1 === 'reprovado') {
    index -= 8
    factors.push({
      label: 'Reprovação no Step 1',
      impact: -8,
      note: 'Programas filtram tentativas. A aprovação seguinte precisa vir limpa e rápida.',
    })
  }

  if (yog != null) {
    if (yog <= 3) {
      index += 6
      factors.push({
        label: `Formado há ${yog} ano${yog === 1 ? '' : 's'}`,
        impact: 6,
        note: 'Formatura recente costuma passar melhor nos filtros de year of graduation.',
      })
    } else if (yog <= 5) {
      factors.push({
        label: `Formado há ${yog} anos`,
        impact: 0,
        note: 'Ainda dentro da janela aceita por muitos programas, com USCE recente.',
      })
    } else if (yog <= 10) {
      index -= 8
      factors.push({
        label: `Formado há ${yog} anos`,
        impact: -8,
        note: 'Vários programas cortam YOG acima de 5 anos. Compense com prática atual, USCE e cartas.',
      })
    } else {
      index -= 14
      factors.push({
        label: `Formado há ${yog} anos`,
        impact: -14,
        note: 'YOG alto reduz muito a lista de programas. Priorize instituições IMG-friendly e atividade clínica recente.',
      })
    }
  }

  if (profile.usceMonths >= 3) {
    index += 7
    factors.push({
      label: `${profile.usceMonths} meses de USCE`,
      impact: 7,
      note: 'Experiência clínica americana recente é um dos filtros mais citados por programas.',
    })
  } else if (profile.usceMonths >= 1) {
    index += 3
    factors.push({
      label: `${profile.usceMonths} mês(es) de USCE`,
      impact: 3,
      note: 'Já ajuda, mas 3 meses com cartas fortes mudam mais o resultado.',
    })
  } else {
    index -= 6
    factors.push({
      label: 'Sem USCE',
      impact: -6,
      note: 'Sem experiência americana, o Match fica mais difícil mesmo com nota boa.',
    })
  }

  if (profile.publications >= 8) {
    index += 4
    factors.push({
      label: `${profile.publications} publicações`,
      impact: 4,
      note: 'Acima da média de 8,3 produtos dos IMGs estrangeiros aprovados em 2024.',
    })
  } else if (profile.publications >= 3) {
    index += 2
    factors.push({
      label: `${profile.publications} publicações`,
      impact: 2,
      note: 'Há produção, mas o Match olha mais nota, USCE e cartas.',
    })
  }

  if (profile.english === 'fluente' || profile.oetPassed) {
    index += 3
    factors.push({
      label: 'Inglês clínico encaminhado',
      impact: 3,
      note: 'OET ou fluência reduzem risco na entrevista e no Pathway.',
    })
  } else if (profile.english === 'basico') {
    index -= 8
    factors.push({
      label: 'Inglês ainda básico',
      impact: -8,
      note: 'Sem inglês clínico, USMLE, OET e entrevista travam o calendário.',
    })
  }

  if (profile.residencyBrazil) {
    index += 2
    factors.push({
      label: 'Residência no Brasil',
      impact: 2,
      note: 'Mostra prática, mas não substitui a residência americana para licença plena.',
    })
  }

  index = clamp(Math.round(index), 8, 86)

  const matchBand =
    index >= 62 ? 'acima da média do grupo' : index >= 48 ? 'próximo da média do grupo' : 'abaixo da média do grupo'

  const readySoon =
    profile.step1 === 'aprovado' &&
    (profile.step2Score ?? 0) >= 230 &&
    profile.oetPassed &&
    profile.horizonMonths === 24
  const targetMatchYear = readySoon ? 2028 : profile.horizonMonths === 24 ? 2028 : 2029
  const residencyStart = `julho de ${targetMatchYear}`

  const researchStrength =
    (profile.publications >= 8 ? 22 : profile.publications >= 4 ? 12 : 4) +
    (profile.citations >= 50 ? 18 : profile.citations >= 15 ? 10 : 2) +
    (profile.lattes && profile.orcid && profile.scholar ? 8 : 3) +
    (profile.goal !== 'clinica' ? 8 : 0)

  const pathways: PathwayScore[] = [
    {
      id: 'match-j1',
      score: index,
      fit: profile.goal === 'pesquisa' ? 'medio' : fitFromScore(index),
      headline: 'Porta de entrada para clinicar',
      reasons: [
        `Índice de preparação ${index}/100, ${matchBand}.`,
        `A referência oficial mais próxima é ${profile.needsVisa ? '54,4%' : '67,9%'} no Match 2026.`,
        'Sem residência americana, o green card não libera prática médica independente.',
      ],
      next: profile.step1 === 'aprovado' ? 'Fechar Step 2 CK e USCE.' : 'Começar Step 1 com calendário fechado.',
    },
    {
      id: 'match-h1b',
      score: profile.step1 === 'aprovado' ? 46 : 32,
      fit: 'medio',
      headline: 'Útil se o programa patrocinar',
      reasons: [
        'Evita a regra dos 2 anos do J-1.',
        'Exige Step 3 cedo e reduz a lista de programas.',
      ],
      next: 'Na hora do ERAS, filtre programas que declaram patrocínio H-1B.',
    },
    {
      id: 'niw-dhanasar',
      score: clamp(28 + researchStrength, 18, 78),
      fit: fitFromScore(clamp(28 + researchStrength, 18, 78)),
      headline: 'Melhor green card enquanto o dossiê científico cresce',
      reasons: [
        'Taxa oficial de decisões no FY2026: 47,4%.',
        profile.lattes && profile.orcid && profile.scholar
          ? 'Lattes, ORCID e Scholar já estão atualizados: a base existe, falta o empreendimento e a prova de impacto.'
          : 'Ainda falta consolidar os identificadores acadêmicos.',
        'Aprovação do I-140 não autoriza consulta médica.',
      ],
      next: 'Escrever o proposed endeavor em uma página e listar provas independentes de impacto.',
    },
    {
      id: 'physician-niw',
      score: profile.openToUnderserved ? 64 : 38,
      fit: 'depois',
      headline: 'Via forte depois da licença americana',
      reasons: [
        'Pede 5 anos de clínica em área carente ou VA.',
        'Tempo em J-1 não conta para esses 5 anos.',
        profile.openToUnderserved
          ? 'Você aceitou área carente, então essa via entra no plano pós-residência.'
          : 'Sem disposição para área carente, essa via perde força.',
      ],
      next: 'Guardar como plano de green card depois do Match, não como primeiro passo em 2027.',
    },
    {
      id: 'eb1a',
      score: clamp(12 + researchStrength * 0.7 + (profile.citations >= 80 ? 10 : 0), 10, 62),
      fit: fitFromScore(clamp(12 + researchStrength * 0.7, 10, 62)),
      headline: 'Só com reconhecimento extraordinário',
      reasons: [
        'Taxa oficial no FY2026: 37,4%.',
        'Lattes atualizado não equivale a aclamação sustentada.',
      ],
      next: 'Reavaliar depois de citações independentes, prêmios, revisão por pares e impacto nacional.',
    },
    {
      id: 'eb1b',
      score: 30,
      fit: 'depois',
      headline: 'Depende de oferta acadêmica americana',
      reasons: [
        'Taxa oficial no FY2026: 93,9%, porque o empregador já filtrou o caso.',
        'Hoje ainda não há os 3 anos e a oferta permanente exigidos.',
      ],
      next: 'Faz sentido se você entrar em fellowship ou faculty nos EUA.',
    },
    {
      id: 'eb2-perm',
      score: 42,
      fit: 'depois',
      headline: 'Caminho clássico depois do emprego',
      reasons: [
        'Taxa oficial do I-140 E21 no FY2026: 97,2%.',
        'O obstáculo é conseguir a oferta e o PERM, não a taxa de aprovação do I-140.',
      ],
      next: 'Planejar com o empregador no último ano da residência ou no waiver.',
    },
    {
      id: 'o1',
      score: clamp(24 + researchStrength * 0.6, 16, 70),
      fit: fitFromScore(clamp(24 + researchStrength * 0.6, 16, 70)),
      headline: 'Ponte temporária para pesquisa ou faculty',
      reasons: [
        'Taxa de petições O no FY2025: 93,9%.',
        'Não substitui residência se o objetivo for clinicar.',
      ],
      next: 'Usar se surgir convite de pesquisa ou cargo acadêmico antes do Match.',
    },
    {
      id: 'family',
      score: profile.familyInUs ? 80 : 12,
      fit: profile.familyInUs ? 'alto' : 'baixo',
      headline: profile.familyInUs ? 'Pode resolver o status em paralelo' : 'Só entra se houver parentesco qualificável',
      reasons: [
        profile.familyInUs
          ? 'Vale consultar um advogado sobre a categoria familiar enquanto o plano médico anda.'
          : 'Sem familiar cidadão ou residente, essa via não se aplica.',
      ],
      next: profile.familyInUs ? 'Separar o processo familiar do processo de licença médica.' : 'Seguir o plano profissional.',
    },
  ]

  const nextSteps: Analysis['nextSteps'] = []
  if (!profile.graduationYear) {
    nextSteps.push({
      title: 'Completar o diagnóstico',
      detail: 'Informe o ano de formatura, a especialidade e o estágio das provas para o plano deixar de ser genérico.',
      page: 'diagnostico',
    })
  }
  if (profile.english === 'basico' || profile.english === 'intermediario') {
    nextSteps.push({
      title: 'Subir o inglês clínico',
      detail: 'OET e entrevista vêm depois do inglês geral. Comece speaking e writing médicos nesta semana.',
      page: 'estudos',
    })
  }
  if (profile.step1 !== 'aprovado') {
    nextSteps.push({
      title: 'Fechar o Step 1',
      detail: 'Abra MyIntealth, confirme a faculdade e monte um ciclo de UWorld + NBME.',
      page: 'estudos',
    })
  } else if (profile.step2Status !== 'aprovado') {
    nextSteps.push({
      title: 'Mirar o Step 2 CK acima da média da especialidade',
      detail: `Para ${specialty.name.toLowerCase()}, a referência de aprovados é ${specialty.step2MatchedMean ?? 245}.`,
      page: 'estudos',
    })
  }
  if (profile.usceMonths < 2) {
    nextSteps.push({
      title: 'Agendar USCE',
      detail: 'Busque observership ou elective com carta. Sem isso o ERAS fica fraco.',
      page: 'plano',
    })
  }
  if (profile.goal !== 'clinica') {
    nextSteps.push({
      title: 'Transformar Lattes em dossiê de impacto',
      detail: 'Escolha um eixo, some citações e escreva o proposed endeavor do NIW.',
      page: 'caminhos',
    })
  }
  if (nextSteps.length < 4) {
    nextSteps.push({
      title: 'Montar a lista de documentos',
      detail: 'Diploma, histórico, CRM e passaporte precisam estar prontos antes das taxas de prova.',
      page: 'documentos',
    })
  }

  const warnings = [
    'Este índice é uma leitura orientada por dados oficiais. Ele não é probabilidade jurídica nem garantia de visto.',
    'Para clinicar, o horizonte realista de 2 a 3 anos é entrar na residência. O green card costuma vir depois.',
    'O Conrad 30 estava autorizado até 19 de março de 2027. Quem for de J-1 precisa acompanhar a reautorização.',
  ]
  if (profile.budgetUsd < 12000) {
    warnings.push('O orçamento informado cobre as taxas oficiais com pouca folga para USCE, viagem e material de estudo.')
  }

  const studyFocus = [
    profile.step1 !== 'aprovado' ? 'Step 1' : null,
    profile.step2Status !== 'aprovado' ? 'Step 2 CK' : null,
    !profile.oetPassed ? 'OET Medicine' : null,
    profile.english !== 'fluente' ? 'Inglês clínico' : null,
    profile.goal !== 'clinica' ? 'Produção científica' : null,
  ].filter((item): item is string => Boolean(item))

  const recommendedPath =
    profile.goal === 'pesquisa'
      ? 'Trilha de pesquisa: fortalecer o dossiê, buscar O-1 ou NIW, e só entrar no Match se ainda quiser clinicar.'
      : profile.goal === 'clinica'
        ? `Trilha clínica: USMLE, ECFMG, USCE e Match ${targetMatchYear}. Green card depois, por waiver + NIW médico ou PERM.`
        : `Trilha dupla: Match ${targetMatchYear} para clinicar, e NIW em paralelo se a pesquisa ganhar impacto verificável.`

  return {
    specialty,
    yearsSinceGraduation: yog,
    matchIndex: index,
    matchBand,
    matchFactors: factors,
    targetMatchYear,
    residencyStart,
    greenCardWindow:
      profile.goal === 'pesquisa'
        ? '2028 a 2030, se o I-140 e a fila andarem'
        : `depois da residência, em geral ${targetMatchYear + 3} a ${targetMatchYear + 6}`,
    recommendedPath,
    nextSteps: nextSteps.slice(0, 5),
    pathways,
    studyFocus,
    warnings,
  }
}
