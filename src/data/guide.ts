export type GuideStep = {
  id: string
  n: number
  phase: string
  when: string
  title: string
  why: string
  need: string[]
  actions: string[]
  doneWhen: string
  mistakes: string[]
  cost: string
}

export const guideIntro = {
  title: 'Guia passo a passo',
  lead: 'Este é o caminho completo, na ordem. Faça um passo só depois de fechar o anterior, salvo quando o próprio passo disser o contrário. O objetivo continua o mesmo: residência americana, de preferência anestesiologia, com medicina interna como plano B, Match 2030 no cenário-base.',
  rule: 'Não comece por visto, NIW, passagem nem tradução em massa. Comece por pasta, conta oficial e estudo.',
  honesty:
    'Taxa e prazo mudam. No dia de pagar, confira o valor na tela oficial. O caminho abaixo é o que você executa. Ele não substitui a decisão da ECFMG, do programa, do consulado ou da USCIS.',
}

export const guideSteps: GuideStep[] = [
  {
    id: 'g01',
    n: 1,
    phase: 'Base',
    when: 'Agora, em janeiro de 2027',
    title: 'Fixar o objetivo e o que fica de fora',
    why: 'Sem objetivo único, o calendário se espalha entre CET, NIW, aplicativo e prova. O Match só anda quando a prova anda.',
    need: ['Este site aberto', 'Uma folha com o objetivo escrito'],
    actions: [
      'Escreva: residência americana. Alvo: anestesiologia. Plano B: medicina interna. Ciclo-base: Match 2030.',
      'Escreva o que não entra em 2027: NIW, EB-1A, O-1, green card e compra de passagem.',
      'Escreva as quatro condições do Match 2029: Step 1 aprovado em 2027, Step 2 CK com 255 ou mais, USCE com carta antes da abertura do ERAS em junho de 2028 e OET aprovado. Se faltar uma, o ciclo é 2030.',
      'Aceite o piso duro: em 2026, 82 de 243 médicos formados fora dos EUA que ranquearam anestesia fizeram match. Sem prova, estágio e carta, esse número não se aplica a você.',
    ],
    doneWhen: 'Objetivo, plano B, ciclo-base e lista do que fica de fora estão escritos e visíveis na mesa de estudo.',
    mistakes: [
      'Tratar o doutorado, as 249 citações ou o MedHub como substituto de USMLE.',
      'Mudar de especialidade a cada semana.',
    ],
    cost: 'Nenhum.',
  },
  {
    id: 'g02',
    n: 2,
    phase: 'Base',
    when: 'Dias 1 a 3',
    title: 'Montar a pasta única de documentos',
    why: 'Todo portal pede o mesmo conjunto. Se o nome divergir do passaporte, a conta trava.',
    need: [
      'Passaporte válido',
      'Diploma de medicina',
      'Histórico escolar final',
      'CRM/SP 265955',
      'Foto 3x4 recente',
    ],
    actions: [
      'Crie uma pasta na nuvem chamada Rota EUA 2027.',
      'Salve PDF colorido do passaporte: página da foto, nome, nascimento e validade. O nome usado daqui para frente é o do passaporte, letra por letra.',
      'Salve diploma e histórico no original em português. A ECFMG pede o documento no idioma original e, se não estiver em inglês, tradução palavra por palavra. Você não pode traduzir o próprio documento. A tradução precisa ser de órgão oficial, da faculdade ou de serviço profissional, com assinatura, cargo e declaração de que está correta.',
      'Peça ao CRM certidão de regularidade. Guarde também o número do CRM.',
      'Abra https://search.wdoms.org/home/SchoolDetail/F0007454, confira UNOESTE Guarujá e a nota ECFMG 2024–Current, e salve print com data.',
      'Tire foto colorida, de frente, fundo claro, rosto inteiro, tirada nos últimos 6 meses, arquivo JPG de até 1 MB. Essa foto vai para o MyIntealth.',
      'Anote: escola Universidade do Oeste Paulista, campus Guarujá, ingresso 2019, formatura 2024, código WDOMS F0007454.',
    ],
    doneWhen: 'A pasta tem passaporte, diploma, histórico, CRM, print do WDOMS e foto no padrão acima.',
    mistakes: [
      'Usar nome social ou abreviação diferente do passaporte.',
      'Enviar diploma original pelo correio. A ECFMG pede cópia digital.',
      'Traduzir o diploma sozinho ou com tradutor juramentado que não cumpra o padrão da ECFMG.',
    ],
    cost: 'Certidão do CRM e eventual tradução. A ECFMG cobra US$ 52 por página se ela mesma mandar traduzir um documento que chegou sem tradução aceitável.',
  },
  {
    id: 'g03',
    n: 3,
    phase: 'Base',
    when: 'Dias 4 a 10',
    title: 'Abrir a conta MyIntealth',
    why: 'MyIntealth é o portal da ECFMG. Sem essa conta e sem a identidade verificada, você não pede certificação e não chega ao Step 1.',
    need: ['Foto no padrão', 'Passaporte escaneado', 'Dados da escola', 'Cartão internacional'],
    actions: [
      'Entre em https://www.ecfmg.org e abra o pedido de conta MyIntealth.',
      'Preencha nome, sexo e data de nascimento exatamente como no passaporte. Se divergir, a ECFMG corrige para o passaporte.',
      'Informe a escola, as datas de frequência, a formatura em 2024 e o CRM.',
      'Envie a foto e o passaporte. O pedido salvo e não enviado some em 14 dias.',
      'Pague a taxa de abertura de conta. Neste site ela está em US$ 110 e já inclui a notarização online. Confira o valor na tela.',
      'Espere o aviso para voltar ao MyIntealth. Revise o Intealth Identification Form e libere para a NotaryCam.',
      'Na sessão online com o notário americano, tenha passaporte em mãos, câmera e microfone funcionando. Você tem 6 meses para concluir essa notarização.',
      'Só depois da notarização aceita a conta libera os serviços.',
    ],
    doneWhen: 'Conta MyIntealth ativa, com MyIntealth ID anotado.',
    mistakes: [
      'Começar o pedido e deixar passar 14 dias.',
      'Usar foto antiga, escura ou de corpo inteiro.',
      'Perder o MyIntealth ID. Ele será pedido na FSMB e no OET.',
    ],
    cost: 'US$ 110, valor lido em dezembro de 2026.',
  },
  {
    id: 'g04',
    n: 4,
    phase: 'Base',
    when: 'Logo depois da conta ativa',
    title: 'Pedir a Application for ECFMG Certification',
    why: 'A FSMB só libera Step 1 e Step 2 CK depois que essa aplicação estiver aceita. A escola também precisa confirmar diploma e histórico direto com a ECFMG.',
    need: ['MyIntealth ativo', 'Diploma', 'Histórico', 'Tradução se for enviar você mesmo'],
    actions: [
      'No MyIntealth, abra Services, depois ECFMG Certification, depois Application for ECFMG Certification.',
      'Leia a tela inicial e clique em Begin Application.',
      'Confira identidade, escola, datas e título do diploma. Como você já se formou, siga o fluxo de graduado.',
      'Envie a cópia do diploma final, com data e assinaturas. Não envie avaliação de diploma no lugar do diploma.',
      'Se o diploma não estiver em inglês, anexe a tradução no padrão da ECFMG.',
      'Pague a Application for ECFMG Certification, US$ 580, e a verificação de diploma e histórico, US$ 220. Confira na tela.',
      'A ECFMG pede à UNOESTE a confirmação do diploma e o histórico. Acompanhe o status até Accepted.',
      'Se a escola não responder, cobre a secretaria acadêmica. Sem essa confirmação a aplicação não fecha.',
    ],
    doneWhen: 'Status Accepted no MyIntealth.',
    mistakes: [
      'Tentar marcar Step 1 antes do Accepted.',
      'Informar campus ou ano diferentes do diploma.',
      'Ignorar e-mail da ECFMG pedindo documento.',
    ],
    cost: 'US$ 580 + US$ 220, valores lidos em dezembro de 2026.',
  },
  {
    id: 'g05',
    n: 5,
    phase: 'Provas',
    when: 'Depois do Accepted, ainda em janeiro de 2027',
    title: 'Abrir a FSMB e preparar o Step 1',
    why: 'Desde janeiro de 2026 o médico formado fora dos EUA registra Step 1, Step 2 CK e Step 3 no portal da FSMB. A ECFMG continua dona da certificação.',
    need: ['MyIntealth ID', 'Passaporte', 'Nome idêntico nos dois portais'],
    actions: [
      'Entre no portal USMLE da FSMB e crie a conta com e-mail, usuário e senha.',
      'Informe nome, nascimento e o MyIntealth ID.',
      'Se o sistema não achar o cadastro, complete escola e nomes anteriores. Se ainda falhar, haverá taxa de US$ 75 e verificação com documento e selfie.',
      'Passe no identity match e na checagem de elegibilidade com a ECFMG.',
      'Ainda não pague o Step 1 se o estudo não começou. Deixe a conta pronta.',
      'Quando for aplicar: escolha Step 1, região de prova e período. A taxa lida neste site é US$ 695, mais US$ 210 se a prova for fora de EUA e Canadá.',
      'Reserve pelo menos duas semanas entre o envio e o scheduling permit. Sem o permit você não marca a data no centro Prometric.',
      'Marque a data só quando o passo 7 disser que você está pronto.',
    ],
    doneWhen: 'Conta FSMB ativa e elegível. A aplicação do Step 1 fica para quando o estudo sustentar a data.',
    mistakes: [
      'Nome diferente entre FSMB, MyIntealth e passaporte.',
      'Pagar a prova no primeiro dia de estudo.',
      'Esquecer que Step 1 e Step 2 são aplicações separadas.',
    ],
    cost: 'US$ 0 agora. Step 1 depois: US$ 695 + US$ 210 de taxa regional, valores 2026/2027 lidos neste site.',
  },
  {
    id: 'g06',
    n: 6,
    phase: 'Base',
    when: 'Janeiro de 2027, em paralelo ao estudo',
    title: 'Alinhar currículo e dinheiro',
    why: 'O Match lê CV americano, não o Lattes. O orçamento de US$ 15 mil não cobre estágio, viagem e material.',
    need: ['Lattes', 'ORCID', 'Scholar', 'Planilha'],
    actions: [
      'No Lattes, lance o CET 9241 em Formação e em Atuação. Troque as áreas para Medicina e Anestesiologia.',
      'No ORCID, inclua a docência da UNOESTE e da UNIMES e as obras que faltam.',
      'No Scholar, atualize o vínculo para incluir o CET.',
      'Passe para o Lattes as obras que hoje estão só no ORCID.',
      'Monte a planilha: taxas oficiais, UWorld, NBME, livros, OET, USCE, passagem, seguro e 2 a 3 meses com menos plantão.',
      'Trate US$ 25 mil a US$ 40 mil como faixa de trabalho. Não corte simulado nem estágio para caber em US$ 15 mil.',
      'Comece a medir o MedHub todo mês: usuário ativo, retenção, instituição, incidente. Sem número, o app fica fora de qualquer petição.',
    ],
    doneWhen: 'Os três registros contam a mesma história, e a planilha mostra o total e o que ainda falta juntar.',
    mistakes: [
      'Deixar o CET só na biografia do Lattes.',
      'Comprar passagem de USCE antes do Step 1 e da vaga por escrito.',
    ],
    cost: 'O custo real aparece na planilha. As taxas oficiais sozinhas não descrevem o ciclo.',
  },
  {
    id: 'g07',
    n: 7,
    phase: 'Provas',
    when: 'Fevereiro a agosto de 2027',
    title: 'Estudar e passar no Step 1',
    why: 'Step 1 é a prova de ciências básicas. O resultado é passou ou não passou. Em 2025, 75% dos IMGs de primeira viagem passaram; na repetição, 54%. Reprovar atrasa o ciclo inteiro.',
    need: ['20 a 25 horas por semana', 'First Aid', 'UWorld 360 dias', 'Pathoma', 'Sketchy', '4 a 5 NBME', 'Questões oficiais', '2 horas de inglês geral', '3 horas de medicina em inglês'],
    actions: [
      'Proteja o horário de estudo. CET, plantão e aula continuam, mas não podem comer esse bloco.',
      'Abra o Guia de estudos e siga a ordem de compra. Ative o UWorld só no primeiro dia de questão.',
      'Meses 1 e 2: conteúdo. First Aid como mapa, Pathoma e Sketchy, UWorld em modo tutor, 80 a 120 questões por semana.',
      'Todo dia de estudo: revise o erro, não só o percentual.',
      'Meses 3 a 5: UWorld em modo timed, blocos de 20. Um simulado NBME a cada 2 ou 3 semanas. Meta: banco inteiro, 3.600+ questões.',
      'Último mês: 200 questões ou mais por semana, as 119 questões oficiais e revisão dos erros repetidos.',
      'Em paralelo: 2 horas de inglês geral e 3 horas de medicina em inglês. 2 unidades do livro clínico por semana.',
      'Marque a prova só quando dois NBME seguidos estiverem com folga acima do corte projetado e o Free 120 confirmar o mesmo padrão.',
      'Aplique na FSMB, escolha o período de elegibilidade de 3 meses, espere o permit, marque o Prometric e leve passaporte no dia.',
      'O mesmo Step tem no máximo 4 tentativas, e no máximo 3 em 12 meses. Reprovar não é detalhe: a taxa de repetição do IMG em 2025 foi 54%.',
      'Se não puder prestar no período, há uma extensão única de 3 meses, US$ 70, pedida até 25 dias depois do fim do período original.',
      'Anote a data do primeiro Pass. A ECFMG dá 7 anos, a partir dessa data, para fechar as provas e o Pathway.',
      'Se o simulado não sustentar, adie. Esperar um mês custa menos do que reprovar.',
      'Guarde o score report.',
    ],
    doneWhen: 'Score report de Step 1 com resultado Pass.',
    mistakes: [
      'Marcar a data pela ansiedade, não pelo simulado.',
      'Estudar só vídeo, sem questão.',
      'Deixar o estudo para a hora que sobrar do CET.',
    ],
    cost: 'Material de estudo, à parte. Prova: US$ 695 + US$ 210 se feita no Brasil.',
  },
  {
    id: 'g08',
    n: 8,
    phase: 'Provas',
    when: 'Setembro de 2027 a março de 2028',
    title: 'Tirar 255 ou mais no Step 2 CK',
    why: 'Step 2 CK é a prova clínica com nota. A mínima é 218. Em anestesiologia, a média dos IMGs aprovados foi 248 e a dos não aprovados 245. Empatar com 248 não é margem segura.',
    need: ['Step 1 aprovado', 'UWorld Step 2, 4.250+ questões', '4 a 5 NBME clínicos', '120 questões oficiais'],
    actions: [
      'Comece logo depois do Step 1. Intervalo longo esfria o ritmo.',
      'Faça blocos timed de 20 questões, 150 a 200 questões por semana. Meta: banco inteiro.',
      'Revise toda semana ética, qualidade, bioestatística e sistema de saúde americano.',
      'Treine a prova longa. O cansaço derruba nota no fim.',
      'NBME mensal e, no terço final, quinzenal. Compre CMS só da matéria fraca.',
      'Mantenha 5 notas SOAP e 3 casos orais por semana. Sem isso a nota sobe e a entrevista trava.',
      'Aplique na FSMB ao Step 2 CK. Taxa lida: US$ 695, mais US$ 235 de taxa regional fora de EUA e Canadá.',
      'Marque só com nota projetada estável em 255 ou mais.',
      'Se a nota ficar entre 218 e 249, anestesiologia fica ainda mais estreita. Aumente a lista de medicina interna.',
    ],
    doneWhen: 'Score report de Step 2 CK. Meta: 255 ou mais. Abaixo disso, o plano B vira o centro da aplicação.',
    mistakes: [
      'Achar que passar com 218 basta.',
      'Estudar Step 2 como se fosse Step 1, só decoreba de ciência básica.',
    ],
    cost: 'US$ 695 + US$ 235 se a prova for no Brasil, valores 2026/2027.',
  },
  {
    id: 'g09',
    n: 9,
    phase: 'Inglês',
    when: 'Janeiro a abril de 2028, ou antes se o inglês já estiver estável',
    title: 'Passar no OET Medicine',
    why: 'A ECFMG exige OET Medicine em todos os Pathways. Inglês fluente não dispensa. As quatro partes precisam sair na mesma aplicação.',
    need: ['MyIntealth ID', '6 a 10 semanas de treino', 'Simulado completo'],
    actions: [
      'Treine o formato real: Listening e Reading com 42 questões cada, Writing com 1 carta em 45 minutos, e Speaking com 2 role-plays de 5 minutos.',
      'Use os 9 simulados oficiais gratuitos: 5 no papel e 4 no computador. Um completo a cada 10 dias.',
      'Grave o speaking. Corrija hesitação, artigo e tempo verbal.',
      'Faça um simulado completo. Só pague a prova oficial depois de 350, 350, 300 e 350 no simulado.',
      'Marque OET Medicine em centro, no Brasil há local. Informe o MyIntealth ID na inscrição para o resultado ir à ECFMG.',
      'O resultado costuma sair em cerca de 10 dias úteis.',
      'Se uma parte falhar, refaça as quatro. Não existe aproveitar a parte que passou.',
      'Para o Match 2030, não deixe o OET para o último mês de 2029. Sem OET não há Pathway, e sem Pathway não há Match.',
    ],
    doneWhen: '350 em Listening, Reading e Speaking, e 300 em Writing, na mesma data, liberados para a ECFMG.',
    mistakes: [
      'Tratar OET como prova de múltipla escolha.',
      'Esquecer o MyIntealth ID na inscrição.',
      'Refazer só a parte que falhou.',
    ],
    cost: 'AU$ 587 fora dos EUA, valor lido neste site. Confira no dia da inscrição.',
  },
  {
    id: 'g10',
    n: 10,
    phase: 'Certificação',
    when: 'Depois do OET, no ciclo do Match que você for disputar',
    title: 'Aplicar ao Pathway 1',
    why: 'O Pathway cobre clínica e comunicação. Com CRM válido em algum momento desde 1º de janeiro de 2022, o caminho usual é o Pathway 1. Quem se encaixa nele deve usá-lo.',
    need: [
      'MyIntealth',
      'Application for ECFMG Certification aceita ou pendente de verificação',
      'OET aprovado',
      'Certidão de good standing do CRM',
    ],
    actions: [
      'Confirme: CRM sem supervisão, válido em algum momento desde 1º de janeiro de 2022, sem ação disciplinar. Se isso for verdade, o Pathway é o 1.',
      'Peça ao CRM a Certificate or Letter of Good Standing / Current Professional Status. O método preferido é o CRM enviar direto para a ECFMG. Você não escreve para o e-mail de autoridades; esse canal não responde candidato.',
      'A certidão precisa ter no máximo 90 dias. Peça perto da aplicação, não um ano antes.',
      'Entre na Application for Pathways pelo MyIntealth. Depois de começar, você tem 5 dias para enviar. Se passar, o pedido some.',
      'Declare todas as licenças sem supervisão desde 2022. No seu caso, o CRM/SP.',
      'Pague US$ 945 no cartão. A taxa não volta se a aplicação for recusada ou ficar incompleta.',
      'Acompanhe o status. A ECFMG só decide depois de receber a certidão e a verificação.',
      'O Pathway aceito expira. Não aplique anos antes do Match que você realmente vai disputar. Para o Match 2030, o ciclo certo é o Pathway daquela temporada, com o prazo que a ECFMG publicar.',
    ],
    doneWhen: 'Pathway aceito e OET ligado à aplicação.',
    mistakes: [
      'Escolher outro Pathway se o CRM se encaixa no 1.',
      'Enviar certidão vencida.',
      'Começar a aplicação e não enviar em 5 dias.',
      'Achar que OET sozinho fecha o Pathway.',
    ],
    cost: 'US$ 945, valor lido em dezembro de 2026. Cartão de crédito, não o saldo interno da conta.',
  },
  {
    id: 'g11',
    n: 11,
    phase: 'Clínica',
    when: '2028, depois do Step 1; o ideal é depois do Step 2',
    title: 'Fazer USCE e conseguir carta americana',
    why: 'USCE é experiência clínica nos EUA. Você se formou em 2024. O visto B-1 cobre médico que vai observar, sem remuneração americana e sem cuidado de paciente. Elective com paciente vale para estudante de medicina, não para quem já se formou. Sem USCE o ERAS de anestesia fica fraco.',
    need: ['Step 1 aprovado', 'CV americano rascunho', 'Passaporte', 'Vacinas', 'Dinheiro da viagem'],
    actions: [
      'Liste observerships de anestesia e de medicina interna que aceitam médico formado fora dos EUA.',
      'Escreva um e-mail curto em inglês: nome, CRM, formatura 2024, CET em curso, datas possíveis e o que você pode fazer no serviço. Use o modelo no fim deste guia.',
      'Prefira 4 a 8 semanas com avaliação a vários estágios de uma semana sem carta.',
      'Confirme por escrito: observership, valor, horário, ausência de cuidado de paciente e se haverá carta.',
      'Recuse “externship com paciente” vendido como turismo. Depois da formatura, hands-on não cabe no B-1.',
      'Leve a carta do serviço, prova de que você paga a estadia e passagem de volta. O oficial de imigração pode perguntar o objetivo.',
      'Só compre passagem depois dessa confirmação.',
      'No serviço: chegue no horário, leia o caso da noite anterior, não examine paciente, não mexa no prontuário, não dê ordem, anote o que viu.',
      'No último dia, peça a Letter of Recommendation e o prazo de envio. Carta americana da especialidade pesa mais do que carta brasileira genérica.',
      'Meta: pelo menos 2 meses de USCE e 3 ou 4 cartas, com pelo menos uma de anestesia se o alvo continuar essa área.',
    ],
    doneWhen: 'USCE cumprida e carta americana utilizável no ERAS.',
    mistakes: [
      'Fazer estágio sem pedir carta.',
      'Pagar agência cara sem confirmar o tipo de estágio.',
      'Achar que plantão no Brasil substitui USCE.',
      'Aceitar contato com paciente em visto de visitante depois da formatura.',
    ],
    cost: 'Taxa do serviço, moradia, passagem e seguro. Costuma ser a maior fatia do orçamento.',
  },
  {
    id: 'g12',
    n: 12,
    phase: 'Aplicação',
    when: 'Primeiro semestre de 2029, no plano-base',
    title: 'Montar o dossiê americano',
    why: 'O programa lê CV, personal statement, notas, cartas e foto. Texto genérico some na pilha.',
    need: ['Score reports', 'USCE', 'Cartas combinadas', 'Foto profissional'],
    actions: [
      'CV americano: no máximo 2 páginas, em inglês, ordem inversa. Formação, provas, USCE, CET, plantão, docência, produção com comprovante. Lattes inteiro não entra.',
      'Personal statement de anestesia: por que essa área, o que o CET e o plantão mostraram, o que a USCE confirmou, o que você fará na residência. Não use o MedHub como impacto sem número.',
      'Personal statement de medicina interna: texto separado. Não recicle o de anestesia.',
      'Foto: fundo claro, roupa profissional, rosto nítido.',
      'Peça a cada autor se ele vai enviar a carta pelo ERAS. Carta em PDF no seu e-mail não substitui o envio oficial.',
      'Liste programas: anestesia ampla e medicina interna de reserva. A maior parte dos programas de anestesia não entrevista IMG estrangeiro. Lista curta é erro.',
    ],
    doneWhen: 'CV, dois personal statements, foto e lista de programas prontos antes de junho de 2029.',
    mistakes: [
      'Um único personal statement para as duas especialidades.',
      'CV de 8 páginas traduzido do Lattes.',
      'Prometer impacto do MedHub sem métrica.',
    ],
    cost: 'Foto e eventual revisão de inglês. Sem taxa oficial nesta etapa.',
  },
  {
    id: 'g13',
    n: 13,
    phase: 'Aplicação',
    when: 'Junho a setembro de 2029, no plano-base',
    title: 'Enviar o ERAS',
    why: 'ERAS é o sistema em que você aplica aos programas. Sem ERAS o programa não vê o dossiê. No ciclo 2027, o ERAS abriu em 4 de junho, os tokens de IMG saíram em 24 de junho, e o envio começou em 2 de setembro. No seu ciclo, use o mesmo desenho e as datas que a AAMC publicar para 2030.',
    need: ['Dossiê pronto', 'MyIntealth', 'Cartão'],
    actions: [
      'Peça o ERAS token no MyIntealth. Taxa lida: US$ 185.',
      'Abra o MyERAS com o token.',
      'Preencha formação, provas, experiência, publicação e personal statement.',
      'Peça o USMLE transcript. Taxa lida: US$ 70.',
      'Atribua cartas e personal statement a cada programa.',
      'Pague por programa: US$ 11 até 30 e US$ 30 a partir do 31º, por especialidade, tabela 2027. Em anestesia a lista tende a passar de 30.',
      'Envie cedo. Programa começa a ler em setembro. Aplicação tardia perde entrevista.',
      'Guarde o comprovante de cada programa enviado.',
    ],
    doneWhen: 'ERAS enviado para anestesiologia e medicina interna, com transcript e cartas.',
    mistakes: [
      'Aplicar só a 15 programas de anestesia.',
      'Esquecer o transcript.',
      'Deixar carta sem autor confirmado.',
    ],
    cost: 'Token US$ 185 + transcript US$ 70 + taxa por programa. Cem programas de uma especialidade passam de US$ 2.400 só de ERAS.',
  },
  {
    id: 'g14',
    n: 14,
    phase: 'Aplicação',
    when: 'Setembro de 2029 a março de 2030',
    title: 'Registrar no NRMP, entrevistar e ranquear',
    why: 'NRMP é o Match. ERAS e NRMP são sistemas diferentes. Sem os dois, não há vaga. No ciclo 2027, o registro abriu em 15 de setembro, o prazo padrão foi 29 de janeiro, o ranking abriu em 1º de fevereiro e a lista fechou em 3 de março. Use o mesmo desenho no seu ciclo.',
    need: ['ERAS enviado', 'E-mail que você lê todo dia'],
    actions: [
      'Crie a conta R3 do NRMP e registre-se. Taxa lida: US$ 85, com até 20 ranks. Depois do prazo padrão há taxa extra de US$ 50.',
      'Cada rank acima de 20 custa US$ 30, até 300. Lista com 100 a 150 ranks tem taxa extra de US$ 50. Em anestesia com plano B, a lista tende a passar de 20.',
      'Responda convite de entrevista em poucas horas. Entrevista de IMG estrangeiro é rara em anestesia.',
      'Treine entrevista em inglês: apresente-se em 60 segundos, conte um caso, diga por que aquele programa, pergunte sobre visto.',
      'Anote o que cada programa disse sobre J-1 e H-1B. O cenário-base é J-1.',
      'Quando o ranking abrir, ordene anestesia e medicina interna. Só ranqueie programa onde você trabalharia.',
      'Não ranqueie por prestígio um programa que não patrocina visto.',
      'Certifique a Rank Order List no prazo. Lista não certificada não entra no Match. Lista certificada não se corrige depois para tirar taxa extra.',
      'Para o IMG, a ECFMG precisa ter as provas e o Pathway prontos até o prazo da lista. Sem isso você sai do Match.',
    ],
    doneWhen: 'Lista certificada no NRMP, com as duas especialidades.',
    mistakes: [
      'Achar que ERAS substitui o NRMP.',
      'Lista só de anestesia.',
      'Deixar a certificação da lista para a última hora.',
      'Certificar lista longa e depois pedir para apagar ranks só para reduzir taxa.',
    ],
    cost: 'US$ 85 no prazo padrão. Cada rank acima de 20: US$ 30. Lista de 100 a 150 ranks: mais US$ 50. Valores lidos neste site.',
  },
  {
    id: 'g15',
    n: 15,
    phase: 'Match',
    when: 'Março de 2030',
    title: 'Ler o resultado e, se preciso, entrar no SOAP',
    why: 'Na Match Week você sabe se teve vaga. Se não teve, o SOAP é a rodada de vagas que sobraram. No ciclo 2027, o status saiu em 15 de março e o Match Day em 19 de março.',
    need: ['Conta R3', 'ERAS ainda ativo', 'Lista de documentos pronta'],
    actions: [
      'No primeiro dia da Match Week, veja se você deu match. Ainda não aparece o nome do programa.',
      'Se não deu match e você está elegível, o SOAP começa no mesmo dia. Só aplique a vaga para a qual o sistema disser que você é elegível.',
      'No SOAP, medicina interna e outras áreas permeáveis importam mais do que insistir só em anestesia.',
      'No Match Day, leia o programa, a cidade e a data de início.',
      'Match ou oferta SOAP aceita cria compromisso vinculante. Só o NRMP libera, por waiver ou deferral. O compromisso cobre os primeiros 45 dias.',
      'Se o match for medicina interna, cumpra medicina interna. Recusar por orgulho e ficar sem vaga é o pior desfecho.',
      'Se não houver vaga, o próximo ciclo precisa de mudança real: nota, carta nova ou especialidade mais permeável. Repetir a mesma aplicação fraca não muda a taxa.',
    ],
    doneWhen: 'Vaga aceita, ou plano escrito de novo ciclo com o que vai mudar.',
    mistakes: [
      'Ignorar o SOAP.',
      'Recusar vaga de plano B por orgulho e ficar sem nenhuma.',
      'Achar que o programa pode liberar você da vaga. Só o NRMP libera.',
    ],
    cost: 'O registro do Match já cobre o SOAP. Não há inscrição SOAP separada.',
  },
  {
    id: 'g16',
    n: 16,
    phase: 'Visto',
    when: 'Abril a junho de 2030, se houver match',
    title: 'Tirar o J-1 e chegar antes de julho',
    why: 'O cenário-base do IMG é o J-1 clínico, patrocinado pela ECFMG. H-1B é exceção e costuma pedir Step 3 antes do início. O J-1 traz a regra dos 2 anos no país de origem depois do treino, salvo waiver.',
    need: [
      'Match',
      'ECFMG Certification',
      'Contrato ou carta de oferta',
      'Statement of Need do Ministério da Saúde',
      'Passaporte',
    ],
    actions: [
      'O programa indica um Training Program Liaison. Essa pessoa abre o perfil da vaga no MyIntealth. Você não começa o J-1 sozinho.',
      'Aceite o appointment profile, faça os módulos online obrigatórios e pague a taxa de patrocínio. Valor lido: US$ 370, mais SEVIS de US$ 220.',
      'Peça o Statement of Need ao Ministério da Saúde do Brasil. No governo federal, a Assessoria de Assuntos Internacionais já produziu essas cartas-endosso para J-1. A carta precisa sair do órgão federal, em papel oficial, endereçada à Intealth, com o texto exigido, a especialidade exata, carimbo e assinatura.',
      'O Ministério envia a carta direto à Intealth, por e-mail oficial ou envelope lacrado. Cópia enviada por você não vale.',
      'A especialidade escrita na carta precisa ser a mesma da residência. Se o match for medicina interna, a carta é de medicina interna.',
      'Quando o DS-2019 sair, imprima, leia o verso e assine.',
      'Pague o SEVIS, preencha o DS-160, marque a entrevista consular. Leve passaporte válido, DS-2019, foto, prova de fundos e carta do programa.',
      'Contrate o seguro de saúde exigido para J-1, válido desde o início do programa.',
      'Chegue antes de julho. A residência começa em julho.',
    ],
    doneWhen: 'Visto J-1 no passaporte e data de chegada antes do início da residência.',
    mistakes: [
      'Começar o pedido de visto antes do match.',
      'Enviar você mesmo a cópia do Statement of Need.',
      'Deixar o Statement of Need para junho. O patrocínio leva semanas.',
    ],
    cost: 'US$ 370 + US$ 220 de SEVIS, valores lidos em dezembro de 2026, mais taxa consular e seguro.',
  },
  {
    id: 'g17',
    n: 17,
    phase: 'Depois',
    when: 'Durante e depois da residência',
    title: 'Só então tratar de waiver e green card',
    why: 'Residência não é green card. J-1 não vira residência permanente sozinho. NIW médico, PERM e waiver entram depois da licença e do contrato.',
    need: ['Residência em curso ou concluída', 'Decisão sobre área carente'],
    actions: [
      'Ainda na residência, se o visto for J-1, liste estados e vagas de waiver. O Conrad 30 depende de reautorização.',
      'Depois da licença, escolha uma via: 5 anos em área carente para NIW médico; PERM do hospital; ou NIW comum se houver interesse nacional verificável.',
      'Tempo em J-1 não conta para os 5 anos do NIW médico.',
      'Acompanhe o Visa Bulletin. I-140 aprovado não entrega o green card no mesmo mês.',
      'Não protocole NIW em 2027 com Lattes e MedHub sem uso medido. A taxa oficial do NIW no ano fiscal 2026 foi 47,4%, com 101.854 casos pendentes.',
    ],
    doneWhen: 'Via de green card escolhida com contrato ou dossiê real, depois da residência.',
    mistakes: [
      'Tratar green card como o primeiro passo.',
      'Achar que a taxa alta de EB-1B ou PERM vale para quem ainda não tem oferta.',
    ],
    cost: 'Taxas da USCIS e eventual advogado, só nessa fase.',
  },
]

