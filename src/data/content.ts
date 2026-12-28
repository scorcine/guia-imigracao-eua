import type { PathwayId, Task } from '../lib/types'

export const pathways: {
  id: PathwayId
  name: string
  kind: 'visto temporário' | 'green card'
  summary: string
  officialRate: string
  rateNote: string
  timeline: string
  requirements: string[]
  after: string
}[] = [
  {
    id: 'match-j1',
    name: 'Match + J-1 clínico',
    kind: 'visto temporário',
    summary:
      'Caminho principal para exercer medicina nos EUA. Depois do ECFMG e do Match, a residência costuma ser patrocinada em J-1 pela ECFMG.',
    officialRate: '54,4% no Match 2026',
    rateNote:
      'Taxa de match PGY-1 de IMGs estrangeiros que precisavam de visto, NRMP 2026. Não é green card.',
    timeline: '18 a 30 meses até o início da residência',
    requirements: [
      'Step 1 e Step 2 CK aprovados',
      'OET Medicine e Pathway ECFMG',
      'Certificação ECFMG antes do ranking',
      'USCE, cartas e aplicação ERAS',
    ],
    after:
      'O J-1 clínico traz a regra dos 2 anos no país de origem. A saída usual é o waiver Conrad 30, depois H-1B e green card.',
  },
  {
    id: 'match-h1b',
    name: 'Match + H-1B de residência',
    kind: 'visto temporário',
    summary:
      'Alguns programas aceitam H-1B. Evita a regra dos 2 anos do J-1, mas exige Step 3 antes do início e patrocínio do hospital.',
    officialRate: 'Minoria dos programas',
    rateNote:
      'Não há taxa oficial de programas que patrocinam H-1B. A maioria dos IMGs entra em J-1.',
    timeline: 'Mesmo calendário do Match, com Step 3 antecipado',
    requirements: [
      'ECFMG Certification',
      'Step 3 aprovado antes do início da residência',
      'Programa disposto a peticionar H-1B',
    ],
    after: 'Facilita a transição para green card, mas restringe a lista de programas.',
  },
  {
    id: 'niw-dhanasar',
    name: 'EB-2 NIW (Dhanasar)',
    kind: 'green card',
    summary:
      'Autopetição por interesse nacional. Útil para pesquisa, saúde pública ou um projeto com impacto amplo. Não autoriza, sozinha, a prática clínica.',
    officialRate: '47,4% no FY2026',
    rateNote:
      '12.919 aprovações e 14.309 negativas. Taxa = aprovadas ÷ decisões. A USCIS não publica taxa só para médicos.',
    timeline: '12 a 24 meses para montar e protocolar; a fila EB-2 ainda se aplica',
    requirements: [
      'Grau avançado ou habilidade excepcional',
      'Empreendimento de mérito substancial e importância nacional',
      'Você bem posicionado para avançar o projeto',
      'Mostrar que dispensar a oferta de emprego beneficia os EUA',
    ],
    after:
      'Em dezembro de 2026 a data final do EB-2 para o Brasil estava em 1º de abril de 2025. Aprovar o I-140 não entrega o green card no mesmo mês.',
  },
  {
    id: 'physician-niw',
    name: 'NIW médico de área carente',
    kind: 'green card',
    summary:
      'Via específica para médicos que aceitam 5 anos de clínica em tempo integral em HPSA, MUA, MUP ou VA. O tempo em J-1 não conta.',
    officialRate: 'Sem taxa isolada',
    rateNote:
      'Entra na estatística geral de NIW. A regra está na INA 203(b)(2)(B)(ii) e no 8 CFR 204.12.',
    timeline: 'Só depois de licença e contrato nos EUA',
    requirements: [
      'Licença para praticar no estado',
      'Contrato de 40 horas semanais',
      'Carta de interesse público da secretaria de saúde ou agência federal',
      'Área designada como carente no início do trabalho',
    ],
    after: 'É uma das vias mais concretas de green card depois da residência, se você aceitar área carente.',
  },
  {
    id: 'eb1a',
    name: 'EB-1A habilidade extraordinária',
    kind: 'green card',
    summary:
      'Para quem está no topo da área, com reconhecimento sustentado. Autopetição, fila atual para nascidos no Brasil em dezembro de 2026.',
    officialRate: '37,4% no FY2026',
    rateNote: '6.434 aprovações e 10.769 negativas. A taxa caiu ao longo do ano, até 27,7% no 4º trimestre.',
    timeline: '12 a 36 meses de construção de dossiê',
    requirements: [
      'Prêmio internacional maior, ou 3 de 10 critérios',
      'Revisão final de aclamação sustentada',
      'Evidência independente, sem depender só de cartas',
    ],
    after: 'Fila Current em dezembro de 2026 para o Brasil. O padrão de prova é alto.',
  },
  {
    id: 'eb1b',
    name: 'EB-1B pesquisador ou professor',
    kind: 'green card',
    summary:
      'Exige oferta permanente de universidade ou instituição de pesquisa e pelo menos 3 anos de experiência. A taxa de aprovação é alta porque o empregador filtra o caso.',
    officialRate: '93,9% no FY2026',
    rateNote: '5.731 aprovações e 375 negativas. Não serve para quem ainda não tem oferta acadêmica nos EUA.',
    timeline: 'Depois de contratação acadêmica',
    requirements: [
      'Oferta permanente de pesquisa ou docência',
      '3 anos de experiência',
      'Reconhecimento internacional em 2 de 6 critérios',
    ],
    after: 'Fila EB-1 Current para o Brasil em dezembro de 2026.',
  },
  {
    id: 'eb2-perm',
    name: 'EB-2 com PERM do empregador',
    kind: 'green card',
    summary:
      'O hospital ou a universidade patrocina, faz recrutamento e pede labor certification. Taxa de aprovação do I-140 é alta; o gargalo é o empregador e a fila.',
    officialRate: '97,2% no FY2026',
    rateNote: '54.629 aprovações e 1.567 negativas na categoria E21. Isso não mede a chance de receber uma oferta.',
    timeline: 'Depois da residência ou de um cargo elegível',
    requirements: [
      'Oferta de emprego permanente',
      'PERM aprovado no Department of Labor',
      'I-140 e depois ajuste ou visto consular',
    ],
    after: 'Mesma fila EB-2 do NIW para nascidos no Brasil.',
  },
  {
    id: 'o1',
    name: 'O-1A habilidade extraordinária',
    kind: 'visto temporário',
    summary:
      'Visto de trabalho temporário para ciência, educação ou negócios. Pode abrir porta para pesquisa ou cargo acadêmico enquanto o green card amadurece.',
    officialRate: '93,9% no FY2025',
    rateNote:
      'Petições O aprovadas ÷ decisões. De outubro de 2025 a junho de 2026 a taxa estava em 91,0%. Inclui O-2.',
    timeline: '3 a 9 meses depois de um dossiê sólido e um empregador ou agente',
    requirements: [
      'Prêmio maior ou 3 critérios de extraordinariedade',
      'Empregador ou agente americano',
      'Consulta de pares quando exigida',
    ],
    after: 'Não é green card. Costuma ser ponte para EB-1A ou EB-1B.',
  },
  {
    id: 'family',
    name: 'Green card familiar',
    kind: 'green card',
    summary:
      'Cônjuge, pai ou filho cidadão americano, ou outras categorias familiares. Independente da carreira médica, mas não substitui a licença para clinicar.',
    officialRate: 'Depende da categoria',
    rateNote: 'Cônjuge de cidadão americano é immediate relative e não entra na fila numérica das preferências.',
    timeline: 'Meses a vários anos, conforme o parentesco',
    requirements: ['Parentesco qualificável', 'Petição I-130', 'Prova de suporte financeiro'],
    after: 'Resolve o status. A prática médica continua exigindo USMLE, ECFMG e residência americana.',
  },
]

