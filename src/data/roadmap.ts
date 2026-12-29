export const objective = {
  title: 'Objetivo deste plano',
  goal: 'Entrar numa residência americana, de preferência anestesiologia, com medicina interna como plano B, e só depois buscar green card.',
  base: 'Match 2030, residência em julho de 2030, visto J-1.',
  stretch: 'Match 2029 só se Step 1 passar em 2027, Step 2 CK ficar em 255 ou mais, houver USCE com carta antes da abertura do ERAS em junho de 2028 e o OET estiver aprovado.',
  notNow: 'NIW, EB-1A e O-1 ficam fora do calendário de 2027. Protocolar agora, só com Lattes e um aplicativo brasileiro, aumenta a chance de negativa e não libera a clínica.',
}

export const gates = [
  {
    n: 1,
    name: 'Escola elegível',
    plain: 'A faculdade precisa aparecer no WDOMS com nota da ECFMG.',
    status: 'A UNOESTE Guarujá, F0007454, tem nota para formados de 2024 em diante. Falta guardar o print oficial.',
  },
  {
    n: 2,
    name: 'Conta e certificação iniciadas',
    plain: 'MyIntealth aberto e Application for ECFMG Certification aceita. Sem isso a FSMB não libera o Step 1.',
    status: 'Ainda não feito.',
  },
  {
    n: 3,
    name: 'Step 1 aprovado',
    plain: 'Prova de ciências básicas. Resultado: passou ou não passou.',
    status: 'Ainda não prestado. Sem aprovação em 2027, o Match 2029 sai do calendário.',
  },
  {
    n: 4,
    name: 'Step 2 CK com nota útil',
    plain: 'Prova clínica com nota. Passar com 218 não basta para anestesiologia.',
    status: 'Ainda sem nota. Meta pessimista: 255 ou mais.',
  },
  {
    n: 5,
    name: 'OET Medicine e Pathway',
    plain: 'Inglês clínico nas quatro partes, na mesma aplicação, e Pathway aceito pela ECFMG.',
    status: 'OET pendente. Com CRM, o caminho usual é o Pathway 1.',
  },
  {
    n: 6,
    name: 'USCE e cartas americanas',
    plain: 'Experiência clínica nos EUA e cartas de médicos de lá.',
    status: 'Zero meses. Sem isso o ERAS de anestesia fica fraco.',
  },
  {
    n: 7,
    name: 'ERAS, NRMP e Match',
    plain: 'Aplicação aos programas, ranking e resultado da vaga.',
    status: 'Plano-base: 2029–2030, com lista dupla.',
  },
  {
    n: 8,
    name: 'Visto e início da residência',
    plain: 'J-1 com DS-2019, entrevista consular e chegada antes de julho.',
    status: 'Só depois do Match.',
  },
  {
    n: 9,
    name: 'Green card',
    plain: 'Waiver se o visto for J-1, depois NIW médico, PERM ou outra via de trabalho.',
    status: 'Depois da residência. Janela realista: 2034 a 2038.',
  },
]

export const first30Days = [
  {
    when: 'Dias 1 a 3',
    title: 'Montar a pasta oficial',
    actions: [
      'Abrir https://search.wdoms.org/home/SchoolDetail/F0007454, conferir a nota ECFMG 2024–Current e salvar print com data.',
      'Separar passaporte válido, diploma de medicina, histórico escolar final e certidão de regularidade do CRM/SP 265955.',
      'Criar uma pasta única, em nuvem, com esses PDFs. Tudo o que a ECFMG pedir sai daqui.',
    ],
  },
  {
    when: 'Dias 4 a 10',
    title: 'Abrir MyIntealth e pedir a certificação',
    actions: [
      'Criar a conta em MyIntealth com o nome exatamente igual ao do passaporte.',
      'Pagar e enviar a Application for ECFMG Certification. A taxa de conta listada neste site é US$ 110; a Application for Certification, US$ 580. Confirme o valor no dia do pagamento.',
      'Enviar diploma e histórico para verificação. Acompanhe o status até Accepted. Sem esse aceite a FSMB não libera a prova.',
    ],
  },
  {
    when: 'Dias 11 a 17',
    title: 'Abrir a FSMB e alinhar o currículo',
    actions: [
      'Criar conta no portal USMLE da FSMB com o MyIntealth ID. Se o sistema não achar o cadastro, haverá taxa de US$ 75 e verificação de identidade com passaporte.',
      'Conferir se nome, data de nascimento e escola batem com o MyIntealth. Divergência trava o Step 1.',
      'Atualizar Lattes, ORCID e Scholar: CET 9241, docência UNOESTE e UNIMES, e as obras que hoje estão só em um registro.',
    ],
  },
  {
    when: 'Dias 18 a 30',
    title: 'Travar o calendário de estudo',
    actions: [
      'Fazer 40 questões de Step 1, em dois blocos de 20, só para medir o ponto de partida. Não marque a prova ainda.',
      'Fazer o diagnóstico de inglês com um simulado oficial curto de OET Medicine. Sem isso o plano de inglês fica no escuro.',
      'Escrever a semana real: CET, plantão, aula, 20 a 25 horas de USMLE, 2 horas de inglês geral e 3 horas de medicina em inglês.',
      'Montar a planilha de custo: taxas, UWorld, NBME, livros, OET, USCE, passagem e meses com menos plantão. US$ 15 mil não cobre esse conjunto.',
      'Confirme que o CRM/SP 265955 está regular. A certidão de good standing do Pathway 1 vale 90 dias: peça só perto da aplicação do Pathway, não em janeiro de 2027.',
    ],
  },
]

