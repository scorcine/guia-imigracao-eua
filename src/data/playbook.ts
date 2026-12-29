export type PlaybookTable = {
  headers: string[]
  rows: string[][]
}

export type PlaybookSection = {
  id: string
  title: string
  lead: string
  facts: string[]
  table?: PlaybookTable
  doThis: string[]
  sources: { label: string; url: string }[]
}

export const playbookIntro = {
  title: 'Dossiê completo do plano',
  lead: 'Esta página junta o que o Match, a ECFMG, o USMLE, o OET, o NRMP e o visto exigem de você. Os números e as regras foram lidos em 28 de dezembro de 2026. No dia de pagar ou protocolar, confira a tela oficial.',
  honesty:
    'O plano-base continua Match 2030, anestesiologia como alvo e medicina interna como plano B. Dado oficial descreve o grupo. Sem Step 1, Step 2, OET, USCE e carta, a taxa de quem já ranqueou não se aplica a você.',
}

export const playbookSections: PlaybookSection[] = [
  {
    id: 'quem',
    title: 'Quem você é neste processo',
    lead: 'A ECFMG classifica IMG pelo local da escola, não pela nacionalidade. Você se formou na UNOESTE, então é IMG.',
    facts: [
      'Nome a usar em todo portal: o do passaporte, letra por letra. Claudio Ramos Oliveira Scorcine.',
      'CRM/SP 265955. Formatura em medicina: 2024. Escola: UNOESTE Guarujá, WDOMS F0007454, nota ECFMG 2024–Current.',
      'CET de anestesiologia SBA, CET 9241, desde 2026. Isso mostra rumo. Não substitui USMLE, USCE nem carta americana.',
      'PhD UNIFESP 2020, 249 citações e h 9 ajudam a contar a história. Não sobem a taxa de anestesiologia e ainda não sustentam NIW.',
      'Inglês informado no plano: intermediário. OET Medicine continua obrigatório mesmo se o inglês melhorar.',
      'Orçamento informado: US$ 15 mil. Isso cobre taxas com pouca folga e deixa USCE e viagem descobertos.',
    ],
    doThis: [
      'Guarde o print do WDOMS com data.',
      'Use o mesmo nome, a mesma data de nascimento e a mesma escola em MyIntealth, FSMB, OET, ERAS e NRMP.',
      'Trate 2027 como ano de conta oficial e Step 1. NIW, green card e passagem ficam fora.',
    ],
    sources: [
      { label: 'WDOMS UNOESTE Guarujá', url: 'https://search.wdoms.org/home/SchoolDetail/F0007454' },
      { label: 'ECFMG Certification', url: 'https://www.ecfmg.org/certification/' },
    ],
  },
  {
    id: 'numeros',
    title: 'Números que o plano usa',
    lead: 'A leitura pessimista usa o piso da especialidade, não a taxa geral do Match.',
    facts: [
      'Match 2026: 11.944 IMGs estrangeiros ativos, 6.733 matches, 56,4%. Quem precisava de visto: 54,4%.',
      'Anestesiologia 2026: 200 programas, 1.865 vagas PGY-1, 243 IMGs estrangeiros ranquearam, 82 fizeram match = 33,7%. Só 4,4% das vagas foram para IMG estrangeiro.',
      'Charting Outcomes 2024: match na especialidade preferida de anestesia para IMG não americano foi 43,3%. Step 2 médio dos aprovados 248, dos não aprovados 245. Publicações médias dos aprovados: 12.',
      'Medicina interna 2026: 3.448 matches de IMG estrangeiro. É o plano B porque a porta é mais larga, não porque seja fácil.',
      'Step 1, IMGs de primeira viagem em 2025: 75% passaram. Na repetição: 54%.',
      'Step 2 CK: mínima 218 desde 1º de julho de 2025. Meta deste plano para anestesia: 255 ou mais.',
      'NIW FY2026: 47,4%, com 101.854 casos pendentes. Não protocolar em 2027.',
    ],
    table: {
      headers: ['Porta', 'Número oficial', 'Leitura para você'],
      rows: [
        ['Match geral, IMG com visto', '54,4% em 2026', 'Não descreve anestesia'],
        ['Anestesia, quem ranqueou', '33,7% em 2026', 'Só vale depois de nota, USCE e carta'],
        ['Vagas de anestesia para IMG estrangeiro', '4,4%', 'A maior parte das vagas não vai para o seu grupo'],
        ['Medicina interna, matches de IMG estrangeiro', '3.448', 'Plano B obrigatório'],
        ['Step 1 primeira tentativa, IMG', '75% em 2025', 'Reprovar derruba para 54%'],
        ['NIW', '47,4% no FY2026', 'Não é chance atual do seu dossiê'],
      ],
    },
    doThis: [
      'Não use 56,4% como chance pessoal.',
      'Monte lista dupla desde já: anestesia ampla e medicina interna de reserva.',
      'Só reavalie Match 2029 se Step 1 passar em 2027, Step 2 ficar em 255 ou mais, houver USCE com carta antes da abertura do ERAS em junho de 2028 e OET aprovado.',
    ],
    sources: [
      { label: 'NRMP Results and Data 2026', url: 'https://www.nrmp.org/match-data/2026/05/results-and-data-2026-main-residency-match/' },
      { label: 'Charting Outcomes IMGs 2024', url: 'https://www.nrmp.org/match-data/2024/08/charting-outcomes-characteristics-of-international-medical-graduates-who-matched-to-their-preferred-specialty-2024-main-residency-match/' },
    ],
  },
  {
    id: 'certificacao',
    title: 'O que a ECFMG exige para certificar',
    lead: 'Sem ECFMG Certification o IMG não entra em residência ACGME, não faz Step 3 e não tira licença plena.',
    facts: [
      'A escola precisa estar no WDOMS com ECFMG Sponsor Note, e o ano de formatura precisa estar nessa nota.',
      'É preciso Application for ECFMG Certification aceita, com diploma final e histórico verificados direto com a UNOESTE.',
      'A escola precisa ter dado pelo menos 4 anos de crédito médico. Crédito transferido tem regra própria.',
      'Exame de ciência médica: Step 1 e Step 2 CK aprovados.',
      'Clínica e comunicação: Pathway aceito e não vencido, com OET Medicine. Step 2 CS antigo só vale para quem já passou nele.',
      'Documento falso ou alterado pode gerar irregular behavior e anotação permanente.',
      'O prazo de 7 anos começa na data da primeira prova aprovada. A ECFMG não avisa quando esse prazo está acabando.',
    ],
    doThis: [
      'Abra MyIntealth e peça a Application for ECFMG Certification depois da conta ativa.',
      'Deixe a UNOESTE confirmar diploma e histórico. Sem isso o status não fecha.',
      'Anote a data do primeiro Pass. Os 7 anos correm a partir dela.',
    ],
    sources: [
      { label: 'ECFMG Certification Overview', url: 'https://www.ecfmg.org/certification/' },
      { label: '2027 Pathways', url: 'https://www.ecfmg.org/certification-pathways/' },
    ],
  },
  {
    id: 'usmle',
    title: 'Regras do USMLE que mudam o calendário',
    lead: 'Step 1 e Step 2 CK podem ser feitos no Brasil, em centro Prometric. Step 3 só nos EUA e territórios.',
    facts: [
      'O IMG aplica Step 1, Step 2 CK e Step 3 no portal da FSMB, não no MyUSMLE.',
      'Na hora de aplicar, você escolhe um período de elegibilidade de 3 meses.',
      'O scheduling permit chega por e-mail. Sem ele, o Prometric não marca a data. A marcação pode não abrir com mais de 6 meses de antecedência.',
      'Remarcar dentro do período é permitido. Mudança nos 45 dias anteriores à prova tem taxa.',
      'Se não puder prestar no período, há uma extensão única de 3 meses contíguos, taxa de US$ 70, pedida até 25 dias depois do fim do período original.',
      'Se não prestar no período original nem no estendido, é preciso nova aplicação e nova taxa. Taxa não volta e não transfere.',
      'Limite: 4 tentativas por Step, inclusive incompletas. Acima disso, você fica inelegível para qualquer Step.',
      'O mesmo Step não pode ser feito mais de 3 vezes em 12 meses. A quarta tentativa exige 12 meses desde a primeira e 6 meses desde a última.',
      'Step aprovado não se repete, salvo para cumprir prazo de licensing board.',
      'Leve o passaporte. Nome diferente do cadastro impede a prova.',
    ],
    table: {
      headers: ['Prova', 'Onde', 'Resultado', 'Meta deste plano'],
      rows: [
        ['Step 1', 'Prometric, inclusive Brasil', 'Passou ou não passou', 'Passar na primeira tentativa em 2027'],
        ['Step 2 CK', 'Prometric, inclusive Brasil', 'Nota. Mínima 218', '255 ou mais'],
        ['Step 3', 'Só EUA e territórios', 'Nota. Mínima 200', 'Depois da certificação, em geral na residência'],
      ],
    },
    doThis: [
      'Não pague a prova no primeiro dia de estudo.',
      'Marque Step 1 só com dois NBME e o caderno oficial coerentes.',
      'Se o simulado não sustentar, adie o período. Reprovar custa mais do que esperar.',
    ],
    sources: [
      { label: 'USMLE Eligibility', url: 'https://www.usmle.org/bulletin-information/eligibility' },
      { label: 'USMLE Applying and Scheduling', url: 'https://www.usmle.org/bulletin-information/applying-scheduling' },
      { label: 'FSMB USMLE FAQ', url: 'https://www.fsmb.org/usmle/usmle-faq' },
    ],
  },
  {
    id: 'oet-pathway',
    title: 'OET, Pathway 1 e validade',
    lead: 'Com CRM sem supervisão válido em algum momento desde 1º de janeiro de 2022, o caminho usual é o Pathway 1. Quem se encaixa nele deve usá-lo.',
    facts: [
      'OET Medicine: 350 em Listening, Reading e Speaking, e 300 em Writing, na mesma aplicação. Inglês nativo não dispensa.',
      'Se uma parte falhar, refaça as quatro. Não há limite de tentativas, só de vaga.',
      'Resultado costuma sair em cerca de 10 dias úteis. Com MyIntealth ID na inscrição, o Pass vai à ECFMG.',
      'A ECFMG não usa a validade geral de 2 anos do OET. Cada temporada de Pathway tem data mínima própria. No 2027 Pathways, o OET precisava ter sido feito em ou depois de 1º de janeiro de 2025. No seu ciclo, use a regra da temporada que a ECFMG publicar.',
      'O Pathway também entra no prazo de 7 anos: a aplicação precisa ser aceita dentro desse período, contado da primeira prova aprovada.',
      'Pathway 1: licença sem supervisão em ou depois de 1º de janeiro de 2022, sem ação disciplinar. A licença não precisa estar válida hoje.',
      'Licença só de treino ou com supervisão não entra no Pathway 1.',
      'A certidão de good standing precisa ter no máximo 90 dias. O método preferido é o CRM enviar direto para licensure@ecfmg.org.',
      'Esse e-mail não responde candidato.',
      'Depois de começar a aplicação do Pathway, você tem 5 dias para enviar. Se passar, o pedido some.',
      'Taxa do Pathway: US$ 945, cartão, sem reembolso.',
      '2027 Pathways vence em 31 de dezembro de 2029. 2026 Pathways vence em 31 de dezembro de 2028. 2025 Pathways vence em 31 de dezembro de 2027.',
      'Para o Match, o Pathway precisa estar aceito e não vencido no prazo da Rank Order List.',
      'Revalidação só pelos Pathways 1 ou 6.',
    ],
    doThis: [
      'Não aplique ao Pathway anos antes do Match que você realmente vai disputar.',
      'Para o Match 2030, use a temporada de Pathway daquele ciclo, com o prazo oficial da época.',
      'Peça a certidão do CRM perto da aplicação, não um ano antes.',
      'Informe o MyIntealth ID no OET.',
    ],
    sources: [
      { label: 'Pathway 1', url: 'https://www.ecfmg.org/certification-pathways/pathway-1.html' },
      { label: 'Expiração dos Pathways', url: 'https://www.ecfmg.org/certification-pathways/expiration.html' },
      { label: 'OET e Pathways', url: 'https://ecfmg.org/certification-pathways/oet.html' },
    ],
  },
  {
    id: 'estudo',
    title: 'Estudo: o que precisa estar feito',
    lead: 'O detalhe de material e quantidade está no Guia de estudos. Aqui fica o mínimo que o calendário exige.',
    facts: [
      'USMLE: 20 a 25 horas por semana enquanto CET, plantão e aula continuarem.',
      'Inglês geral: 2 horas por semana. Medicina em inglês: 3 horas por semana.',
      'Step 1: First Aid, Pathoma, Sketchy, UWorld 3.600+ questões, 4 a 5 NBME, 119 questões oficiais.',
      'Step 2 CK: UWorld 4.250+ questões, 4 a 5 NBME, CMS só da matéria fraca, 120 questões oficiais. Meta 255 ou mais.',
      'OET: 9 simulados oficiais gratuitos, 2 cartas e 3 speakings por semana.',
      'UWorld só se ativa no primeiro dia de questão. O prazo conta da ativação.',
    ],
    doThis: [
      'Siga a ordem de compra do Guia de estudos.',
      'Proteja o horário. Se a média de 4 semanas ficar abaixo de 20 horas de USMLE, corte plantão ou aula.',
      'Não marque prova pela ansiedade.',
    ],
    sources: [
      { label: 'UWorld Step 1', url: 'https://medical.uworld.com/usmle/usmle-step-1/' },
      { label: 'NBME Self-Assessments', url: 'https://www.nbme.org/examinees/self-assessments' },
      { label: 'USMLE sample materials', url: 'https://www.usmle.org/prepare-your-exam' },
    ],
  },
  {
    id: 'usce',
    title: 'USCE, visto B-1 e carta',
    lead: 'Você já se formou em 2024. Observership e elective não são a mesma coisa, e o visto de visitante não cobre qualquer estágio.',
    facts: [
      'USCE é experiência clínica nos EUA. Sem ela, anestesiologia fica ainda mais fechada. Hoje: zero mês.',
      'O Foreign Affairs Manual, 9 FAM 402.2-5(F)(3), admite médico em B-1 para observar prática americana, sem remuneração dos EUA e sem cuidado de paciente.',
      'Elective clerkship em B-1 vale para estudante de medicina estrangeira, no internato da graduação. Não vale para quem já se formou.',
      'Para você, o caminho coerente com o B-1 é observership: observar, sem examinar paciente, sem prontuário e sem ordem clínica.',
      'Hands-on depois da formatura não cabe no B-1. Não aceite “externship com paciente” como se fosse turismo médico.',
      'Leve carta do serviço, prova de que você paga a própria estadia e passagem de volta. O oficial de imigração pode perguntar o objetivo.',
      'Meta: 2 meses de USCE e 3 ou 4 cartas, com pelo menos uma de anestesia americana se o alvo continuar essa área.',
      'Carta em PDF no seu e-mail não substitui o envio oficial pelo ERAS.',
    ],
    doThis: [
      'Depois do Step 1, liste observerships de anestesia e de medicina interna que aceitam IMG formado.',
      'Confirme por escrito: observership, valor, horário, ausência de cuidado de paciente e se haverá carta.',
      'Só compre passagem depois dessa confirmação.',
      'No último dia, peça a carta e o prazo de envio ao ERAS.',
    ],
    sources: [
      { label: '9 FAM 402.2 B visas', url: 'https://fam.state.gov/fam/09FAM/09FAM040202.html' },
    ],
  },
  {
    id: 'eras',
    title: 'ERAS: o que entra no dossiê',
    lead: 'ERAS é o sistema de aplicação. No ciclo 2027, a temporada abriu em 4 de junho de 2026, o token de IMG saiu em 24 e 25 de junho, o envio começou em 2 de setembro e os programas passaram a ler em 23 de setembro. No seu ciclo, use o mesmo desenho com as datas que a AAMC publicar.',
    facts: [
      'O Dean’s Office do IMG é a ECFMG. Token de outra escola não serve. Token só vale uma vez e só na temporada atual.',
      'Registrar no ERAS não registra no NRMP. Os dois são obrigatórios.',
      'Taxa do token lida neste site: US$ 185. Transcript USMLE: US$ 70.',
      'ERAS 2027: US$ 11 por programa até 30 e US$ 30 a partir do 31º, por especialidade. Cem programas passam de US$ 2.400.',
      'O dossiê leva CV americano de até 2 páginas, personal statement, foto, notas, cartas e experiências.',
      'Anestesia e medicina interna pedem personal statements separados.',
      'AAMC publica worksheet da temporada. Preencha offline antes de abrir o MyERAS.',
      'Programa que sai do ERAS depois da aplicação não gera reembolso. Confirme participação antes de pagar lista longa.',
    ],
    table: {
      headers: ['Peça', 'Regra prática'],
      rows: [
        ['CV', 'Inglês, ordem inversa, no máximo 2 páginas. Lattes inteiro não entra.'],
        ['Personal statement', 'Um texto por especialidade. Sem “I have always dreamed”. Sem MedHub sem número.'],
        ['Foto', 'Fundo claro, roupa profissional, rosto nítido. A foto vai no ERAS, não no corpo do CV.'],
        ['Cartas', '3 ou 4. Pelo menos uma americana. O autor envia pelo ERAS.'],
        ['Notas', 'USMLE transcript pedido à ECFMG/FSMB pelo fluxo do ERAS.'],
        ['Lista', 'Anestesia ampla e medicina interna de reserva. Lista curta de anestesia é erro.'],
      ],
    },
    doThis: [
      'Feche CV, dois personal statements, foto e lista antes de junho do ano da aplicação.',
      'Peça o token no MyIntealth quando a ECFMG abrir a temporada.',
      'Envie cedo. Programa começa a ler em setembro.',
    ],
    sources: [
      { label: 'ERAS timeline IMG 2027', url: 'https://students-residents.aamc.org/eras-tools-and-worksheets-residency-applicants/2027-eras-residency-timeline-international-medical-graduates-img' },
      { label: 'ERAS fees 2027', url: 'https://students-residents.aamc.org/applying-residencies-eras/publication-chapters/fees-2027-eras-season' },
    ],
  },
  {
    id: 'nrmp',
    title: 'NRMP, ranking, Match Week e SOAP',
    lead: 'O ciclo 2027 serve de molde. No seu ciclo, troque o ano e use o calendário que o NRMP publicar.',
    facts: [
      'Registro 2027: abriu em 15 de setembro de 2026. Prazo padrão: 29 de janeiro de 2027. Depois disso, taxa extra de US$ 50.',
      'Registro padrão: US$ 85. Inclui até 20 códigos na lista principal e até 20 nas listas suplementares somadas.',
      'Cada código acima de 20 custa US$ 30, até 300 ranks. Lista com 100 a 150 ranks tem taxa extra de US$ 50.',
      'Ranking 2027: abriu em 1º de fevereiro. Certificação da lista: 3 de março, 21h ET. Nesse mesmo prazo o IMG precisa estar elegível perante a ECFMG.',
      'Match Week 2027: status em 15 de março, 10h ET. SOAP começa no mesmo dia. Match Day: 19 de março, 12h ET.',
      'Ranqueie por preferência real, só programa onde você trabalharia e que patrocina o visto que você pode ter.',
      'Lista certificada não se corrige depois para tirar taxa extra.',
      'Match ou oferta SOAP aceita cria compromisso vinculante. Só o NRMP libera, por waiver ou deferral. O compromisso cobre os primeiros 45 dias.',
      'Quem dá match em medicina interna cumpre medicina interna. Recusar por orgulho e ficar sem vaga é o pior desfecho.',
    ],
    table: {
      headers: ['Marco 2027', 'Data oficial', 'O que você faz no seu ciclo'],
      rows: [
        ['ERAS abre', '4 de junho de 2026', 'Montar dossiê antes da abertura'],
        ['Token IMG', '24 e 25 de junho de 2026', 'Pedir token no MyIntealth'],
        ['Envio ERAS', '2 de setembro de 2026', 'Enviar cedo'],
        ['Programas leem', '23 de setembro de 2026', 'Dossiê já completo'],
        ['NRMP abre', '15 de setembro de 2026', 'Registrar e pagar US$ 85'],
        ['Prazo padrão NRMP', '29 de janeiro de 2027', 'Não deixar para a taxa extra'],
        ['Ranking abre', '1º de fevereiro de 2027', 'Montar lista dupla'],
        ['Lista certificada', '3 de março de 2027', 'ECFMG e Pathway prontos'],
        ['Status do Match', '15 de março de 2027', 'Se não houver vaga, SOAP no mesmo dia'],
        ['Match Day', '19 de março de 2027', 'Ler programa, cidade e início'],
      ],
    },
    doThis: [
      'Registre NRMP e ERAS. Um não substitui o outro.',
      'No SOAP, só aplique a vaga para a qual o R3 disser que você é elegível.',
      'No SOAP, medicina interna e áreas permeáveis pesam mais do que insistir só em anestesia.',
    ],
    sources: [
      { label: 'NRMP 2027 applicant calendar', url: 'https://www.nrmp.org/match-calendars/main-residency-applicants/' },
      { label: 'NRMP fees', url: 'https://www.nrmp.org/intro-to-the-match/match-fees/' },
    ],
  },
  {
    id: 'entrevista',
    title: 'Entrevista e o que o programa vai medir',
    lead: 'Convite de IMG estrangeiro em anestesia é raro. Cada convite precisa de resposta rápida e de inglês estável.',
    facts: [
      'O programa mede nota, tentativa, YOG, USCE, carta, visto e comunicação.',
      'Em 2030 você terá 6 anos de formado. Atraso longo piora o filtro de YOG.',
      'Prepare 60 segundos de apresentação, um caso difícil, por que aquela especialidade, por que aquele programa, e a pergunta sobre J-1.',
      'Pergunte o que o programa disse sobre visto. J-1 é o cenário-base. H-1B só vale se vier por escrito.',
      'Anote data, entrevistador e o que foi prometido. Isso entra no ranking.',
    ],
    doThis: [
      'A partir de 2028, faça uma entrevista simulada por semana.',
      'Responda convite em poucas horas.',
      'Não ranqueie programa que não patrocina visto.',
    ],
    sources: [
      { label: 'NRMP applicant calendar', url: 'https://www.nrmp.org/match-calendars/main-residency-applicants/' },
    ],
  },
  {
    id: 'j1',
    title: 'J-1 clínico, Statement of Need e chegada',
    lead: 'A ECFMG é a patrocinadora exclusiva de médico J-1 em treino clínico. Você não abre o J-1 sozinho.',
    facts: [
      'O programa indica um Training Program Liaison. Essa pessoa abre o perfil da vaga. Você aceita o appointment.',
      'Requisitos: Step 1 e Step 2 CK, ECFMG Certification, contrato ou oferta, inglês, e Statement of Need.',
      'Taxas lidas: patrocínio US$ 370 e SEVIS US$ 220, mais taxa consular e seguro.',
      'Statement of Need sai do Ministério da Saúde do país de cidadania ou da última residência permanente. No seu caso, Brasil.',
      'A carta segue o texto do 22 CFR 62.27, em papel oficial, endereçada à Intealth, com selo, assinatura datada e a especialidade exata da residência.',
      'O Ministério envia direto: envelope lacrado, ou PDF de e-mail oficial para MoH@intealth.org. Cópia enviada por você não vale.',
      'Depois do J-1, o país de origem do Statement of Need não muda.',
      'J-1 clínico traz a regra 212(e): 2 anos no país de origem antes de certos vistos e do green card, salvo waiver.',
      'Leve ao consulado: passaporte válido, DS-2019, DS-160, foto, prova de fundos e carta do programa.',
      'A residência começa em julho. Chegue antes.',
    ],
    doThis: [
      'Só comece o visto depois do match.',
      'Peça o Statement of Need cedo. O patrocínio leva semanas.',
      'Se o match for medicina interna, a carta é de medicina interna.',
      'Contrate o seguro J-1 válido desde o início do programa.',
    ],
    sources: [
      { label: 'EVSP ECFMG', url: 'https://www.ecfmg.org/evsp/' },
      { label: 'EVSP general requirements', url: 'https://www.ecfmg.org/evsp/applying-general.html' },
      { label: '22 CFR 62.27', url: 'https://www.ecfr.gov/current/title-22/section-62.27' },
    ],
  },
  {
    id: 'depois',
    title: 'Depois da residência: licença, waiver e green card',
    lead: 'Residência não é green card. J-1 não vira status permanente sozinho.',
    facts: [
      'Step 3 em geral entra na residência. Alguns programas pedem Step 3 antes, sobretudo em H-1B.',
      'Licença estadual pede ECFMG Certification, provas e as regras daquele board. Prazo para completar os Steps varia por estado.',
      'Se o visto for J-1, o waiver mais usado é o Conrad 30: até 30 vagas por estado, em área carente. Em dezembro de 2026 a autorização ia até 19 de março de 2027 e depende de nova extensão.',
      'NIW médico: 5 anos em tempo integral em HPSA, MUA, MUP ou VA. Tempo em J-1 não conta.',
      'PERM depende de oferta permanente do empregador. A taxa alta do I-140 não mede a chance de receber a oferta.',
      'Em dezembro de 2026, EB-2 para o Brasil estava em 1º de abril de 2025 na data final. I-140 aprovado não entrega o green card no mesmo mês.',
      'Janela realista de green card neste plano: depois da residência, em geral 2034 a 2038.',
    ],
    doThis: [
      'Ainda na residência, se o visto for J-1, liste estados e vagas de waiver.',
      'Não protocole NIW em 2027.',
      'Acompanhe o Visa Bulletin só quando houver petição real.',
    ],
    sources: [
      { label: 'USCIS Physician NIW', url: 'https://www.uscis.gov/green-card/green-card-eligibility/green-card-through-a-physician-national-interest-waiver-niw' },
      { label: 'Conrad 30', url: 'https://www.uscis.gov/working-in-the-united-states/students-and-exchange-visitors/conrad-30-waiver-program' },
      { label: 'Visa Bulletin dezembro 2026', url: 'https://www.uscis.gov/green-card/green-card-processes-and-procedures/visa-availability-priority-dates/when-to-file-your-adjustment-of-status-application-for-family-sponsored-or-employment-based-131' },
    ],
  },
  {
    id: 'falhas',
    title: 'Se algo falhar, o que muda',
    lead: 'O plano só continua honesto se cada falha mudar o calendário.',
    facts: [
      'Step 1 reprovado em 2027: Match 2029 sai. 2030 só permanece se a repetição passar cedo em 2028.',
      'Step 1 reprovado de novo: o ciclo vai para 2031 e o YOG piora.',
      'Step 2 entre 218 e 249: anestesia fica ainda mais estreita. A lista de medicina interna cresce.',
      'Step 2 em 255 ou mais, sem USCE: a nota sozinha não abre a lista.',
      'OET com uma parte abaixo do mínimo: refazer as quatro. Sem OET não há Pathway.',
      'Pathway vencido no prazo da lista: você sai do Match daquele ano.',
      'Sem USCE até o fim de 2028: não envie ERAS de anestesia como se o dossiê estivesse completo.',
      'Sem match: SOAP no mesmo dia. No ciclo seguinte, mude nota, carta ou especialidade. Repetir o mesmo dossiê fraco não muda a taxa.',
      'Orçamento em US$ 15 mil: taxas e parte do material cabem. USCE com folga não cabe.',
    ],
    doThis: [
      'Escreva a falha e a nova data no mesmo dia.',
      'Não compre passagem para compensar prova atrasada.',
      'Não protocole green card para compensar Match fraco.',
    ],
    sources: [
      { label: 'USMLE eligibility e tentativas', url: 'https://www.usmle.org/bulletin-information/eligibility' },
      { label: 'NRMP Match Week', url: 'https://www.nrmp.org/match-calendars/main-residency-applicants/' },
    ],
  },
  {
    id: 'dinheiro',
    title: 'Dinheiro: o que já está somado e o que ainda falta cotar',
    lead: 'A página Custos tem as taxas oficiais e o material com preço conferido. Aqui fica o mapa do orçamento.',
    facts: [
      'Taxas oficiais listadas até o J-1: US$ 5.575, sem ERAS por programa e sem OET.',
      'ERAS para 100 programas: US$ 2.430. Total oficial estimado nessa lista: US$ 8.005.',
      'OET fora dos EUA: AU$ 587, valor lido neste site.',
      'Material com preço conferido: US$ 2.293. Pathoma, livros de inglês, USCE, passagem, moradia, seguro e meses com menos plantão ainda entram.',
      'Faixa de trabalho deste plano: US$ 25 mil a US$ 40 mil.',
      'NRMP: US$ 85 no prazo, US$ 30 por rank acima de 20, US$ 50 se a lista tiver 100 a 150 ranks.',
      'Extensão de elegibilidade USMLE: US$ 70. Remarcação tardia no Prometric tem taxa própria.',
    ],
    doThis: [
      'Monte a planilha com data de cada pagamento.',
      'Não corte NBME nem USCE para caber em US$ 15 mil.',
      'Só compre passagem de observership depois de Step 1 e de vaga por escrito.',
    ],
    sources: [
      { label: 'ECFMG fees', url: 'https://oasis.ecfmg.org/fees/' },
      { label: 'NRMP fees', url: 'https://www.nrmp.org/intro-to-the-match/match-fees/' },
    ],
  },
  {
    id: 'contatos',
    title: 'Portais e contatos oficiais',
    lead: 'Use estes endereços. Página não oficial não decide taxa, prazo nem elegibilidade.',
    facts: [
      'WDOMS: search.wdoms.org, escola F0007454.',
      'ECFMG / MyIntealth: ecfmg.org.',
      'FSMB USMLE: fsmb.org, portal USMLE.',
      'Prometric: prometric.com, depois do scheduling permit.',
      'NBME: nbme.org, self-assessments.',
      'OET: oet.com. Informe o MyIntealth ID.',
      'ERAS: aamc.org. Token pelo MyIntealth.',
      'NRMP R3: nrmp.org.',
      'Statement of Need eletrônico: MoH@intealth.org, só pelo Ministério.',
      'Good standing do Pathway: licensure@ecfmg.org, só pela autoridade, não por você.',
      'Visto: travel.state.gov e o consulado. DS-160 antes da entrevista.',
    ],
    doThis: [
      'Salve esses endereços na pasta Rota EUA 2027.',
      'Não pague intermediário para “acelerar” ECFMG, FSMB ou NRMP.',
      'Guarde PDF de cada taxa, permit, score e e-mail oficial.',
    ],
    sources: [
      { label: 'ECFMG', url: 'https://www.ecfmg.org/' },
      { label: 'USMLE', url: 'https://www.usmle.org/' },
      { label: 'NRMP', url: 'https://www.nrmp.org/' },
      { label: 'OET', url: 'https://oet.com/' },
    ],
  },
]
