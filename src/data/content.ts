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
    timeline: 'Plano-base: cerca de 42 meses, até julho de 2030. Match 2029 só com provas, OET e USCE no prazo.',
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
    how: [
      'Abra https://search.wdoms.org/home/SchoolDetail/F0007454.',
      'Confira o nome da escola, o campus Guarujá e a nota ECFMG 2024–Current.',
      'Salve print e PDF com a data. Guarde na mesma pasta do diploma.',
    ],
    doneWhen: 'Print oficial salvo, com data, na pasta de documentos.',
    track: 'base',
  },
  {
    id: 't02',
    phase: 'Base',
    monthLabel: 'Jan 2027',
    title: 'Abrir MyIntealth e o portal FSMB',
    detail:
      'Desde janeiro de 2026 o IMG registra Step 1, Step 2 CK e Step 3 no FSMB. A certificação continua com a ECFMG. A Application for ECFMG Certification precisa estar aceita antes da primeira prova.',
    how: [
      'Crie a conta MyIntealth com o nome igual ao do passaporte.',
      'Envie a Application for ECFMG Certification e os documentos da escola. Espere o status Accepted.',
      'Crie a conta FSMB com o MyIntealth ID. Se o sistema não achar o cadastro, conclua a verificação de identidade.',
      'Confira se nome, nascimento e escola batem nos dois portais.',
    ],
    doneWhen: 'MyIntealth com certificação aceita e FSMB apta a receber a aplicação do Step 1.',
    track: 'clinica',
  },
  {
    id: 't03',
    phase: 'Base',
    monthLabel: 'Jan 2027',
    title: 'Alinhar Lattes, ORCID e Scholar',
    detail:
      'Inclua o CET 9241, a docência da UNOESTE e da UNIMES, e as obras que hoje estão só em um dos registros. O CV americano sai dessa versão única.',
    how: [
      'No Lattes, lance o CET em Formação e em Atuação, e troque as áreas para Medicina e Anestesiologia.',
      'No ORCID, inclua a docência atual e as obras que faltam.',
      'No Scholar, atualize o vínculo para incluir o CET.',
      'Passe para o Lattes as obras que hoje estão só no ORCID.',
    ],
    doneWhen: 'Os três registros contam a mesma formação, o mesmo CET e a mesma docência.',
    track: 'ambos',
  },
  {
    id: 't04',
    phase: 'Base',
    monthLabel: 'Jan 2027',
    title: 'Fixar anestesiologia como alvo e medicina interna como plano B',
    detail:
      'Em 2026, 82 IMGs estrangeiros entraram em anestesia PGY-1, 4,4% das vagas. Medicina interna teve 3.448 matches de IMG estrangeiro. Sem plano B, o risco de ficar sem vaga sobe.',
    how: [
      'Escreva as duas especialidades no diagnóstico deste site e não mude o alvo a cada semana.',
      'Monte duas listas de programas: anestesia ampla e medicina interna de reserva.',
      'Na USCE, busque carta de anestesia e, se possível, uma de clínica médica.',
      'No ranking final, as duas especialidades entram na mesma lista.',
    ],
    doneWhen: 'Alvo e plano B escritos, com lista preliminar de programas das duas áreas.',
    track: 'clinica',
  },
  {
    id: 't05',
    phase: 'Base',
    monthLabel: 'Jan–Mar 2027',
    title: 'Montar orçamento realista',
    detail:
      'Taxas oficiais, UWorld, NBME, OET, USCE, passagem e meses com menos plantão. US$ 15 mil é curto. Trate US$ 25 mil a US$ 40 mil como faixa de trabalho.',
    how: [
      'Copie as taxas da página Custos e some UWorld, NBME, livros e OET.',
      'Peça orçamento de pelo menos duas USCE, com taxa, moradia e passagem.',
      'Inclua 2 a 3 meses com menos plantão durante o estudo e a viagem.',
      'Separe o que já existe do que ainda falta juntar. Não compre passagem antes do Step 1 e da vaga de USCE por escrito.',
    ],
    doneWhen: 'Planilha com total, reserva e data de cada pagamento.',
    track: 'base',
  },
  {
    id: 't06',
    phase: 'Estudo',
    monthLabel: 'Fev–Ago 2027',
    title: 'Preparar e prestar o Step 1',
    detail:
      'Meta: aprovação na primeira tentativa. Em 2025, 75% dos IMGs de primeira viagem passaram; na repetição, 54%. CET, plantão e docência não podem comer o bloco de estudo.',
    how: [
      'Só aplique na FSMB depois da certificação aceita no MyIntealth.',
      'Estude 20 a 25 horas por semana com First Aid, Pathoma, Sketchy e UWorld. Meta: 3.600+ questões.',
      'Faça 4 a 5 NBME, a cada 2 ou 3 semanas no terço final, e as 119 questões oficiais antes de marcar.',
      'Mantenha 2 horas de inglês geral e 3 horas de medicina em inglês na mesma semana.',
      'Se o simulado não sustentar, adie. Reprovar custa mais do que esperar um mês.',
    ],
    doneWhen: 'Score report de Step 1 com resultado Pass.',
    track: 'clinica',
  },
  {
    id: 't07',
    phase: 'Pesquisa',
    monthLabel: 'Mar 2027',
    title: 'Medir o MedHub com números auditáveis',
    detail:
      'Registre usuários ativos, retenção, instituições, incidentes e qualquer desfecho. Sem isso o app não entra em NIW nem em personal statement como impacto.',
    how: [
      'Defina o que conta como usuário ativo e meça todo mês, no mesmo dia.',
      'Registre retenção em 7 e 30 dias, instituições e incidentes.',
      'Guarde método, período e planilha. Depoimento sem amostra fica de fora.',
      'Se o número for baixo, descreva o app como projeto. Não protocole NIW com base nele.',
    ],
    doneWhen: 'Planilha mensal com métricas, método e data.',
    track: 'pesquisa',
  },
  {
    id: 't08',
    phase: 'Estudo',
    monthLabel: 'Set 2027–Mar 2028',
    title: 'Preparar o Step 2 CK para 255 ou mais',
    detail:
      'A mínima é 218. Em anestesiologia, a média dos IMGs aprovados foi 248 e a dos não aprovados 245. Empatar com 248 não é margem segura.',
    how: [
      'Comece logo depois do Step 1, com UWorld Step 2 em blocos timed.',
      'Revise ética, qualidade, bioestatística e sistemas de saúde toda semana.',
      'Faça NBME mensal e depois quinzenal. Treine a prova longa, porque o cansaço derruba nota.',
      'Marque só com nota projetada estável em 255 ou mais.',
    ],
    doneWhen: 'Score report de Step 2 CK com 255 ou mais. Abaixo disso, o plano B ganha peso.',
    track: 'clinica',
  },
  {
    id: 't09',
    phase: 'Inglês',
    monthLabel: 'Jan–Abr 2028',
    title: 'OET Medicine',
    detail:
      'Mínimos: 350 em Listening, Reading e Speaking, e 300 em Writing, na mesma aplicação. Sem isso não há Pathway nem Match.',
    how: [
      'Treine carta de encaminhamento, speaking gravado e listening clínico por 6 a 10 semanas.',
      'Faça um simulado completo. Só pague a prova oficial depois dos quatro mínimos.',
      'Na inscrição, informe o MyIntealth ID para o resultado ir à ECFMG.',
      'Se uma parte falhar, refaça as quatro na mesma aplicação.',
    ],
    doneWhen: 'Resultado OET com os quatro mínimos, liberado para a ECFMG.',
    track: 'clinica',
  },
  {
    id: 't10',
    phase: 'Clínica',
    monthLabel: '2028',
    title: 'Fazer USCE com carta, de preferência em anestesia',
    detail:
      'Você se formou em 2024. No B-1, o caminho coerente é observership com avaliação. Carta americana da especialidade pesa mais do que mês sem feedback. Sem isso o ERAS de anestesia fica fraco.',
    how: [
      'Depois do Step 1, liste observerships que aceitam médico já formado e escreva um e-mail curto em inglês.',
      'Prefira 4 a 8 semanas com avaliação a vários estágios curtos sem carta.',
      'Leve CV americano, vacinas e o que o serviço pedir. Confirme por escrito: observership, sem cuidado de paciente, e se haverá carta.',
      'No último dia, peça a carta e o prazo de envio ao ERAS.',
    ],
    doneWhen: 'Pelo menos 2 meses de USCE e uma carta americana utilizável no ERAS.',
    track: 'clinica',
  },
  {
    id: 't11',
    phase: 'Pesquisa',
    monthLabel: '2027–2028',
    title: 'Publicar um produto clínico atual',
    detail:
      'O último artigo completo do Lattes é de 2022. Um trabalho de perioperatório, vias aéreas, segurança ou uso do MedHub vale mais do que mais um resumo antigo de exercício.',
    how: [
      'Escolha um eixo só: perioperatório, vias aéreas, segurança do paciente ou uso medido do MedHub.',
      'Escreva com método, dado e limite. Sem número, o texto não entra como impacto.',
      'Submeta a periódico ou congresso com comprovante. Atualize Lattes, ORCID e Scholar no mesmo mês.',
    ],
    doneWhen: 'Produto de 2027 ou 2028 submetido ou publicado, com comprovante nos três registros.',
    track: 'pesquisa',
  },
  {
    id: 't12',
    phase: 'Aplicação',
    monthLabel: 'Jun–Set 2029',
    title: 'ERAS do Match 2030, se o ciclo atrasar',
    detail:
      'O Match 2029 só permanece se Step 1 passar em 2027, Step 2 ficar em 255+, houver USCE com carta antes da abertura do ERAS em junho de 2028 e OET aprovado. Caso contrário, o plano-base é 2030.',
    how: [
      'Confira se as quatro condições do Match 2029 existiam antes de junho de 2028. Se faltar uma, o ciclo é 2030.',
      'Monte CV americano, personal statement, foto e peça o USMLE transcript.',
      'Confirme que cada autor de carta vai enviar pelo ERAS.',
      'Aplique amplo em anestesia e inclua medicina interna na mesma temporada.',
    ],
    doneWhen: 'ERAS enviado, com cartas e transcript, nas duas especialidades.',
    track: 'clinica',
  },
  {
    id: 't13',
    phase: 'Aplicação',
    monthLabel: 'Set 2029–Mar 2030',
    title: 'Match 2030 com lista dupla',
    detail:
      'Ranqueie anestesiologia e o plano B. Em anestesia, aplique amplo e aceite que a maior parte dos programas não entrevista IMG estrangeiro.',
    how: [
      'Registre-se no NRMP. ERAS e NRMP são sistemas diferentes.',
      'Faça as entrevistas em inglês e anote o que cada programa disse sobre visto.',
      'Ordene a Rank Order List com anestesia primeiro e medicina interna em seguida, só com programas onde você trabalharia.',
      'Certifique a lista no prazo do NRMP.',
    ],
    doneWhen: 'Lista de ranking certificada no NRMP, com as duas especialidades.',
    track: 'clinica',
  },
  {
    id: 't14',
    phase: 'Visto',
    monthLabel: 'Abr–Jun 2030',
    title: 'DS-2019 e entrevista consular',
    detail:
      'O cenário-base é J-1. H-1B em anestesiologia é exceção. Prepare diploma, histórico, CET e prova de fundos.',
    how: [
      'Depois do Match, acompanhe a emissão do DS-2019 pela ECFMG se o visto for J-1.',
      'Pague as taxas consulares, preencha o DS-160 e marque a entrevista.',
      'Leve passaporte, DS-2019, diploma, histórico, carta do programa e prova de fundos.',
      'Se o programa oferecer H-1B, peça isso por escrito e confirme a exigência de Step 3.',
    ],
    doneWhen: 'Visto no passaporte e data de chegada antes do início da residência.',
    track: 'clinica',
  },
  {
    id: 't15',
    phase: 'Green card',
    monthLabel: '2029–2031',
    title: 'Só protocolar NIW se o MedHub ou a pesquisa tiverem impacto americano',
    detail:
      'A taxa do NIW no FY2026 foi 47,4%, com 101.854 casos pendentes. Protocolar cedo, só com Lattes e um app brasileiro, aumenta a chance de negativa.',
    how: [
      'Não protocole em 2027.',
      'Junte métricas do MedHub, produto clínico atual e cartas independentes.',
      'Escreva o proposed endeavor só quando houver uso, desfecho ou relevância americana verificável.',
      'Se isso não existir, deixe o NIW para depois da residência.',
    ],
    doneWhen: 'Dossiê com impacto verificável, ou decisão explícita de adiar o NIW.',
    track: 'pesquisa',
  },
  {
    id: 't16',
    phase: 'Green card',
    monthLabel: 'Após a residência',
    title: 'Waiver, H-1B clínico e I-140',
    detail:
      'Se o visto for J-1, planeje Conrad 30 com antecedência. Depois escolha NIW médico de 5 anos, PERM do empregador ou NIW Dhanasar. A fila EB-2 continua depois do I-140.',
    how: [
      'Ainda na residência, se o visto for J-1, liste estados e vagas de waiver. O Conrad 30 depende de reautorização.',
      'Depois da licença, escolha: 5 anos em área carente para NIW médico, PERM do empregador, ou NIW comum se houver interesse nacional.',
      'Acompanhe o Visa Bulletin. I-140 aprovado não entrega o green card no mesmo mês.',
    ],
    doneWhen: 'Via de green card escolhida com empregador ou contrato, depois da residência.',
    track: 'clinica',
  },
]