export const weekTemplate = [
  { block: 'Estudo USMLE', hours: '20 a 25 horas', note: 'Mínimo pessimista se CET, plantão e aula continuarem. Abaixo disso o Step 1 em 2027 fica improvável.' },
  { block: 'Questões', hours: '4 sessões', note: 'No início, 80 a 120 questões por semana. No último mês, 200 ou mais.' },
  { block: 'Revisão de erro', hours: 'todo dia de estudo', note: 'O percentual do banco sobe sem a revisão. A prova cobra o erro repetido.' },
  { block: 'Inglês geral', hours: '2 horas', note: 'Gramática fraca, 3 episódios da BBC e 3 falas gravadas. Sem isso o OET e a entrevista travam.' },
  { block: 'Medicina em inglês', hours: '3 horas', note: 'Duas unidades do livro clínico, 5 notas SOAP, 3 casos orais e listening clínico. O OET não se resolve na véspera.' },
  { block: 'CET, plantão e aula', hours: 'o que já existe', note: 'Esses blocos continuam. Eles não podem comer o horário de estudo. Se comerem, corte plantão ou aula, não o USMLE.' },
  { block: 'Currículo e MedHub', hours: '2 horas', note: 'Uma atualização de registro ou uma métrica do app. Isso não substitui questão.' },
]

export const yearPlan = [
  {
    year: '2027',
    title: 'Abrir as portas e passar no Step 1',
    result: 'No fim de 2027: contas oficiais abertas, Step 1 aprovado ou o calendário já atrasado, MedHub com números, orçamento real.',
    months: [
      {
        period: 'Janeiro',
        doThis: 'Execute os 30 dias acima. Não comece por NIW, tradução juramentada em massa nem compra de passagem.',
      },
      {
        period: 'Fevereiro a abril',
        doThis: 'Estudo de base do Step 1: First Aid, Pathoma, Sketchy e UWorld em modo tutor, 80 a 120 questões por semana. Um simulado NBME só depois de cobrir o conteúdo. Em paralelo: 2 horas de inglês geral e 3 horas de medicina em inglês.',
      },
      {
        period: 'Maio a julho',
        doThis: 'UWorld em modo timed. Simulado NBME a cada 2 ou 3 semanas. Marque a prova só quando dois NBME seguidos estiverem com folga acima do corte projetado e o Free 120 confirmar.',
      },
      {
        period: 'Agosto',
        doThis: 'Prestar o Step 1. Se o simulado não sustentar, adie. Reprovar custa tempo e derruba a taxa de aprovação na repetição para 54%.',
      },
      {
        period: 'Setembro a dezembro',
        doThis: 'Começar Step 2 CK. Manter inglês clínico. Publicar ou submeter um produto de perioperatório, vias aéreas, segurança ou uso medido do MedHub.',
      },
    ],
  },
  {
    year: '2028',
    title: 'Nota, inglês e experiência americana',
    result: 'No fim de 2028: Step 2 com nota, OET aprovado e USCE com carta. O Pathway entra só na temporada do Match que você for disputar.',
    months: [
      {
        period: 'Janeiro a março',
        doThis: 'Fechar Step 2 CK. Meta 255 ou mais. Empatar com 248 não é margem segura. Prestar OET depois de simulados com os quatro mínimos.',
      },
      {
        period: 'Abril a junho',
        doThis: 'Passar no OET e liberar o resultado para a ECFMG com o MyIntealth ID. Não aplique ao Pathway anos antes do Match. A certidão do CRM vale 90 dias e entra só na temporada do ciclo que você for disputar.',
      },
      {
        period: 'Julho a dezembro',
        doThis: 'Fazer observership com avaliação escrita. Você já se formou em 2024: no B-1 o caminho coerente é observar, sem cuidado de paciente. Peça a carta no último dia, por escrito, com prazo. Se a USCE e a carta não existirem antes de junho de 2028, o Match 2029 sai. Se as quatro condições existirem antes dessa abertura, o ERAS do Match 2029 é em junho a setembro de 2028.',
      },
    ],
  },
  {
    year: '2029',
    title: 'Aplicar sem ilusão de lista curta',
    result: 'ERAS enviado, entrevistas feitas, ranking duplo protocolado.',
    months: [
      {
        period: 'Janeiro a maio',
        doThis: 'Se o Match 2029 ainda estiver vivo, esta é a temporada de entrevistas e ranking daquele ciclo. Se qualquer condição faltou, o ciclo é 2030: feche o dossiê, as cartas e a lista dupla. Não force 2029 com dossiê incompleto.',
      },
      {
        period: 'Junho a setembro',
        doThis: 'No plano-base, envie o ERAS do Match 2030: CV americano, personal statement, foto, USMLE transcript e cartas. Aplique amplo em anestesia e inclua medicina interna. A maior parte dos programas de anestesia não entrevista IMG estrangeiro.',
      },
      {
        period: 'Outubro a dezembro',
        doThis: 'Entrevistas em inglês. Anote o que cada programa disse sobre visto. J-1 é o cenário-base. H-1B só se o programa oferecer por escrito. Registre o NRMP: ERAS e NRMP são sistemas diferentes.',
      },
    ],
  },
  {
    year: '2030',
    title: 'Match, visto e começo da residência',
    result: 'Vaga definida ou plano de novo ciclo. Se houver match, DS-2019 e chegada antes de julho.',
    months: [
      {
        period: 'Janeiro a fevereiro',
        doThis: 'Montar a Rank Order List com anestesiologia e medicina interna. Certificar a lista no NRMP no prazo.',
      },
      {
        period: 'Março',
        doThis: 'Resultado do Match. Se não houver vaga, o SOAP começa no mesmo dia. Sem vaga, o próximo ciclo precisa de nota, carta nova ou especialidade mais permeável. Repetir a mesma aplicação fraca não muda a taxa.',
      },
      {
        period: 'Abril a julho',
        doThis: 'DS-2019, entrevista consular, exames e mudança. A residência começa em julho. Green card continua fora desta etapa.',
      },
    ],
  },
]