export const guideTemplates = [
  {
    id: 'email-usce',
    title: 'E-mail para pedir USCE',
    body: `Subject: Observership request – [Month Year] – Claudio Scorcine, MD

Dear Dr. [Name],

My name is Claudio Ramos Oliveira Scorcine. I am a Brazilian physician, CRM-SP 265955, graduated from UNOESTE in 2024. I am currently in an anesthesiology training program in Brazil and I am preparing for USMLE Step 1 / Step 2 CK.

I would like to request an observership in [Department] from [start date] to [end date]. I can attend rounds, observe cases, and follow the service schedule. I will not provide independent patient care.

Please let me know the requirements, fees, and whether a letter of recommendation is possible at the end of the rotation.

Sincerely,
Claudio Ramos Oliveira Scorcine, MD
[phone]
[email]`,
  },
  {
    id: 'cv',
    title: 'Ordem do CV americano',
    body: `1. Nome, e-mail, telefone, cidade
2. Education: UNOESTE, MD, 2024; UNIFESP, PhD, 2020; master's, 2016
3. Examinations: Step 1, Step 2 CK, OET, ECFMG status
4. US clinical experience
5. Clinical experience in Brazil: plantão, CET 9241
6. Teaching
7. Research and publications, só o que tem comprovante
8. Licensure: CRM-SP 265955

Limite: 2 páginas. Inglês. Sem foto no corpo do CV, a foto vai no ERAS.`,
  },
  {
    id: 'ps',
    title: 'Estrutura do personal statement',
    body: `Parágrafo 1: o momento clínico que explica a escolha da especialidade.
Parágrafo 2: o que o plantão e o CET já mostraram, com um caso concreto.
Parágrafo 3: o que a USCE confirmou no serviço americano.
Parágrafo 4: o que você fará na residência e por que aquele tipo de programa.
Fecho: uma frase sobre o médico que você quer ser no PGY-1.

Não use: "I have always dreamed", lista de artigos, nem o MedHub sem número de uso.`,
  },
  {
    id: 'entrevista',
    title: 'Perguntas que você precisa responder em voz alta',
    body: `Tell me about yourself.
Why anesthesiology? Why internal medicine?
Why this program?
Tell me about a difficult case.
What will you do if you do not match?
Do you need visa sponsorship?
What are your weaknesses as an IMG?

Grave cada resposta em 60 a 90 segundos. Corrija o inglês. Não decore texto longo.`,
  },
  {
    id: 'soap',
    title: 'Nota SOAP em inglês',
    body: `S: Patient reports [symptom] for [time]. Associated symptoms: [...]. Pertinent negatives: [...].
O: Vitals [...]. Exam: [...]. Labs/imaging: [...].
A: Most likely [...]. Differential: [...].
P: [test or treatment]. Follow-up: [...]. Patient understood and agreed.

Escreva uma nota por dia útil. Sem nome de paciente. Corrija artigo, tempo verbal e a ordem S-O-A-P.`,
  },
  {
    id: 'caso',
    title: 'Apresentação de caso em 8 minutos',
    body: `1. Identification: age, sex, relevant context.
2. Chief complaint, in the patient's words and in clinical English.
3. History of present illness, in time order.
4. Pertinent history, medications, allergies.
5. Focused exam and key results.
6. Assessment: one-liner and differential.
7. Plan: what you would do next and why.

Grave. Se passar de 8 minutos, corte história social que não muda a conduta.`,
  },
]