export const planTasks: Task[] = [
  {
    id: 't01',
    phase: 'Base',
    monthLabel: 'Jan 2027',
    title: 'Guardar o print oficial da UNOESTE Guarujá',
    detail:
      'No WDOMS, a escola F0007454 tem nota ECFMG para formados de 2024 em diante. Sem esse print, qualquer divergência de campus trava o USMLE.',
    track: 'base',
  },
  {
    id: 't02',
    phase: 'Base',
    monthLabel: 'Jan 2027',
    title: 'Abrir MyIntealth e o portal FSMB',
    detail:
      'Desde janeiro de 2026 o IMG registra Step 1, Step 2 CK e Step 3 no FSMB. A certificação continua com a ECFMG.',
    track: 'clinica',
  },
  {
    id: 't03',
    phase: 'Base',
    monthLabel: 'Jan 2027',
    title: 'Alinhar Lattes, ORCID e Scholar',
    detail:
      'Inclua o CET 9241, a docência da UNOESTE e da UNIMES, e as obras que hoje estão só em um dos registros. O CV americano sai dessa versão única.',
    track: 'ambos',
  },
  {
    id: 't04',
    phase: 'Base',
    monthLabel: 'Jan 2027',
    title: 'Fixar anestesiologia como alvo e medicina interna como plano B',
    detail:
      'Em 2026, 82 IMGs estrangeiros entraram em anestesia PGY-1, 4,4% das vagas. Medicina interna teve 3.448 matches de IMG estrangeiro. Sem plano B, o risco de ficar sem vaga sobe.',
    track: 'clinica',
  },
  {
    id: 't05',
    phase: 'Base',
    monthLabel: 'Jan–Mar 2027',
    title: 'Montar orçamento realista',
    detail:
      'Taxas oficiais, UWorld, NBME, OET, USCE, passagem e meses com menos plantão. US$ 15 mil é curto. Trate US$ 25 mil a US$ 40 mil como faixa de trabalho.',
    track: 'base',
  },
  {
    id: 't06',
    phase: 'Estudo',
    monthLabel: 'Fev–Ago 2027',
    title: 'Preparar e prestar o Step 1',
    detail:
      'Meta: aprovação na primeira tentativa. Em 2025, 75% dos IMGs de primeira viagem passaram; na repetição, 54%. CET, plantão e docência não podem comer o bloco de estudo.',
    track: 'clinica',
  },
  {
    id: 't07',
    phase: 'Pesquisa',
    monthLabel: 'Mar 2027',
    title: 'Medir o MedHub com números auditáveis',
    detail:
      'Registre usuários ativos, retenção, instituições, incidentes e qualquer desfecho. Sem isso o app não entra em NIW nem em personal statement como impacto.',
    track: 'pesquisa',
  },
  {
    id: 't08',
    phase: 'Estudo',
    monthLabel: 'Set 2027–Mar 2028',
    title: 'Preparar o Step 2 CK para 255 ou mais',
    detail:
      'A mínima é 218. Em anestesiologia, a média dos IMGs aprovados foi 248 e a dos não aprovados 245. Empatar com 248 não é margem segura.',
    track: 'clinica',
  },
  {
    id: 't09',
    phase: 'Inglês',
    monthLabel: 'Jan–Abr 2028',
    title: 'OET Medicine',
    detail:
      'Mínimos: 350 em Listening, Reading e Speaking, e 300 em Writing, na mesma aplicação. Sem isso não há Pathway nem Match.',
    track: 'clinica',
  },
  {
    id: 't10',
    phase: 'Clínica',
    monthLabel: '2028',
    title: 'Fazer USCE com carta, de preferência em anestesia',
    detail:
      'Observership ou elective com avaliação. Carta americana da especialidade pesa mais do que mês sem feedback. Sem isso o ERAS de anestesia fica fraco.',
    track: 'clinica',
  },
  {
    id: 't11',
    phase: 'Pesquisa',
    monthLabel: '2027–2028',
    title: 'Publicar um produto clínico atual',
    detail:
      'O último artigo completo do Lattes é de 2022. Um trabalho de perioperatório, vias aéreas, segurança ou uso do MedHub vale mais do que mais um resumo antigo de exercício.',
    track: 'pesquisa',
  },
  {
    id: 't12',
    phase: 'Aplicação',
    monthLabel: 'Jun–Set 2029',
    title: 'ERAS do Match 2030, se o ciclo atrasar',
    detail:
      'O Match 2029 só permanece se Step 1 passar em 2027, Step 2 ficar em 255+, houver USCE com carta e OET aprovado. Caso contrário, o plano-base é 2030.',
    track: 'clinica',
  },
  {
    id: 't13',
    phase: 'Aplicação',
    monthLabel: 'Set 2029–Mar 2030',
    title: 'Match 2030 com lista dupla',
    detail:
      'Ranqueie anestesiologia e o plano B. Em anestesia, aplique amplo e aceite que a maior parte dos programas não entrevista IMG estrangeiro.',
    track: 'clinica',
  },
  {
    id: 't14',
    phase: 'Visto',
    monthLabel: 'Abr–Jun 2030',
    title: 'DS-2019 e entrevista consular',
    detail:
      'O cenário-base é J-1. H-1B em anestesiologia é exceção. Prepare diploma, histórico, CET e prova de fundos.',
    track: 'clinica',
  },
  {
    id: 't15',
    phase: 'Green card',
    monthLabel: '2029–2031',
    title: 'Só protocolar NIW se o MedHub ou a pesquisa tiverem impacto americano',
    detail:
      'A taxa do NIW no FY2026 foi 47,4%, com 101.854 casos pendentes. Protocolar cedo, só com Lattes e um app brasileiro, aumenta a chance de negativa.',
    track: 'pesquisa',
  },
  {
    id: 't16',
    phase: 'Green card',
    monthLabel: 'Após a residência',
    title: 'Waiver, H-1B clínico e I-140',
    detail:
      'Se o visto for J-1, planeje Conrad 30 com antecedência. Depois escolha NIW médico de 5 anos, PERM do empregador ou NIW Dhanasar. A fila EB-2 continua depois do I-140.',
    track: 'clinica',
  },
]