export const blockersHowTo = [
  {
    problem: 'Step 1 ainda não aprovado',
    why: 'Sem Step 1 a FSMB e a ECFMG não avançam o restante do ciclo. Reprovar atrasa um ano e a repetição é mais dura.',
    steps: [
      'Espere a Application for ECFMG Certification ficar Accepted no MyIntealth.',
      'Entre na FSMB, passe no identity match e envie a aplicação do Step 1. Reserve pelo menos duas semanas até o scheduling permit.',
      'Estude 20 a 25 horas por semana, com questões e revisão de erro.',
      'Marque a data só com dois NBME e o Free 120 coerentes.',
      'Preste a prova. Guarde o score report.',
    ],
    doneWhen: 'Score report de Step 1 com resultado Pass.',
  },
  {
    problem: 'Step 2 CK ainda sem nota',
    why: 'É a nota que os programas mais usam. Em anestesiologia, 248 foi a média dos aprovados e 245 a dos não aprovados.',
    steps: [
      'Comece o Step 2 logo depois do Step 1, sem intervalo longo.',
      'Treine blocos timed de 20 questões, 150 a 200 por semana, e resistência, porque a prova é longa.',
      'Faça NBME mensal e depois quinzenal.',
      'Só marque quando a nota projetada estiver estável em 255 ou mais, não apenas acima de 218.',
    ],
    doneWhen: 'Score report de Step 2 CK com 255 ou mais. Abaixo disso, o plano B de medicina interna fica ainda mais necessário.',
  },
  {
    problem: 'OET Medicine pendente',
    why: 'A ECFMG exige as quatro partes na mesma aplicação. Inglês fluente não dispensa a prova.',
    steps: [
      'Estude o formato: carta de encaminhamento, role-play e listening clínico.',
      'Faça um simulado completo. Só pague a prova oficial depois dos quatro mínimos no simulado.',
      'Na inscrição, informe o MyIntealth ID para o resultado ir à ECFMG.',
      'Se uma parte falhar, refaça as quatro.',
    ],
    doneWhen: '350 em Listening, Reading e Speaking, e 300 em Writing, na mesma data, liberados para a ECFMG.',
  },
  {
    problem: 'Sem USCE e sem carta americana',
    why: 'Programa americano quer ver você em serviço de lá. Carta brasileira, mesmo boa, não substitui essa observação.',
    steps: [
      'Depois do Step 1, liste observerships de anestesia e de medicina interna que aceitam médico já formado.',
      'Escreva um e-mail curto em inglês: quem você é, CRM, CET, datas e o que pode fazer no serviço. Confirme por escrito que não haverá cuidado de paciente.',
      'Prefira 4 a 8 semanas com avaliação a vários estágios de uma semana sem carta.',
      'No último dia, peça a LoR e confirme se o autor vai subir a carta no ERAS.',
    ],
    doneWhen: 'Pelo menos 2 meses de USCE e uma carta americana da especialidade-alvo ou do plano B.',
  },
  {
    problem: 'CET e USMLE disputam o mesmo calendário',
    why: 'O CET mostra rumo. Ele não substitui residência americana. Se o estudo ficar com as horas que sobram, o Step 1 atrasa.',
    steps: [
      'Coloque o estudo primeiro na semana, com horário fixo.',
      'Meça, por 4 semanas, quantas horas reais de questão você cumpriu.',
      'Se a média ficar abaixo de 20 horas, reduza plantão ou aula. Não reduza o bloco de prova.',
      'Não abandone o CET sem necessidade. Só não deixe o CET definir o calendário do Match.',
    ],
    doneWhen: 'Quatro semanas seguidas com 20 horas ou mais de estudo cumpridas.',
  },
  {
    problem: 'Orçamento curto para USCE, viagem e material',
    why: 'As taxas oficiais cabem em poucos milhares de dólares. USCE, passagem, UWorld, NBME e meses com menos plantão costumam passar de US$ 15 mil.',
    steps: [
      'Some taxas oficiais, material, OET, USCE, passagem, seguro e 2 a 3 meses com renda menor.',
      'Trate US$ 25 mil a US$ 40 mil como faixa de trabalho.',
      'Não corte simulado NBME nem USCE para caber no orçamento. Corte gasto que não muda nota nem carta.',
      'Só compre passagem de USCE depois de Step 1 e de vaga confirmada por escrito.',
    ],
    doneWhen: 'Planilha com valor total, reserva e data de cada pagamento.',
  },
  {
    problem: 'Currículo desalinhado e produção parada em 2022',
    why: 'O Match e a USCIS comparam registros. Obra só no ORCID, CET só na biografia e artigo antigo enfraquecem a história.',
    steps: [
      'Inclua o CET 9241 no Lattes, em Formação e em Atuação.',
      'Inclua a docência da UNOESTE e da UNIMES no ORCID.',
      'Passe as obras que estão só no ORCID para o Lattes.',
      'Em 2027–2028, produza um trabalho clínico atual. Resumo antigo de exercício não resolve esse buraco.',
    ],
    doneWhen: 'Os três registros contam a mesma formação, e existe pelo menos um produto clínico de 2027 ou 2028.',
  },
  {
    problem: 'MedHub ainda sem prova de uso',
    why: 'Aplicativo educacional brasileiro, sem usuário auditável, não sustenta NIW nem personal statement de impacto.',
    steps: [
      'Meça usuários ativos, retenção, instituições, incidentes e qualquer desfecho.',
      'Guarde método e período. Depoimento sem amostra não entra no dossiê.',
      'Se houver uso real, descreva o número. Se não houver, deixe o app fora da petição.',
      'Não protocole NIW em 2027 com base no MedHub.',
    ],
    doneWhen: 'Planilha mensal com métricas e data. Sem número, o app permanece projeto.',
  },
]