export const studyBuyOrder = [
  {
    when: 'Agora, janeiro de 2027',
    items: [
      'First Aid for the USMLE Step 1, edição 2026 ou 2027',
      'Pathoma, assinatura com o livro',
      'Sketchy Medical, plano de 12 meses',
      'English Grammar in Use, só se o diagnóstico de inglês mostrar falha de gramática',
      'Professional English in Use Medicine',
    ],
  },
  {
    when: 'Quando o estudo de Step 1 começar de verdade',
    items: [
      'UWorld Step 1, 360 dias. Ative só no primeiro dia de questão.',
      'NBME CBSSA: compre o primeiro simulado depois de cobrir o conteúdo, não na primeira semana.',
    ],
  },
  {
    when: 'Depois do Pass no Step 1',
    items: [
      'UWorld Step 2 CK, 360 dias',
      'NBME CCSSA',
      'Oxford English for Careers Medicine 2, depois de fechar o Medicine 1',
    ],
  },
  {
    when: 'Nas 6 a 10 semanas do OET',
    items: [
      'Os 9 simulados oficiais gratuitos',
      'OET Trainer Medicine só se o gratuito não bastar',
    ],
  },
]

export const studyFees = [
  { item: 'First Aid for the USMLE Step 1 2026, lista', usd: 65, note: 'McGraw Hill / VitalSource. Confira a edição 2027 se já estiver à venda.' },
  { item: 'UWorld Step 1, 360 dias', usd: 579, note: 'UWorld. O plano de 180 dias custa US$ 519.' },
  { item: 'UWorld Step 2 CK, 360 dias', usd: 579, note: 'UWorld' },
  { item: 'NBME CBSSA, 5 simulados de Step 1', usd: 310, note: 'NBME, a partir de US$ 62 cada' },
  { item: 'NBME CCSSA, 5 simulados de Step 2', usd: 310, note: 'NBME, a partir de US$ 62 cada' },
  { item: 'Sketchy Medical All Access, 12 meses', usd: 450, note: 'Sketchy, US$ 449,99 lidos na página oficial' },
]