export const studyModules = [
  {
    id: 'step1',
    title: 'USMLE Step 1',
    duration: '4 a 7 meses',
    target: 'Aprovação na primeira tentativa',
    why: 'Desde 2022 o resultado é aprovado ou reprovado. Programas ainda veem tentativas. Em 2025, 75% dos IMGs de primeira viagem passaram.',
    resources: [
      'First Aid for the USMLE Step 1',
      'UWorld Step 1 Qbank',
      'Pathoma',
      'Sketchy Microbiology e Pharmacology',
      'NBME Comprehensive Basic Science Self-Assessments',
      'Free 120 da USMLE',
    ],
    weekly: [
      '5 a 6 dias de estudo, 6 a 8 horas se estiver trabalhando, 10 horas se estiver dedicado',
      '80 a 120 questões UWorld por semana no início; 200 ou mais no último mês',
      'Revisão diária de erros, não só de percentual',
      'Um simulado NBME a cada 2 ou 3 semanas no terço final',
    ],
    ready:
      'Marque a prova quando dois NBME seguidos estiverem com folga confortável acima do ponto de corte projetado e o Free 120 confirmar o mesmo padrão.',
  },
  {
    id: 'step2',
    title: 'USMLE Step 2 CK',
    duration: '4 a 6 meses depois do Step 1',
    target: '218 para passar; 255 ou mais para anestesiologia; 250 ou mais para o plano B',
    why: 'É a nota que os programas mais usam agora. Em anestesiologia, a média dos IMGs aprovados foi 248 e a dos não aprovados 245. A margem entre os dois grupos é curta demais para mirar só a média.',
    resources: [
      'UWorld Step 2 CK',
      'NBME Comprehensive Clinical Science Self-Assessments',
      'CMS forms',
      'Divine Intervention ou outro áudio de revisão clínica',
      'Free 120 Step 2',
      'First Aid for Step 2 CK ou caderno próprio de algoritmos',
    ],
    weekly: [
      'Blocos de 40 questões em modo timed',
      'Revisão de ética, qualidade, bioestatística e sistemas de saúde',
      'Simulado NBME mensal, depois quinzenal',
      'Treino de resistência: a prova é longa e o cansaço derruba nota',
    ],
    ready:
      'Só marque quando os NBME estiverem estáveis acima da meta da especialidade, não apenas acima de 218.',
  },
  {
    id: 'oet',
    title: 'OET Medicine',
    duration: '6 a 10 semanas',
    target: '350 / 350 / 300 / 350 na mesma aplicação',
    why: 'A ECFMG exige OET Medicine em todos os Pathways. Não há dispensa por inglês fluente ou por faculdade em inglês.',
    resources: [
      'Materiais oficiais OET Medicine',
      'Cartas de encaminhamento cronometradas',
      'Role-play de speaking com colega ou tutor',
      'Listening com sotaques clínicos variados',
    ],
    weekly: [
      'Duas cartas completas por semana, corrigidas',
      'Três sessões de speaking com gravação',
      'Um simulado completo a cada 10 dias',
    ],
    ready: 'Passe em um simulado oficial com os quatro mínimos antes de pagar a prova definitiva.',
  },
  {
    id: 'english',
    title: 'Inglês clínico e entrevista',
    duration: 'Contínuo',
    target: 'Entrevista clara, nota de evolução e apresentação de caso',
    why: 'O Match decide em entrevista. Programas medem comunicação com paciente, equipe e prontuário.',
    resources: [
      'Anki de frases clínicas',
      'Apresentação oral de casos em inglês',
      'Leitura diária de notas e guidelines em inglês',
    ],
    weekly: [
      'Três apresentações de caso de 8 minutos',
      'Uma entrevista simulada por semana a partir de 2028',
      'Escrita de uma nota SOAP por dia útil',
    ],
    ready: 'Grave uma entrevista de 20 minutos e corrija hesitações, artigos e tempos verbais.',
  },
  {
    id: 'research',
    title: 'Produção científica para NIW e Match',
    duration: 'Contínuo até 2029',
    target: 'Linha de pesquisa coerente, com produto verificável',
    why: 'Você já tem 38 artigos e 249 citações. O problema agora é eixo: a produção é de exercício, reabilitação e esclerose múltipla, e o último artigo completo é de 2022. Anestesiologia e NIW pedem produto atual e verificável.',
    resources: [
      'PubMed e protocolos da especialidade',
      'ORCID, Google Scholar e Lattes já abertos',
      'Redação de cartas de interesse e research statement',
    ],
    weekly: [
      'Um bloco fixo de escrita científica',
      'Submissão ou revisão de um produto a cada ciclo',
      'Registro de citações, downloads, convites e impacto local',
    ],
    ready: 'O dossiê precisa mostrar o que você fez, quem usou e por que isso importa para os EUA.',
  },
]