export const studyWeeks = [
  { week: 'Semanas 1–2', focus: 'Diagnóstico e rotina', work: '40 questões de Step 1, em dois blocos de 20, só para medir o ponto de partida. Fazer o diagnóstico de inglês. Montar horário fixo. Começar First Aid. Ainda não ativar o UWorld se o estudo diário não começou.' },
  { week: 'Semanas 3–8', focus: 'Base do Step 1', work: 'Sistemas do First Aid, Pathoma, Sketchy. UWorld tutor. 80 a 120 questões por semana. Caderno de erro. 2 unidades de Professional English in Use Medicine e 3 episódios da BBC.' },
  { week: 'Semanas 9–16', focus: 'Questão e simulado', work: 'UWorld timed, blocos de 20. NBME a cada 2 ou 3 semanas. Revisar só o que o simulado mostrou fraco. Manter SOAP e caso oral.' },
  { week: 'Semanas 17–20', focus: 'Reta final do Step 1', work: '200 questões por semana. 119 questões oficiais. Marcar a prova só com dois NBME e o caderno oficial coerentes.' },
  { week: 'Depois do Pass', focus: 'Virar para o Step 2', work: 'UWorld Step 2 timed, 4.250+ questões. Ética, bioestatística e resistência. Meta 255 ou mais. Começar Medicine 2 se o Medicine 1 já fechou.' },
  { week: '6 a 10 semanas antes do OET', focus: 'Inglês clínico de prova', work: '2 cartas e 3 speakings por semana. 1 simulado oficial a cada 10 dias. Só pagar o OET com 350, 350, 300 e 350 no simulado.' },
]