export const ifThen = [
  {
    if: 'O Step 1 não passar em 2027',
    then: 'O Match 2029 sai. O plano-base continua 2030 só se a repetição passar cedo em 2028. Se a repetição também falhar, o ciclo vai para 2031 e o YOG piora.',
  },
  {
    if: 'O Step 2 ficar entre 218 e 249',
    then: 'Anestesiologia fica ainda mais estreita. Aumente a lista de medicina interna e não trate 248 como nota segura.',
  },
  {
    if: 'O Step 2 ficar em 255 ou mais, com USCE e OET',
    then: 'Aí sim reavalie o Match 2029. Sem carta americana, a nota sozinha não abre a lista.',
  },
  {
    if: 'Não houver USCE até o fim de 2028',
    then: 'Não envie ERAS de anestesia como se o dossiê estivesse completo. Adie o ciclo ou aplique com expectativa baixa e plano B largo.',
  },
  {
    if: 'O orçamento continuar em US$ 15 mil',
    then: 'Dá para pagar taxas e parte do material. Não dá para fazer USCE com folga. Sem USCE, o Match de anestesia piora.',
  },
  {
    if: 'Alguém sugerir protocolar NIW agora',
    then: 'Recuse o atalho. A taxa oficial está em 47,4%, há 101.854 casos pendentes, e o seu dossiê ainda não mostra interesse nacional americano.',
  },
]