export const documents = [
  {
    group: 'Identidade e formação',
    items: [
      { id: 'd1', label: 'Passaporte válido por todo o ciclo de provas e visto' },
      { id: 'd2', label: 'Diploma de medicina e histórico escolar finais' },
      { id: 'd3', label: 'Tradução juramentada quando a ECFMG pedir' },
      { id: 'd4', label: 'CRM/SP 265955 e certidões de regularidade' },
      { id: 'd5', label: 'Comprovante de matrícula no CET 9241, enquanto a formação estiver em curso' },
      { id: 'd5b', label: 'Print do WDOMS F0007454 com a nota ECFMG 2024–Current' },
    ],
  },
  {
    group: 'Provas e certificação',
    items: [
      { id: 'd6', label: 'Conta MyIntealth e elegibilidade ECFMG' },
      { id: 'd7', label: 'Registro FSMB para USMLE' },
      { id: 'd8', label: 'Score reports de Step 1, Step 2 CK e, depois, Step 3' },
      { id: 'd9', label: 'Resultado OET Medicine enviado à ECFMG' },
      { id: 'd10', label: 'Aprovação do Pathway e ECFMG Certification' },
    ],
  },
  {
    group: 'Match',
    items: [
      { id: 'd11', label: 'CV americano, personal statement e foto ERAS' },
      { id: 'd12', label: 'Três ou quatro cartas de recomendação' },
      { id: 'd13', label: 'USMLE transcript para o ERAS' },
      { id: 'd14', label: 'Registro NRMP e lista de ranking' },
    ],
  },
  {
    group: 'Pesquisa e green card',
    items: [
      { id: 'd15', label: 'Lattes, ORCID e Google Scholar alinhados entre si' },
      { id: 'd16', label: 'PDFs de artigos, citações e comprovantes de apresentação' },
      { id: 'd17', label: 'Research statement e proposed endeavor' },
      { id: 'd18', label: 'Cartas independentes de especialistas' },
      { id: 'd19', label: 'Contrato ou carta de interesse público, se for NIW médico' },
      { id: 'd20', label: 'Métricas do MedHub: usuários, retenção, instituições e desfechos' },
      { id: 'd21', label: 'CV americano de duas páginas, com CET, docência e plantão' },
    ],
  },
]