export const studyKits = [
  {
    exam: 'Step 1',
    when: 'Fevereiro a agosto de 2027',
    buy: 'Compre o essencial agora. Ative o UWorld só quando for começar as questões: o prazo conta a partir da ativação.',
    items: [
      {
        name: 'First Aid for the USMLE Step 1',
        qty: '1 livro, edição 2026 ou 2027',
        amount: '864 páginas na edição 2026',
        how: 'Use como mapa, não como romance. Leia o sistema da semana e anote o que o UWorld cobrar. Uma volta completa e uma revisão dos erros bastam.',
      },
      {
        name: 'UWorld Step 1',
        qty: '1 assinatura de 360 dias',
        amount: '3.600+ questões. Plano de 360 dias: US$ 579, com 3 simulados. O de 180 dias custa US$ 519 e rende menos.',
        how: 'Faça o banco inteiro uma vez. Revise todas as explicações, inclusive das questões certas. Segunda volta só das erradas e das marcadas. Meta: 100% do banco antes da prova.',
      },
      {
        name: 'Pathoma',
        qty: '1 assinatura + o livro',
        amount: '19 capítulos, cerca de 35 horas de vídeo, livro de 218 páginas',
        how: 'Assista aos 19 capítulos uma vez. Reveja os capítulos 1 a 3 na reta final. Patologia pesa muito no Step 1.',
      },
      {
        name: 'Sketchy Microbiology e Pharmacology',
        qty: '1 assinatura dos dois',
        amount: 'Cerca de 100 vídeos de micro e cerca de 100 de fármaco',
        how: '4 a 6 vídeos por semana. Não tente zerar Sketchy e UWorld no mesmo dia. Micro e fármaco esquecem rápido: revise o vídeo no dia seguinte com 10 questões.',
      },
      {
        name: 'NBME CBSSA',
        qty: '4 a 5 simulados, dos 7 disponíveis',
        amount: '200 questões por simulado. Preço a partir de US$ 62 cada.',
        how: 'O primeiro só depois de cobrir o conteúdo. Depois, um a cada 2 ou 3 semanas. Os dois últimos precisam mostrar folga acima do corte. Step 1 hoje é aprovado ou reprovado; o NBME estima a chance de passar.',
      },
      {
        name: 'Questões oficiais da USMLE',
        qty: '1 caderno gratuito',
        amount: '119 questões de Step 1, atualizadas em abril de 2026, mais o tutorial interativo',
        how: 'Faça na última semana, no formato da prova. Não substitui NBME.',
      },
    ],
  },
  {
    exam: 'Step 2 CK',
    when: 'Setembro de 2027 a março de 2028',
    buy: 'Só ative o UWorld de Step 2 depois do Pass no Step 1. Não estude as duas provas no mesmo banco.',
    items: [
      {
        name: 'UWorld Step 2 CK',
        qty: '1 assinatura de 360 dias',
        amount: '4.250+ questões. Plano de 360 dias: US$ 579.',
        how: 'Banco inteiro uma vez, em blocos timed de 20 questões. Segunda volta das erradas. Meta de nota: 255 ou mais. Percentual alto no UWorld não substitui NBME.',
      },
      {
        name: 'NBME CCSSA',
        qty: '4 a 5 simulados, dos 7 disponíveis',
        amount: '200 questões por simulado. Preço a partir de US$ 62 cada.',
        how: 'Um por mês no início, depois a cada 15 dias. Marque a prova só com nota projetada estável em 255 ou mais.',
      },
      {
        name: 'CMS forms',
        qty: 'Só das matérias fracas',
        amount: '50 questões por formulário, cerca de US$ 21 cada',
        how: 'Use para tapar buraco de clínica, cirurgia, pediatria, GO, psiquiatria ou emergência. Não compre a coleção inteira no escuro.',
      },
      {
        name: 'Questões oficiais Step 2 CK',
        qty: '1 caderno gratuito',
        amount: '120 questões em 3 blocos de 40, mais o tutorial interativo',
        how: 'Faça na última semana, cronometrado.',
      },
      {
        name: 'Caderno próprio ou First Aid for Step 2 CK',
        qty: '1 caderno',
        amount: 'Algoritmos de conduta, ética e bioestatística',
        how: 'Anote o que o UWorld repetir. Step 2 cobra conduta, não só diagnóstico.',
      },
    ],
  },
  {
    exam: 'OET Medicine',
    when: '6 a 10 semanas, em 2028',
    buy: 'Comece pelos simulados gratuitos. Só compre livro se o gratuito não bastar.',
    items: [
      {
        name: 'Simulados oficiais OET Medicine',
        qty: '9 gratuitos',
        amount: '5 no papel e 4 no computador. Listening e Reading têm 42 questões cada. Writing: 1 carta em 45 minutos. Speaking: 2 role-plays de 5 minutos.',
        how: 'Faça um completo a cada 10 dias. Só pague a prova oficial depois de 350, 350, 300 e 350 no simulado.',
      },
      {
        name: 'OET Trainer Medicine',
        qty: '1 livro, se precisar de mais treino',
        amount: '6 provas completas, com áudio e gabarito',
        how: 'Use as provas 3 a 6 como simulado cronometrado. As duas primeiras servem para aprender o formato.',
      },
      {
        name: 'Cartas e speaking',
        qty: '2 cartas e 3 speakings por semana',
        amount: 'Cerca de 16 cartas e 24 speakings em 8 semanas',
        how: 'Corrija cada carta. Grave cada speaking. OET não é múltipla escolha.',
      },
    ],
  },
  {
    exam: 'Inglês geral',
    when: 'Contínuo a partir de janeiro de 2027, 2 horas por semana',
    buy: 'O perfil padrão deste plano é inglês intermediário. Comece pelo diagnóstico gratuito. Compre o livro de gramática só se artigo, tempo verbal e preposição ainda falharem.',
    items: [
      {
        name: 'Simulado oficial curto de OET Medicine',
        qty: '1 diagnóstico',
        amount: 'Use um sample oficial da OET para medir leitura, listening e língua',
        how: 'Faça na primeira semana. O resultado diz se o inglês geral ainda trava o OET e o Step 2.',
      },
      {
        name: 'English Grammar in Use, Raymond Murphy',
        qty: '1 livro, 5ª edição, com gabarito',
        amount: '145 unidades. Cada unidade tem explicação e exercício.',
        how: 'Faça 2 unidades por semana só dos pontos fracos: tempos, artigos, preposições, condicionais e voz passiva. Meta: 40 a 50 unidades em 2027. As outras unidades ficam de consulta.',
      },
      {
        name: 'BBC Learning English, 6 Minute English',
        qty: '3 episódios por semana',
        amount: 'Cerca de 6 a 7 minutos cada, com transcrição. Há mais de 350 episódios.',
        how: 'Ouça uma vez sem texto, uma vez com texto, e grave 60 segundos resumindo o episódio.',
      },
      {
        name: 'British Council LearnEnglish',
        qty: '2 lições por semana, nível B1 ou B2',
        amount: 'Lições gratuitas de gramática, listening e vocabulário',
        how: 'Use para tapar o buraco que o diagnóstico mostrou. Um curso longo em paralelo come o horário do USMLE.',
      },
      {
        name: 'Fala gravada',
        qty: '3 gravações de 2 minutos por semana',
        amount: 'Cerca de 12 gravações por mês',
        how: 'Fale de um caso, de um plantão ou do episódio da BBC. Corrija artigo, tempo verbal e hesitação.',
      },
    ],
  },
  {
    exam: 'Medicina em inglês',
    when: 'Contínuo, 3 horas por semana, junto com o USMLE',
    buy: 'O próprio Step 1 e o Step 2 já são medicina em inglês. Some um livro de vocabulário clínico e treino oral. Feche um livro antes de abrir o próximo.',
    items: [
      {
        name: 'First Aid, UWorld, Pathoma e Sketchy',
        qty: 'Os mesmos materiais do Step 1 e do Step 2',
        amount: 'Todo o banco e as explicações estão em inglês',
        how: 'Leia a explicação do UWorld em voz alta. Anote a frase clínica que você não saberia dizer ao paciente ou ao preceptor.',
      },
      {
        name: 'Professional English in Use Medicine',
        qty: '1 livro',
        amount: '60 unidades de 2 páginas: sintomas, exame, exames, tratamento, carta e apresentação',
        how: '2 unidades por semana. Em 30 semanas o livro fecha. É o livro-base de medicina em inglês.',
      },
      {
        name: 'Oxford English for Careers: Medicine 1',
        qty: '1 livro, com áudio se possível',
        amount: '12 unidades, 144 páginas. Comunicação com paciente, medicação, equipe e más notícias.',
        how: '1 unidade a cada 2 semanas. Faça o listening e o speaking da unidade, não só o vocabulário.',
      },
      {
        name: 'Oxford English for Careers: Medicine 2',
        qty: '1 livro, depois do Medicine 1',
        amount: '12 unidades, 144 páginas. Emergência, cirurgia, cardiologia, pneumologia e outros.',
        how: 'Comece em 2028, junto com o Step 2. 1 unidade a cada 2 semanas.',
      },
      {
        name: 'Nota SOAP e apresentação de caso',
        qty: '5 notas SOAP e 3 casos orais por semana',
        amount: 'Caso oral de 8 minutos. A partir de 2028, 1 entrevista simulada por semana.',
        how: 'Use um caso real do CET, sem nome de paciente. Grave a apresentação. Corrija a ordem: identificação, queixa, história, exame, hipótese e conduta.',
      },
      {
        name: 'Anki de frases clínicas',
        qty: '1 baralho próprio',
        amount: '20 cartões novos por dia, revisão de 15 minutos',
        how: 'O cartão é a frase inteira, em inglês, não a palavra solta. Exemplo: The patient reports chest pain radiating to the left arm.',
      },
      {
        name: 'Leitura clínica da especialidade',
        qty: '1 texto por semana',
        amount: 'Guideline, revisão ou tópico de via aérea, anestesia ou segurança perioperatória',
        how: 'Leia em inglês. No fim, escreva 8 linhas: o que muda na conduta. Isso serve para entrevista e para o personal statement.',
      },
    ],
  },
]