export const fees = [
  { item: 'USMLE Step 1, taxa 2026/2027', usd: 695, note: 'USMLE' },
  { item: 'Taxa regional Step 1 fora de EUA/Canadá', usd: 210, note: 'USMLE' },
  { item: 'USMLE Step 2 CK, taxa 2026/2027', usd: 695, note: 'USMLE' },
  { item: 'Taxa regional Step 2 CK fora de EUA/Canadá', usd: 235, note: 'USMLE' },
  { item: 'USMLE Step 3', usd: 955, note: 'USMLE' },
  { item: 'Conta MyIntealth', usd: 110, note: 'ECFMG' },
  { item: 'Application for ECFMG Certification', usd: 580, note: 'ECFMG' },
  { item: 'Verificação de diploma e histórico', usd: 220, note: 'ECFMG' },
  { item: 'Pathway 2027', usd: 945, note: 'ECFMG' },
  { item: 'ERAS token', usd: 185, note: 'ECFMG' },
  { item: 'USMLE transcript no ERAS', usd: 70, note: 'ERAS' },
  { item: 'NRMP, registro padrão', usd: 85, note: 'NRMP' },
]

export const sources = [
  {
    name: 'NRMP Results and Data 2026',
    url: 'https://www.nrmp.org/match-data/2026/05/results-and-data-2026-main-residency-match/',
    use: 'Taxas de match de IMGs, inclusive quem precisava de visto',
  },
  {
    name: 'NRMP Charting Outcomes IMGs 2024',
    url: 'https://www.nrmp.org/match-data/2024/08/charting-outcomes-characteristics-of-international-medical-graduates-who-matched-to-their-preferred-specialty-2024-main-residency-match/',
    use: 'Match na especialidade preferida e médias de Step 2 CK',
  },
  {
    name: 'USMLE Performance Data',
    url: 'https://www.usmle.org/performance-data',
    use: 'Taxas de aprovação de Step 1, Step 2 CK e Step 3',
  },
  {
    name: 'USMLE Apply for Exams',
    url: 'https://www.usmle.org/apply-exams',
    use: 'Taxas e registro via FSMB para IMGs',
  },
  {
    name: 'ECFMG 2027 Pathways',
    url: 'https://ecfmg.org/certification-pathways/',
    use: 'OET Medicine, prazos e validade do Pathway',
  },
  {
    name: 'ECFMG Fees',
    url: 'https://oasis.ecfmg.org/fees/',
    use: 'Taxas de certificação, Pathway e ERAS token',
  },
  {
    name: 'USCIS I-140 FY2026 Q4',
    url: 'https://www.uscis.gov/sites/default/files/document/data/i140_fy2026_q4_v1.xlsx',
    use: 'Aprovações e negativas de EB-1, EB-2, NIW e EB-3',
  },
  {
    name: 'Visa Bulletin / USCIS dezembro 2026',
    url: 'https://www.uscis.gov/green-card/green-card-processes-and-procedures/visa-availability-priority-dates/when-to-file-your-adjustment-of-status-application-for-family-sponsored-or-employment-based-131',
    use: 'Filas de green card aplicáveis a nascidos no Brasil',
  },
  {
    name: 'USCIS Physician NIW',
    url: 'https://www.uscis.gov/green-card/green-card-eligibility/green-card-through-a-physician-national-interest-waiver-niw',
    use: 'Regra dos 5 anos em área carente ou VA',
  },
  {
    name: 'USCIS Policy Manual, Physician NIW',
    url: 'https://www.uscis.gov/policy-manual/volume-6-part-f-chapter-6',
    use: 'Documentos, prazo e o que conta como serviço',
  },
  {
    name: 'Conrad 30',
    url: 'https://www.uscis.gov/working-in-the-united-states/students-and-exchange-visitors/conrad-30-waiver-program',
    use: 'Waiver do J-1 clínico. Autorizado até 19 de março de 2027, sujeito a nova extensão',
  },
  {
    name: 'H-1B registration',
    url: 'https://www.uscis.gov/working-in-the-united-states/temporary-workers/h-1b-specialty-occupations/h-1b-electronic-registration-process',
    use: 'Sorteio, volumes e regra de seleção',
  },
  {
    name: 'ERAS fees 2027',
    url: 'https://students-residents.aamc.org/applying-residencies-eras/publication-chapters/fees-2027-eras-season',
    use: 'US$ 11 por programa até 30; US$ 30 depois disso',
  },
  {
    name: 'NRMP fees',
    url: 'https://www.nrmp.org/intro-to-the-match/match-fees/',
    use: 'Registro de US$ 85 e taxas de ranking',
  },
  {
    name: 'WDOMS UNOESTE Guarujá',
    url: 'https://search.wdoms.org/home/SchoolDetail/F0007454',
    use: 'Nota ECFMG da escola, anos de formatura 2024–Current',
  },
  {
    name: 'Lattes 9669128404645457',
    url: 'https://lattes.cnpq.br/9669128404645457',
    use: 'Currículo público usado no cruzamento acadêmico',
  },
  {
    name: 'ORCID 0000-0002-5352-5551',
    url: 'https://orcid.org/0000-0002-5352-5551',
    use: 'Formação, CET e obras internacionais',
  },
  {
    name: 'Google Scholar JD29gXAAAAAJ',
    url: 'https://scholar.google.com/citations?user=JD29gXAAAAAJ',
    use: '249 citações, índice h 9 e i10 9 em 28/12/2026',
  },
  {
    name: 'MedHub',
    url: 'https://www.medhub.ia.br',
    use: 'Aplicativo clínico de 2026. Entra no plano como produto a medir, não como prova pronta de NIW',
  },
]