export const studyPace = [
  { phase: 'Step 1, meses 1 e 2', questions: '80 a 120 por semana', other: 'First Aid do sistema, Pathoma e 4 a 6 Sketchy' },
  { phase: 'Step 1, meses 3 a 5', questions: '150 a 180 por semana', other: 'UWorld timed, NBME a cada 2 ou 3 semanas' },
  { phase: 'Step 1, último mês', questions: '200 ou mais por semana', other: 'Erradas do UWorld, NBME final e questões oficiais' },
  { phase: 'Step 2 CK', questions: '150 a 200 por semana', other: 'Blocos de 20, ética, bioestatística e NBME' },
  { phase: 'OET', questions: '2 cartas e 3 speakings por semana', other: '1 simulado completo a cada 10 dias' },
  { phase: 'Inglês geral, o ano todo', questions: '3 episódios BBC e 2 unidades de gramática', other: '3 falas gravadas de 2 minutos' },
  { phase: 'Medicina em inglês, o ano todo', questions: '2 unidades do livro clínico', other: '5 notas SOAP, 3 casos orais e 20 cartões Anki por dia' },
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
      '5 dias de estudo, 4 a 5 horas por dia, dentro das 20 a 25 horas semanais com CET, plantão e aula',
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
      'Blocos de 20 questões em modo timed, 150 a 200 questões por semana',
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
      'Professional English in Use Medicine, 60 unidades',
      'Oxford English for Careers Medicine 1 e, em 2028, Medicine 2',
      'English Grammar in Use só nos pontos fracos, 2 unidades por semana',
      'BBC 6 Minute English, 3 episódios por semana',
      'Anki de frases clínicas, 20 cartões novos por dia',
      'Apresentação oral de casos em inglês',
      'Leitura semanal de guideline ou revisão em inglês',
    ],
    weekly: [
      '2 horas de inglês geral e 3 horas de medicina em inglês',
      'Três apresentações de caso de 8 minutos',
      'Uma entrevista simulada por semana a partir de 2028',
      'Escrita de uma nota SOAP por dia útil',
      'Duas unidades do livro clínico e três episódios da BBC',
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
      { id: 'd10b', label: 'Scheduling permit do USMLE e data marcada no Prometric' },
      { id: 'd10c', label: 'Certidão de good standing do CRM, com no máximo 90 dias, na época do Pathway' },
    ],
  },
  {
    group: 'Match',
    items: [
      { id: 'd11', label: 'CV americano, personal statement e foto ERAS' },
      { id: 'd12', label: 'Três ou quatro cartas de recomendação' },
      { id: 'd13', label: 'USMLE transcript para o ERAS' },
      { id: 'd14', label: 'Registro NRMP e lista de ranking' },
      { id: 'd14b', label: 'Carta de aceite do observership, com tipo de estágio e ausência de cuidado de paciente' },
    ],
  },
  {
    group: 'Visto e chegada',
    items: [
      { id: 'd29', label: 'Statement of Need do Ministério da Saúde, enviado direto à Intealth' },
      { id: 'd30', label: 'DS-2019 assinado e comprovante do SEVIS' },
      { id: 'd31', label: 'DS-160, foto consular e agendamento da entrevista' },
      { id: 'd32', label: 'Seguro de saúde J-1 válido desde o início do programa' },
      { id: 'd33', label: 'Contrato ou carta de oferta da residência' },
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
  {
    group: 'Material de estudo',
    items: [
      { id: 'd22', label: 'First Aid Step 1 comprado' },
      { id: 'd23', label: 'Pathoma ativo, com o livro' },
      { id: 'd24', label: 'Sketchy Medical ativo' },
      { id: 'd25', label: 'UWorld Step 1 ativado só no início das questões' },
      { id: 'd26', label: 'Professional English in Use Medicine comprado' },
      { id: 'd27', label: 'Diagnóstico de inglês feito com simulado oficial curto de OET Medicine' },
      { id: 'd28', label: 'Caderno de erro e baralho Anki de frases clínicas abertos' },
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
  { item: 'Patrocínio J-1 da ECFMG', usd: 370, note: 'ECFMG' },
  { item: 'Taxa SEVIS do J-1 inicial', usd: 220, note: 'DHS' },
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
  {
    name: 'UWorld Step 1',
    url: 'https://medical.uworld.com/usmle/usmle-step-1/',
    use: '3.600+ questões. Planos de 180 e 360 dias',
  },
  {
    name: 'UWorld Step 2 CK',
    url: 'https://medical.uworld.com/usmle/usmle-step-2-ck/',
    use: '4.250+ questões. Plano de 360 dias',
  },
  {
    name: 'NBME Self-Assessments',
    url: 'https://www.nbme.org/examinees/self-assessments',
    use: 'CBSSA e CCSSA, 7 formulários, a partir de US$ 62',
  },
  {
    name: 'USMLE sample materials',
    url: 'https://www.usmle.org/prepare-your-exam',
    use: 'Questões oficiais gratuitas de Step 1 e Step 2 CK',
  },
  {
    name: 'OET sample tests Medicine',
    url: 'https://oet.com/ready/sample-tests/oet-test-on-paper/medicine',
    use: 'Simulados oficiais gratuitos de OET Medicine',
  },
  {
    name: 'Sketchy pricing',
    url: 'https://www.sketchy.com/pricing',
    use: 'Planos Sketchy Medical All Access',
  },
  {
    name: 'ECFMG Certification Overview',
    url: 'https://www.ecfmg.org/certification/',
    use: 'Requisitos de escola, diploma, provas, Pathway e prazo de 7 anos',
  },
  {
    name: 'ECFMG Pathway 1',
    url: 'https://www.ecfmg.org/certification-pathways/pathway-1.html',
    use: 'Licença desde 2022, certidão de 90 dias e taxa de US$ 945',
  },
  {
    name: 'ECFMG Pathways expiration',
    url: 'https://www.ecfmg.org/certification-pathways/expiration.html',
    use: '2027 Pathways vence em 31 de dezembro de 2029',
  },
  {
    name: 'USMLE eligibility',
    url: 'https://www.usmle.org/bulletin-information/eligibility',
    use: '4 tentativas por Step, 3 em 12 meses, período de 3 meses',
  },
  {
    name: 'NRMP 2027 applicant calendar',
    url: 'https://www.nrmp.org/match-calendars/main-residency-applicants/',
    use: 'Registro, ranking, Match Week e SOAP do ciclo 2027',
  },
  {
    name: 'ERAS timeline IMG 2027',
    url: 'https://students-residents.aamc.org/eras-tools-and-worksheets-residency-applicants/2027-eras-residency-timeline-international-medical-graduates-img',
    use: 'Abertura, token, envio e leitura pelos programas',
  },
  {
    name: 'ECFMG EVSP',
    url: 'https://www.ecfmg.org/evsp/',
    use: 'Patrocínio J-1 clínico e documentos do Statement of Need',
  },
  {
    name: '9 FAM 402.2 B visas',
    url: 'https://fam.state.gov/fam/09FAM/09FAM040202.html',
    use: 'Médico em B-1 pode observar, sem remuneração americana e sem cuidado de paciente',
  },
  {
    name: 'FREIDA',
    url: 'https://freida.ama-assn.org/',
    use: 'Diretório de programas. Confirme no site de cada programa se há patrocínio J-1',
  },
]
