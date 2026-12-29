import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { documents, fees, pathways, planTasks, sources, studyBuyOrder, studyFees, studyKits, studyModules, studyPace } from './data/content'
import { anesthesiaStats, dossier, educationRows, gaps, medhub, orcidOnlyWorks } from './data/dossier'
import { glossary } from './data/glossary'
import { guideIntro, guideSteps, guideTemplates, studyWeeks } from './data/guide'
import { playbookIntro, playbookSections } from './data/playbook'
import { blockersHowTo, first30Days, gates, ifThen, objective, weekTemplate, yearPlan } from './data/roadmap'
import {
  DATA_AS_OF,
  approvalRate,
  chartingOutcomes,
  h1b,
  i140,
  match2026,
  matchHistory,
  niwTrend,
  o1,
  specialties,
  usmle,
  visaBulletin,
} from './data/stats'
import { analyze } from './lib/analysis'
import { defaultProfile, loadChecks, loadProfile, saveChecks, saveProfile } from './lib/storage'
import type { Profile } from './lib/types'

const pages = [
  { id: 'inicio', label: 'Início' },
  { id: 'guia', label: 'Guia passo a passo' },
  { id: 'dossie', label: 'Dossiê completo' },
  { id: 'curriculo', label: 'Currículo cruzado' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'caminhos', label: 'Caminhos e chances' },
  { id: 'estatisticas', label: 'Estatísticas' },
  { id: 'plano', label: 'Plano 2027–2030' },
  { id: 'siglas', label: 'Siglas e termos' },
  { id: 'estudos', label: 'Guia de estudos' },
  { id: 'documentos', label: 'Documentos' },
  { id: 'custos', label: 'Custos' },
  { id: 'fontes', label: 'Fontes' },
] as const

type PageId = (typeof pages)[number]['id']

function currentPage(): PageId {
  const hash = window.location.hash.replace('#/', '').replace('#', '')
  return pages.some((p) => p.id === hash) ? (hash as PageId) : 'inicio'
}

function pct(n: number) {
  return `${n.toFixed(1).replace('.', ',')}%`
}

function money(n: number) {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
}

export default function App() {
  const [page, setPage] = useState<PageId>(currentPage)
  const [menuOpen, setMenuOpen] = useState(false)
  const [profile, setProfile] = useState<Profile>(defaultProfile)
  const [taskChecks, setTaskChecks] = useState<Record<string, boolean>>({})
  const [docChecks, setDocChecks] = useState<Record<string, boolean>>({})
  const [guideChecks, setGuideChecks] = useState<Record<string, boolean>>({})

  useEffect(() => {
    setProfile(loadProfile())
    setTaskChecks(loadChecks('tasks'))
    setDocChecks(loadChecks('docs'))
    setGuideChecks(loadChecks('guide'))
    const onHash = () => {
      setPage(currentPage())
      setMenuOpen(false)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const analysis = useMemo(() => analyze(profile), [profile])
  const visibleTasks = planTasks.filter((task) => {
    if (task.track === 'base' || task.track === 'ambos') return true
    if (profile.goal === 'ambos') return true
    return task.track === profile.goal
  })
  const doneTasks = visibleTasks.filter((task) => taskChecks[task.id]).length

  function go(id: PageId) {
    window.location.hash = `#/${id}`
    setPage(id)
    setMenuOpen(false)
  }

  function updateProfile(next: Profile) {
    setProfile(next)
    saveProfile(next)
  }

  function toggleTask(id: string) {
    const next = { ...taskChecks, [id]: !taskChecks[id] }
    setTaskChecks(next)
    saveChecks('tasks', next)
  }

  function toggleDoc(id: string) {
    const next = { ...docChecks, [id]: !docChecks[id] }
    setDocChecks(next)
    saveChecks('docs', next)
  }

  function toggleGuide(id: string) {
    const next = { ...guideChecks, [id]: !guideChecks[id] }
    setGuideChecks(next)
    saveChecks('guide', next)
  }

  return (
    <div className="app">
      <a
        className="skip"
        href="#conteudo"
        onClick={(event) => {
          event.preventDefault()
          const main = document.getElementById('conteudo')
          main?.focus()
          main?.scrollIntoView()
        }}
      >
        Ir para o conteúdo
      </a>
      <aside className="sidebar">
        <a className="brand" href="#/inicio">
          <span className="brand-mark" aria-hidden="true">
            EUA
          </span>
          <span>
            <strong>Rota EUA</strong>
            <span>Plano de Claudio Scorcine</span>
          </span>
        </a>
        <button className="nav-toggle" type="button" onClick={() => setMenuOpen((v) => !v)} aria-expanded={menuOpen}>
          {menuOpen ? 'Fechar menu' : 'Abrir menu'}
        </button>
        <nav className={`nav ${menuOpen ? 'open' : ''}`} aria-label="Seções do guia">
          {pages.map((item) => (
            <a
              key={item.id}
              href={`#/${item.id}`}
              aria-current={page === item.id ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <p className="side-note">
          Dados oficiais lidos em {DATA_AS_OF}. Este site organiza o plano. Ele não substitui advogado, ECFMG, USCIS ou
          NRMP.
        </p>
      </aside>

      <main className="main" id="conteudo" tabIndex={-1}>
        {page === 'inicio' && (
          <Home
            analysis={analysis}
            profile={profile}
            doneTasks={doneTasks}
            totalTasks={visibleTasks.length}
            guideChecks={guideChecks}
            go={go}
          />
        )}
        {page === 'guia' && <Guia checks={guideChecks} onToggle={toggleGuide} />}
        {page === 'dossie' && <Dossie />}
        {page === 'curriculo' && <Curriculo />}
        {page === 'diagnostico' && <Diagnostico profile={profile} onSave={updateProfile} />}
        {page === 'caminhos' && <Caminhos analysis={analysis} />}
        {page === 'estatisticas' && <Estatisticas />}
        {page === 'plano' && (
          <Plano tasks={visibleTasks} checks={taskChecks} onToggle={toggleTask} analysis={analysis} />
        )}
        {page === 'siglas' && <Siglas />}
        {page === 'estudos' && <Estudos focus={analysis.studyFocus} specialty={analysis.specialty.name} />}
        {page === 'documentos' && <Documentos checks={docChecks} onToggle={toggleDoc} />}
        {page === 'custos' && <Custos budget={profile.budgetUsd} />}
        {page === 'fontes' && <Fontes />}
      </main>
    </div>
  )
}

function Home({
  analysis,
  profile,
  doneTasks,
  totalTasks,
  guideChecks,
  go,
}: {
  analysis: ReturnType<typeof analyze>
  profile: Profile
  doneTasks: number
  totalTasks: number
  guideChecks: Record<string, boolean>
  go: (id: PageId) => void
}) {
  const nextGuide = guideSteps.find((step) => !guideChecks[step.id])
  const doneGuide = guideSteps.filter((step) => guideChecks[step.id]).length
  return (
    <>
      <header className="topbar">
        <div>
          <div className="kicker">Leitura pessimista a partir de 28 de dezembro de 2026</div>
          <h1>{profile.name || dossier.name}: o Match ainda está longe.</h1>
          <p className="lead">
            Medicina em 2024, doutorado na UNIFESP, CET de anestesiologia em curso e 249 citações formam uma base
            acadêmica. Nada disso substitui as provas americanas Step 1 e Step 2, o inglês clínico OET, a experiência
            clínica nos EUA (USCE) e as cartas. O plano-base é o Match {analysis.targetMatchYear}, o processo que coloca
            o médico numa vaga de residência. O Match {analysis.stretchMatchYear} só entra se as provas andarem no prazo.
          </p>
        </div>
        <div className="top-actions">
          <button className="btn" type="button" onClick={() => go('guia')}>
            Abrir o guia passo a passo
          </button>
          <button className="btn secondary" type="button" onClick={() => go('dossie')}>
            Abrir o dossiê completo
          </button>
        </div>
      </header>

      <section className="grid grid-4" aria-label="Indicadores principais">
        <article className="card">
          <div className="stat">
            {analysis.matchIndex}
            <small>Índice pessimista de preparação</small>
          </div>
        </article>
        <article className="card">
          <div className="stat">
            33,7%
            <small>Médicos formados fora dos EUA que ranquearam anestesia e conseguiram vaga, 2026</small>
          </div>
        </article>
        <article className="card">
          <div className="stat">
            4,4%
            <small>Vagas do primeiro ano de anestesia ocupadas por médico formado fora dos EUA</small>
          </div>
        </article>
        <article className="card">
          <div className="stat">
            {doneTasks}/{totalTasks}
            <small>Tarefas do plano concluídas</small>
          </div>
        </article>
      </section>

      <section className="grid grid-2" style={{ marginTop: 16 }}>
        <article className="card">
          <h2>Caminho recomendado</h2>
          <p>{analysis.recommendedPath}</p>
          <p className="muted">Janela de green card: {analysis.greenCardWindow}.</p>
          <div className="pills">
            <span className="pill">{analysis.specialty.name}</span>
            <span className="pill">Plano B: {analysis.backup.name}</span>
            <span className="pill baixo">{analysis.matchBand}</span>
            <span className="pill">Match {analysis.targetMatchYear}</span>
          </div>
        </article>
        <article className="card">
          <h2>Bloqueios atuais</h2>
          <ul>
            {analysis.blockers.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="card" style={{ marginTop: 16 }}>
        <h2>O que fazer agora</h2>
        <p>
          O objetivo é entrar numa residência americana. Isso só começa depois de contas oficiais, provas, inglês, estágio
          nos EUA e cartas. Estatística sozinha não resolve nenhum desses bloqueios.
        </p>
        {nextGuide ? (
          <p>
            Próximo passo do guia: <strong>Passo {nextGuide.n}. {nextGuide.title}.</strong> {nextGuide.when}. Já
            concluídos neste navegador: {doneGuide}/{guideSteps.length}.
          </p>
        ) : (
          <p>Os 17 passos do guia estão marcados neste navegador. Confira se cada prova e cada documento realmente existem.</p>
        )}
        <ol>
          <li>Guardar o print da faculdade no diretório mundial WDOMS.</li>
          <li>Abrir MyIntealth, pedir a certificação da ECFMG e depois abrir a FSMB para o Step 1.</li>
          <li>Proteger 20 a 25 horas por semana para o USMLE, 2 horas de inglês geral e 3 horas de medicina em inglês.</li>
          <li>Comprar só o material da ordem de compra e ativar o UWorld no primeiro dia de questão.</li>
          <li>Alinhar Lattes, ORCID e Scholar, e começar a medir o MedHub.</li>
        </ol>
        <p>
          O caminho completo, na ordem, está no <a href="#/guia">guia passo a passo</a>. Regras oficiais, prazos, taxas
          extras e o que fazer se algo falhar estão no <a href="#/dossie">dossiê completo</a>. Materiais, quantidades e
          ritmo estão no <a href="#/estudos">guia de estudos</a>. O calendário e os bloqueios continuam no{' '}
          <a href="#/plano">plano de execução</a>. Cada sigla está explicada em <a href="#/siglas">Siglas e termos</a>.
        </p>
      </section>

      <section className="card" style={{ marginTop: 16 }}>
        <h2>Próximos passos</h2>
        <ol>
          {analysis.nextSteps.map((step) => (
            <li key={step.title}>
              <strong>{step.title}.</strong> {step.detail} <a href={`#/${step.page}`}>Abrir</a>
            </li>
          ))}
        </ol>
      </section>

      <section className="card" style={{ marginTop: 16 }}>
        <h2>O que o currículo já mostra</h2>
        <p>
          Lattes, ORCID e Scholar confirmam a mesma pessoa e a mesma formação. O MedHub existe como produto de 2026. Isso
          ajuda a contar a história. Não sobe a taxa de anestesiologia e ainda não sustenta NIW.
        </p>
        <div className="pills">
          <span className="pill ok">UNOESTE 2024</span>
          <span className="pill ok">PhD UNIFESP 2020</span>
          <span className="pill medio">CET desde 2026</span>
          <span className="pill">249 citações, h 9</span>
            <span className="pill baixo">Sem provas USMLE</span>
        </div>
      </section>

      <div className="notice" style={{ marginTop: 16 }}>
        {analysis.warnings[0]} {analysis.warnings[1]}
      </div>
    </>
  )
}

function Curriculo() {
  return (
    <>
      <div className="kicker">Lattes, ORCID, Scholar e MedHub</div>
      <h1>Currículo cruzado</h1>
      <p className="lead">
        Cruzamento feito em 28/12/2026 com o Lattes atualizado às 12:54, o ORCID público, o Google Scholar e a página do
        MedHub. Onde os registros divergem, o plano usa a leitura mais conservadora.
      </p>

      <section className="grid grid-3">
        <article className="card">
          <div className="stat">
            {dossier.lattesArticles}
            <small>Artigos completos no Lattes</small>
          </div>
        </article>
        <article className="card">
          <div className="stat">
            {dossier.orcidWorks}
            <small>Obras no ORCID</small>
          </div>
        </article>
        <article className="card">
          <div className="stat">
            {dossier.scholarCitations}
            <small>Citações no Scholar, h {dossier.scholarH}</small>
          </div>
        </article>
      </section>

      <article className="card" style={{ marginTop: 16 }}>
        <h2>Identidade e vínculos</h2>
        <ul>
          <li>
            {dossier.name}, {dossier.crm}
          </li>
          <li>
            Lattes {dossier.lattesId}, atualizado em {dossier.lattesUpdated}
          </li>
          <li>ORCID {dossier.orcid}</li>
          <li>
            {dossier.medicalSchool}, formatura {dossier.graduationYear}
          </li>
          <li>{dossier.phd}</li>
          <li>{dossier.cet}</li>
          <li>{dossier.teaching}</li>
          <li>{dossier.clinical}</li>
        </ul>
        <p>
          <a href={dossier.wdomsUrl} target="_blank" rel="noreferrer">
            WDOMS {dossier.wdomsId}
          </a>
          : nota ECFMG para formados de {dossier.ecfmgYears}. A formatura em 2024 entra nessa janela. Mesmo assim, guarde
          o print oficial.
        </p>
      </article>

      <article className="card" style={{ marginTop: 16 }}>
        <h2>Formação nos dois registros</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Etapa</th>
                <th>Lattes</th>
                <th>ORCID</th>
                <th>Cruzamento</th>
              </tr>
            </thead>
            <tbody>
              {educationRows.map((row) => (
                <tr key={row.item}>
                  <td>{row.item}</td>
                  <td>{row.lattes}</td>
                  <td>{row.orcid}</td>
                  <td>{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>

      <section className="grid grid-2" style={{ marginTop: 16 }}>
        <article className="card">
          <h2>Lacunas que o Match e o NIW vão ver</h2>
          <ul>
            {gaps.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="card">
          <h2>Obras no ORCID ausentes do Lattes público</h2>
          <ul>
            {orcidOnlyWorks.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <article className="card" style={{ marginTop: 16 }}>
        <h2>MedHub, 2026</h2>
        <p>
          {medhub.summary}{' '}
          <a href={medhub.url} target="_blank" rel="noreferrer">
            {medhub.url}
          </a>
        </p>
        <div className="pills">
          {medhub.claims.map((item) => (
            <span className="pill" key={item}>
              {item}
            </span>
          ))}
        </div>
        <h3>Limites para imigração</h3>
        <ul>
          {medhub.limits.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="muted">
          O app pode virar prova de execução se houver uso, retenção e desfecho. Hoje ele é projeto, não evidência de
          interesse nacional americano.
        </p>
      </article>
    </>
  )
}

function Diagnostico({ profile, onSave }: { profile: Profile; onSave: (profile: Profile) => void }) {
  const [form, setForm] = useState(profile)
  const [saved, setSaved] = useState(false)
  useEffect(() => setForm(profile), [profile])

  function set<K extends keyof Profile>(key: K, value: Profile[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    onSave(form)
    setSaved(true)
  }

  return (
    <>
      <div className="kicker">Perfil</div>
      <h1>Diagnóstico do ponto de partida</h1>
      <p className="lead">
        O perfil já vem preenchido com o cruzamento de 28/12/2026. Ajuste só o que mudou. O índice continua pessimista
        enquanto faltarem provas, USCE e OET.
      </p>
      <form className="card form" onSubmit={submit}>
        <div className="field">
          <label htmlFor="name">Nome</label>
          <input id="name" value={form.name} onChange={(e) => set('name', e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="specialty">Especialidade-alvo</label>
          <select id="specialty" value={form.specialty} onChange={(e) => set('specialty', e.target.value)}>
            {specialties.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="backup">Plano B</label>
          <select id="backup" value={form.backupSpecialty} onChange={(e) => set('backupSpecialty', e.target.value)}>
            {specialties.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="yog">Ano de formatura</label>
          <input
            id="yog"
            type="number"
            min={1980}
            max={2026}
            value={form.graduationYear ?? ''}
            onChange={(e) => set('graduationYear', e.target.value ? Number(e.target.value) : null)}
          />
        </div>
        <div className="field">
          <label htmlFor="practice">Anos de prática clínica</label>
          <input
            id="practice"
            type="number"
            min={0}
            max={50}
            value={form.yearsPractice}
            onChange={(e) => set('yearsPractice', Number(e.target.value))}
          />
        </div>
        <div className="field">
          <label htmlFor="english">Inglês</label>
          <select id="english" value={form.english} onChange={(e) => set('english', e.target.value as Profile['english'])}>
            <option value="basico">Básico</option>
            <option value="intermediario">Intermediário</option>
            <option value="avancado">Avançado</option>
            <option value="fluente">Fluente</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="goal">Objetivo principal</label>
          <select id="goal" value={form.goal} onChange={(e) => set('goal', e.target.value as Profile['goal'])}>
            <option value="clinica">Clinicar nos EUA</option>
            <option value="pesquisa">Pesquisa ou carreira acadêmica</option>
            <option value="ambos">Os dois</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="step1">Step 1</label>
          <select id="step1" value={form.step1} onChange={(e) => set('step1', e.target.value as Profile['step1'])}>
            <option value="nao">Ainda não prestei</option>
            <option value="estudando">Estudando</option>
            <option value="aprovado">Aprovado</option>
            <option value="reprovado">Já reprovei</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="step2s">Step 2 CK</label>
          <select
            id="step2s"
            value={form.step2Status}
            onChange={(e) => set('step2Status', e.target.value as Profile['step2Status'])}
          >
            <option value="nao">Ainda não prestei</option>
            <option value="estudando">Estudando</option>
            <option value="aprovado">Aprovado</option>
            <option value="reprovado">Já reprovei</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="step2">Nota do Step 2 CK, se houver</label>
          <input
            id="step2"
            type="number"
            min={1}
            max={300}
            value={form.step2Score ?? ''}
            onChange={(e) => set('step2Score', e.target.value ? Number(e.target.value) : null)}
          />
        </div>
        <div className="field">
          <label htmlFor="usce">Meses de USCE</label>
          <input
            id="usce"
            type="number"
            min={0}
            max={36}
            value={form.usceMonths}
            onChange={(e) => set('usceMonths', Number(e.target.value))}
          />
        </div>
        <div className="field">
          <label htmlFor="articles">Artigos completos</label>
          <input
            id="articles"
            type="number"
            min={0}
            value={form.journalArticles}
            onChange={(e) => set('journalArticles', Number(e.target.value))}
          />
        </div>
        <div className="field">
          <label htmlFor="pubs">Produção bibliográfica total no Lattes</label>
          <input
            id="pubs"
            type="number"
            min={0}
            value={form.publications}
            onChange={(e) => set('publications', Number(e.target.value))}
          />
        </div>
        <div className="field">
          <label htmlFor="cit">Citações no Google Scholar</label>
          <input
            id="cit"
            type="number"
            min={0}
            value={form.citations}
            onChange={(e) => set('citations', Number(e.target.value))}
          />
        </div>
        <div className="field">
          <label htmlFor="hindex">Índice h</label>
          <input
            id="hindex"
            type="number"
            min={0}
            value={form.hIndex}
            onChange={(e) => set('hIndex', Number(e.target.value))}
          />
        </div>
        <div className="field">
          <label htmlFor="budget">Orçamento disponível, em dólares</label>
          <input
            id="budget"
            type="number"
            min={0}
            value={form.budgetUsd}
            onChange={(e) => set('budgetUsd', Number(e.target.value))}
          />
        </div>
        <div className="field">
          <label htmlFor="horizon">Horizonte</label>
          <select
            id="horizon"
            value={form.horizonMonths}
            onChange={(e) => set('horizonMonths', Number(e.target.value) as Profile['horizonMonths'])}
          >
            <option value={24}>2 anos</option>
            <option value={36}>3 anos</option>
          </select>
        </div>
        <fieldset className="field full">
          <legend>Situação atual</legend>
          <div className="checks">
            <label className="check">
              <input
                type="checkbox"
                checked={form.cetInProgress}
                onChange={(e) => set('cetInProgress', e.target.checked)}
              />
              CET de anestesiologia em curso
            </label>
            <label className="check">
              <input
                type="checkbox"
                checked={form.residencyBrazil}
                onChange={(e) => set('residencyBrazil', e.target.checked)}
              />
              Residência ou CET já concluído no Brasil
            </label>
            <label className="check">
              <input type="checkbox" checked={form.oetPassed} onChange={(e) => set('oetPassed', e.target.checked)} />
              Já passei no OET Medicine
            </label>
            <label className="check">
              <input type="checkbox" checked={form.needsVisa} onChange={(e) => set('needsVisa', e.target.checked)} />
              Vou precisar de visto para o Match
            </label>
            <label className="check">
              <input
                type="checkbox"
                checked={form.openToUnderserved}
                onChange={(e) => set('openToUnderserved', e.target.checked)}
              />
              Aceito trabalhar depois em área carente
            </label>
            <label className="check">
              <input type="checkbox" checked={form.familyInUs} onChange={(e) => set('familyInUs', e.target.checked)} />
              Tenho familiar cidadão ou residente nos EUA
            </label>
            <label className="check">
              <input type="checkbox" checked={form.lattes} onChange={(e) => set('lattes', e.target.checked)} />
              Lattes atualizado
            </label>
            <label className="check">
              <input type="checkbox" checked={form.orcid} onChange={(e) => set('orcid', e.target.checked)} />
              ORCID atualizado
            </label>
            <label className="check">
              <input type="checkbox" checked={form.scholar} onChange={(e) => set('scholar', e.target.checked)} />
              Google Scholar atualizado
            </label>
            <label className="check">
              <input type="checkbox" checked={form.medhub} onChange={(e) => set('medhub', e.target.checked)} />
              MedHub publicado
            </label>
          </div>
        </fieldset>
        <div className="field full">
          <button className="btn" type="submit">
            Salvar e recalcular o plano
          </button>
          {saved ? (
            <p className="muted" role="status">
              Perfil salvo. O índice, o Match-alvo e os próximos passos já foram recalculados.
            </p>
          ) : null}
        </div>
      </form>
    </>
  )
}

function Caminhos({ analysis }: { analysis: ReturnType<typeof analyze> }) {
  return (
    <>
      <div className="kicker">Análise pessimista</div>
      <h1>Chances por tipo de aplicação</h1>
      <p className="lead">
        A taxa oficial descreve o grupo. O índice pessoal começa nesse piso e só desce enquanto faltarem as provas
        americanas, a experiência clínica nos EUA (USCE) e o inglês OET. Publicação antiga não sobe a nota de
        anestesiologia. Cada via abaixo diz o que ela é e o que fazer em seguida.
      </p>
      <article className="card" style={{ marginBottom: 16 }}>
        <h2>Índice pessimista para o Match: {analysis.matchIndex}/100</h2>
        <div className="bar" aria-hidden="true">
          <span style={{ width: `${analysis.matchIndex}%` }} />
        </div>
        <p className="muted">
          Piso oficial usado: {pct(analysis.officialFloor)}. {analysis.officialFloorLabel}.
        </p>
        <ul>
          {analysis.matchFactors.map((factor) => (
            <li key={factor.label}>
              <strong>
                {factor.label} ({factor.impact > 0 ? '+' : ''}
                {factor.impact})
              </strong>
              : {factor.note}
            </li>
          ))}
        </ul>
      </article>
      <div className="grid">
        {analysis.pathways.map((score) => {
          const info = pathways.find((item) => item.id === score.id)!
          return (
            <article className="card" key={score.id}>
              <div className="pills">
                <span className="pill">{info.kind}</span>
                <span className={`pill ${score.fit}`}>{score.fit}</span>
              </div>
              <h2>{info.name}</h2>
              <p>{info.summary}</p>
              <p>
                <strong>Taxa de referência:</strong> {info.officialRate}. {info.rateNote}
              </p>
              <p>
                <strong>Leitura do seu caso:</strong> {score.headline}. {score.reasons.join(' ')}
              </p>
              <p>
                <strong>Prazo:</strong> {info.timeline}
              </p>
              <p>
                <strong>Próximo passo:</strong> {score.next}
              </p>
            </article>
          )
        })}
      </div>
    </>
  )
}

function Estatisticas() {
  return (
    <>
      <div className="kicker">Dados oficiais</div>
      <h1>Estatísticas reais de aplicação</h1>
      <p className="lead">
        Os números abaixo vêm de NRMP, USMLE, USCIS e do Visa Bulletin. A leitura do seu caso usa o piso mais duro, não a
        média geral de IMG.
      </p>

      <section className="grid grid-3">
        <article className="card">
          <div className="stat">
            {pct(anesthesiaStats.rankedMatchRate)}
            <small>IMG estrangeiro que ranqueou anestesia e fez match, 2026</small>
          </div>
        </article>
        <article className="card">
          <div className="stat">
            {pct(anesthesiaStats.seatsFilledByNonUsImg)}
            <small>Vagas PGY-1 de anestesia com IMG estrangeiro</small>
          </div>
        </article>
        <article className="card">
          <div className="stat">
            {pct(usmle.step1ImgFirst2025)}
            <small>Step 1, IMG de primeira viagem, 2025</small>
          </div>
        </article>
      </section>

      <section className="card" style={{ marginTop: 16 }}>
        <h2>Anestesiologia no Match 2026</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Indicador</th>
                <th>Número</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Programas PGY-1</td>
                <td>{anesthesiaStats.programs2026}</td>
              </tr>
              <tr>
                <td>Vagas oferecidas</td>
                <td>{anesthesiaStats.positions2026.toLocaleString('pt-BR')}</td>
              </tr>
              <tr>
                <td>IMGs estrangeiros que ranquearam a especialidade</td>
                <td>{anesthesiaStats.nonUsImgApplicants}</td>
              </tr>
              <tr>
                <td>IMGs estrangeiros que fizeram match</td>
                <td>{anesthesiaStats.nonUsImgMatches}</td>
              </tr>
              <tr>
                <td>Taxa entre quem ranqueou</td>
                <td>{pct(anesthesiaStats.rankedMatchRate)}</td>
              </tr>
              <tr>
                <td>Vagas ocupadas por IMG estrangeiro</td>
                <td>{pct(anesthesiaStats.seatsFilledByNonUsImg)}</td>
              </tr>
              <tr>
                <td>Vagas ocupadas por MD sênior americano</td>
                <td>{pct(anesthesiaStats.usMdSeniorFill)}</td>
              </tr>
              <tr>
                <td>Charting Outcomes 2024, match na preferida</td>
                <td>{pct(anesthesiaStats.chartingPreferred)}</td>
              </tr>
              <tr>
                <td>Step 2 médio dos aprovados / não aprovados</td>
                <td>
                  {anesthesiaStats.step2Matched} / {anesthesiaStats.step2Unmatched}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="muted">{anesthesiaStats.note}</p>
      </section>

      <section className="card" style={{ marginTop: 16 }}>
        <h2>Match de IMG estrangeiro, 2022–2026</h2>
        <div className="chart" role="img" aria-label="Taxas de match de IMG estrangeiro de 2022 a 2026">
          {matchHistory.map((row) => (
            <div className="chart-row" key={row.year}>
              <span>{row.year}</span>
              <div className="bar">
                <span style={{ width: `${row.rate}%` }} />
              </div>
              <span>{pct(row.rate)}</span>
            </div>
          ))}
        </div>
        <p className="muted">
          Fonte: {match2026.source}. Essa série é de todas as especialidades. Não use 56,4% como chance de anestesiologia.
        </p>
      </section>

      <section className="card" style={{ marginTop: 16 }}>
        <h2>USMLE para escolas fora dos EUA</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Prova</th>
                <th>Primeira tentativa</th>
                <th>Repetição</th>
                <th>Corte atual</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Step 1, 2025</td>
                <td>{pct(usmle.step1ImgFirst2025)}</td>
                <td>{pct(usmle.step1ImgRepeat2025)}</td>
                <td>Aprovado/reprovado</td>
              </tr>
              <tr>
                <td>Step 2 CK, 2024–2025</td>
                <td>{pct(usmle.step2ImgFirst2024_25)}</td>
                <td>{pct(usmle.step2ImgRepeat2024_25)}</td>
                <td>{usmle.step2Pass}</td>
              </tr>
              <tr>
                <td>Step 3, 2025</td>
                <td>{pct(usmle.step3ImgFirst2025)}</td>
                <td>{pct(usmle.step3ImgRepeat2025)}</td>
                <td>{usmle.step3Pass}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="muted">{usmle.note}</p>
      </section>

      <section className="card" style={{ marginTop: 16 }}>
        <h2>Especialidades no Match 2026 e no Charting Outcomes 2024</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Especialidade</th>
                <th>Match na preferida, 2024</th>
                <th>Step 2 médio dos aprovados</th>
                <th>Vagas 2026</th>
                <th>Matches de IMG estrangeiro</th>
              </tr>
            </thead>
            <tbody>
              {specialties
                .filter((item) => item.id !== 'other')
                .map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.chartingMatchRate != null ? pct(item.chartingMatchRate) : '—'}</td>
                    <td>{item.step2MatchedMean ?? '—'}</td>
                    <td>{item.positions2026.toLocaleString('pt-BR')}</td>
                    <td>{item.matches2026.toLocaleString('pt-BR')}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        <p className="muted">
          {chartingOutcomes.note} No Match 2026, a tabela por especialidade conta candidatos que ranquearam aquela
          especialidade, e uma pessoa pode aparecer em mais de uma linha.
        </p>
      </section>

      <section className="card" style={{ marginTop: 16 }}>
        <h2>I-140 no {i140.fy}</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Categoria</th>
                <th>Aprovadas</th>
                <th>Negadas</th>
                <th>Taxa de aprovação</th>
                <th>Pendentes</th>
              </tr>
            </thead>
            <tbody>
              {i140.rows.map((row) => (
                <tr key={row.id}>
                  <td>{row.name}</td>
                  <td>{row.approved.toLocaleString('pt-BR')}</td>
                  <td>{row.denied.toLocaleString('pt-BR')}</td>
                  <td>{pct(approvalRate(row.approved, row.denied))}</td>
                  <td>{row.pending.toLocaleString('pt-BR')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3>Tendência do NIW</h3>
        <div className="chart">
          {niwTrend.map((row) => (
            <div className="chart-row" key={row.year}>
              <span>{row.year}</span>
              <div className="bar">
                <span style={{ width: `${row.rate}%` }} />
              </div>
              <span>{pct(row.rate)}</span>
            </div>
          ))}
        </div>
        <p className="muted">A taxa caiu de 95,7% no FY2022 para 47,4% no FY2026. O plano trata 47,4% como teto do grupo, não como chance pessoal.</p>
      </section>

      <section className="grid grid-2" style={{ marginTop: 16 }}>
        <article className="card">
          <h2>Fila para nascidos no Brasil</h2>
          <p>{visaBulletin.note}</p>
          <ul>
            {visaBulletin.finalAction.map((row) => (
              <li key={row.category}>
                {row.category}: {row.date}
              </li>
            ))}
          </ul>
          <p className="muted">Datas finais de {visaBulletin.month}.</p>
        </article>
        <article className="card">
          <h2>H-1B e O-1</h2>
          <p>
            No FY2026, {h1b.fy2026Selected.toLocaleString('pt-BR')} de {h1b.fy2026Eligible.toLocaleString('pt-BR')}{' '}
            registros elegíveis foram selecionados ({pct(h1b.fy2026Rate)}). {h1b.note}
          </p>
          <p>
            Petições O: {pct(o1.fy2025Rate)} no FY2025 e {pct(o1.fy2026PartialRate)} de outubro de 2025 a junho de 2026.{' '}
            {o1.note}
          </p>
        </article>
      </section>
    </>
  )
}

function Plano({
  tasks,
  checks,
  onToggle,
  analysis,
}: {
  tasks: typeof planTasks
  checks: Record<string, boolean>
  onToggle: (id: string) => void
  analysis: ReturnType<typeof analyze>
}) {
  return (
    <>
      <div className="kicker">Execução</div>
      <h1>Plano de execução 2027 a 2030</h1>
      <p className="lead">
        {objective.goal} Plano-base: {objective.base} {objective.stretch} Marque o que já cumpriu. O progresso fica salvo
        neste navegador. Se uma sigla aparecer sem explicação, abra <a href="#/siglas">Siglas e termos</a>.
      </p>
      <div className="notice" style={{ marginBottom: 16 }}>
        {objective.notNow} Sem Step 1 em 2027, o calendário de 2029 cai. CET, plantão e docência precisam caber em volta
        do bloco de estudo das provas americanas. Regras oficiais de prova, Pathway, Match, visto e falha de calendário
        estão no <a href="#/dossie">dossiê completo</a>.
      </div>

      <article className="card">
        <h2>As portas, na ordem</h2>
        <p className="muted">
          Cada porta depende da anterior. Pular etapa não adianta o Match. Match {analysis.targetMatchYear}, residência em{' '}
          {analysis.residencyStart}.
        </p>
        <ol className="gates">
          {gates.map((gate) => (
            <li key={gate.n}>
              <strong>{gate.name}.</strong> {gate.plain} <span className="muted">{gate.status}</span>
            </li>
          ))}
        </ol>
      </article>

      <article className="card" style={{ marginTop: 16 }}>
        <h2>Primeiros 30 dias</h2>
        <p className="muted">Comece por documento e cadastro. Não comece por visto, NIW nem passagem.</p>
        <div className="grid grid-2">
          {first30Days.map((block) => (
            <section key={block.when}>
              <h3>
                {block.when}: {block.title}
              </h3>
              <ul>
                {block.actions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </article>

      <article className="card" style={{ marginTop: 16 }}>
        <h2>Semana típica enquanto o CET continua</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Bloco</th>
                <th>Tempo</th>
                <th>Regra</th>
              </tr>
            </thead>
            <tbody>
              {weekTemplate.map((row) => (
                <tr key={row.block}>
                  <td>{row.block}</td>
                  <td>{row.hours}</td>
                  <td>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>

      <section style={{ marginTop: 16 }}>
        <h2>Ano a ano</h2>
        <div className="grid">
          {yearPlan.map((year) => (
            <article className="card" key={year.year}>
              <div className="pills">
                <span className="pill">{year.year}</span>
              </div>
              <h3>{year.title}</h3>
              <p>{year.result}</p>
              <ul>
                {year.months.map((item) => (
                  <li key={item.period}>
                    <strong>{item.period}.</strong> {item.doThis}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section style={{ marginTop: 16 }}>
        <h2>Como resolver cada bloqueio</h2>
        <div className="grid">
          {blockersHowTo.map((item) => (
            <article className="card" key={item.problem}>
              <h3>{item.problem}</h3>
              <p>{item.why}</p>
              <ol>
                {item.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p>
                <strong>Pronto quando:</strong> {item.doneWhen}
              </p>
            </article>
          ))}
        </div>
      </section>

      <article className="card" style={{ marginTop: 16 }}>
        <h2>Se isso acontecer, faça isto</h2>
        <ul>
          {ifThen.map((item) => (
            <li key={item.if}>
              <strong>{item.if}.</strong> {item.then}
            </li>
          ))}
        </ul>
      </article>

      <section style={{ marginTop: 24 }}>
        <h2>Checklist das 16 tarefas</h2>
        <p className="muted">Cada tarefa traz o passo a passo e o critério de pronto.</p>
        <div className="timeline">
          {tasks.map((task) => (
            <label className={`task ${checks[task.id] ? 'done' : ''}`} key={task.id}>
              <input type="checkbox" checked={Boolean(checks[task.id])} onChange={() => onToggle(task.id)} />
              <span>
                <div className="pills">
                  <span className="pill">{task.phase}</span>
                  <span className="pill">{task.monthLabel}</span>
                </div>
                <h3>{task.title}</h3>
                <p className="muted">{task.detail}</p>
                <ol>
                  {task.how.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <p>
                  <strong>Pronto quando:</strong> {task.doneWhen}
                </p>
              </span>
            </label>
          ))}
        </div>
      </section>
    </>
  )
}

function Dossie() {
  const [query, setQuery] = useState('')
  const filtered = playbookSections.filter((section) => {
    const haystack = [
      section.title,
      section.lead,
      ...section.facts,
      ...section.doThis,
      ...(section.table ? section.table.headers.concat(section.table.rows.flat()) : []),
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(query.trim().toLowerCase())
  })

  return (
    <>
      <div className="kicker">Tudo o que o plano exige</div>
      <h1>{playbookIntro.title}</h1>
      <p className="lead">{playbookIntro.lead}</p>
      <div className="notice" style={{ marginBottom: 16 }}>
        {playbookIntro.honesty} A ordem de execução continua no <a href="#/guia">guia passo a passo</a>. Materiais e
        quantidades continuam no <a href="#/estudos">guia de estudos</a>.
      </div>
      <article className="card" style={{ marginBottom: 16 }}>
        <label htmlFor="dossie-busca">Buscar no dossiê</label>
        <input
          id="dossie-busca"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Pathway, OET, SOAP, J-1, B-1, Step 2..."
        />
        <div className="pills" style={{ marginTop: 12 }}>
          {playbookSections.map((section) => (
            <button
              className="pill"
              type="button"
              key={section.id}
              onClick={() => document.getElementById(`dossie-${section.id}`)?.scrollIntoView({ behavior: 'smooth' })}
            >
              {section.title}
            </button>
          ))}
        </div>
        <p className="muted" style={{ marginTop: 12 }}>
          {filtered.length} de {playbookSections.length} seções visíveis.
        </p>
      </article>
      {filtered.map((section) => (
        <article className="card playbook-section" id={`dossie-${section.id}`} key={section.id}>
          <h2>{section.title}</h2>
          <p>{section.lead}</p>
          <h3>O que precisa estar claro</h3>
          <ul>
            {section.facts.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {section.table ? (
            <div className="table-wrap">
              <table className="wide-table">
                <thead>
                  <tr>
                    {section.table.headers.map((header) => (
                      <th key={header}>{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row) => (
                    <tr key={row.join('|')}>
                      {row.map((cell) => (
                        <td key={cell}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
          <h3>O que fazer</h3>
          <ol>
            {section.doThis.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <p className="muted">
            Fontes:{' '}
            {section.sources.map((source, index) => (
              <span key={source.url}>
                {index > 0 ? ' · ' : ''}
                <a href={source.url} target="_blank" rel="noreferrer">
                  {source.label}
                </a>
              </span>
            ))}
          </p>
        </article>
      ))}
      {filtered.length === 0 ? (
        <article className="card">
          <p>Nenhuma seção bate com essa busca. Tente Pathway, OET, Match, J-1 ou Step 1.</p>
        </article>
      ) : null}
    </>
  )
}

function Guia({
  checks,
  onToggle,
}: {
  checks: Record<string, boolean>
  onToggle: (id: string) => void
}) {
  const done = guideSteps.filter((step) => checks[step.id]).length
  const phases = [...new Set(guideSteps.map((step) => step.phase))]

  return (
    <>
      <div className="kicker">Caminho completo</div>
      <h1>{guideIntro.title}</h1>
      <p className="lead">{guideIntro.lead}</p>
      <div className="notice" style={{ marginBottom: 16 }}>
        {guideIntro.rule} {guideIntro.honesty} Quantidades de questão, livro e inglês estão no{' '}
        <a href="#/estudos">guia de estudos</a>. Regras oficiais de tentativa, Pathway, ranking, visto B-1 e J-1 estão no{' '}
        <a href="#/dossie">dossiê completo</a>.
      </div>
      <article className="card" style={{ marginBottom: 16 }}>
        <div className="stat">
          {done}/{guideSteps.length}
          <small>Passos concluídos neste navegador</small>
        </div>
        <div className="pills" style={{ marginTop: 12 }}>
          {phases.map((phase) => (
            <button
              className="pill"
              type="button"
              key={phase}
              onClick={() => document.getElementById(`guia-${phase}`)?.scrollIntoView({ behavior: 'smooth' })}
            >
              {phase}
            </button>
          ))}
        </div>
      </article>

      {guideSteps.map((step, index) => (
        <article
          className={`card guide-step ${checks[step.id] ? 'done' : ''}`}
          id={index === 0 || guideSteps[index - 1].phase !== step.phase ? `guia-${step.phase}` : `passo-${step.n}`}
          key={step.id}
        >
          <div className="pills">
            <span className="pill">Passo {step.n}</span>
            <span className="pill">{step.phase}</span>
            <span className="pill">{step.when}</span>
          </div>
          <h2>{step.title}</h2>
          <p>{step.why}</p>
          <h3>O que ter em mãos</h3>
          <ul>
            {step.need.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3>O que fazer, nesta ordem</h3>
          <ol>
            {step.actions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <p>
            <strong>Custo:</strong> {step.cost}
          </p>
          <p>
            <strong>Pronto quando:</strong> {step.doneWhen}
          </p>
          <h3>Erros que atrasam o ciclo</h3>
          <ul>
            {step.mistakes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <label className="check">
            <input type="checkbox" checked={Boolean(checks[step.id])} onChange={() => onToggle(step.id)} />
            Marcar o passo {step.n} como concluído
          </label>
        </article>
      ))}

      <article className="card" style={{ marginTop: 16 }}>
        <h2>Calendário de estudo do Step 1 e do Step 2</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Quando</th>
                <th>Foco</th>
                <th>O que fazer</th>
              </tr>
            </thead>
            <tbody>
              {studyWeeks.map((row) => (
                <tr key={row.week}>
                  <td>{row.week}</td>
                  <td>{row.focus}</td>
                  <td>{row.work}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>

      <section style={{ marginTop: 16 }}>
        <h2>Modelos para copiar</h2>
        <div className="grid">
          {guideTemplates.map((item) => (
            <article className="card" key={item.id}>
              <h3>{item.title}</h3>
              <pre className="template">{item.body}</pre>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

function Siglas() {
  const [query, setQuery] = useState('')
  const groups = [...new Set(glossary.map((item) => item.grupo))]
  const filtered = glossary.filter((item) => {
    const hay = `${item.sigla} ${item.nome} ${item.plain} ${item.noSeuCaso}`.toLowerCase()
    return hay.includes(query.trim().toLowerCase())
  })

  return (
    <>
      <div className="kicker">Linguagem do processo</div>
      <h1>Siglas e termos</h1>
      <p className="lead">
        O plano usa nomes americanos. Aqui cada um aparece com o significado em português e o que ele exige de você agora.
      </p>
      <div className="field" style={{ marginBottom: 16, maxWidth: 420 }}>
        <label htmlFor="busca-sigla">Buscar sigla ou termo</label>
        <input
          id="busca-sigla"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ex.: USCE, NIW, Pathway"
        />
      </div>
      {groups.map((group) => {
        const items = filtered.filter((item) => item.grupo === group)
        if (!items.length) return null
        return (
          <section className="card" key={group} style={{ marginBottom: 16 }}>
            <h2>{group}</h2>
            <div className="glossary">
              {items.map((item) => (
                <article key={item.sigla}>
                  <h3>
                    {item.sigla}
                    <small>{item.nome}</small>
                  </h3>
                  <p>{item.plain}</p>
                  <p className="muted">
                    <strong>No seu caso:</strong> {item.noSeuCaso}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )
      })}
      {!filtered.length ? <p>Nenhum termo encontrado para essa busca.</p> : null}
    </>
  )
}

function Estudos({ focus, specialty }: { focus: string[]; specialty: string }) {
  return (
    <>
      <div className="kicker">Preparação</div>
      <h1>Guia de estudos</h1>
      <p className="lead">
        Foco atual: {focus.length ? focus.join(', ') : 'manter nota, inglês e produção científica'}. Especialidade-alvo:{' '}
        {specialty}. Step 1 é a prova de ciências básicas. Step 2 CK é a prova clínica com nota. OET Medicine é o inglês
        clínico. Para anestesiologia, a meta de Step 2 é 255 ou mais. Os nomes dos materiais estão em{' '}
        <a href="#/siglas">Siglas e termos</a>.
      </p>
      <article className="card" style={{ marginBottom: 16 }}>
        <h2>O que comprar e em que quantidade</h2>
        <p className="muted">
          Com CET, plantão e aula, o limite real do USMLE é 20 a 25 horas por semana. Some 2 horas de inglês geral e 3
          horas de medicina em inglês. Não compre banco extra. Termine o material abaixo. Preço e quantidade foram lidos
          em dezembro de 2026; confira no dia da compra.
        </p>
        <h3>Ordem de compra</h3>
        <div className="grid grid-2">
          {studyBuyOrder.map((block) => (
            <section key={block.when}>
              <h3>{block.when}</h3>
              <ul>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <h3>Ritmo de questões</h3>
        <div className="table-wrap">
          <table className="wide-table">
            <thead>
              <tr>
                <th>Fase</th>
                <th>Questões</th>
                <th>O resto do tempo</th>
              </tr>
            </thead>
            <tbody>
              {studyPace.map((row) => (
                <tr key={row.phase}>
                  <td>{row.phase}</td>
                  <td>{row.questions}</td>
                  <td>{row.other}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
      {studyKits.map((kit) => (
        <article className="card" key={kit.exam} style={{ marginBottom: 16 }}>
          <div className="pills">
            <span className="pill">{kit.when}</span>
          </div>
          <h2>{kit.exam}</h2>
          <p>{kit.buy}</p>
          <div className="table-wrap">
            <table className="wide-table">
              <thead>
                <tr>
                  <th>Material</th>
                  <th>Quantidade</th>
                  <th>Tamanho</th>
                  <th>Como usar</th>
                </tr>
              </thead>
              <tbody>
                {kit.items.map((item) => (
                  <tr key={item.name}>
                    <td>{item.name}</td>
                    <td>{item.qty}</td>
                    <td>{item.amount}</td>
                    <td>{item.how}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      ))}
      <div className="grid">
        {studyModules.map((mod) => (
          <article className="card" key={mod.id}>
            <div className="pills">
              <span className="pill">{mod.duration}</span>
              {focus.includes(mod.title) || focus.some((item) => mod.title.includes(item)) ? (
                <span className="pill medio">prioridade agora</span>
              ) : null}
            </div>
            <h2>{mod.title}</h2>
            <p>
              <strong>Meta:</strong> {mod.target}
            </p>
            <p>{mod.why}</p>
            <h3>Materiais</h3>
            <ul>
              {mod.resources.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3>Ritmo semanal</h3>
            <ul>
              {mod.weekly.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              <strong>Quando marcar a prova:</strong> {mod.ready}
            </p>
          </article>
        ))}
      </div>
    </>
  )
}

function Documentos({ checks, onToggle }: { checks: Record<string, boolean>; onToggle: (id: string) => void }) {
  return (
    <>
      <div className="kicker">Dossiê</div>
      <h1>Documentos e complementos</h1>
      <p className="lead">
        Checklist único para não depender de várias fontes. Marque o que já está separado. WDOMS é o diretório da
        faculdade. MyIntealth é o portal da certificação. FSMB é o portal das provas. ERAS é a aplicação da residência.
        NRMP é o Match.
      </p>
      {documents.map((group) => (
        <section className="card" key={group.group} style={{ marginBottom: 16 }}>
          <h2>{group.group}</h2>
          <div className="checks">
            {group.items.map((item) => (
              <label className="check" key={item.id}>
                <input type="checkbox" checked={Boolean(checks[item.id])} onChange={() => onToggle(item.id)} />
                {item.label}
              </label>
            ))}
          </div>
        </section>
      ))}
    </>
  )
}

function Custos({ budget }: { budget: number }) {
  const [programs, setPrograms] = useState(100)
  const eras = programs <= 30 ? programs * 11 : 30 * 11 + (programs - 30) * 30
  const official = fees.reduce((sum, item) => sum + item.usd, 0)
  const study = studyFees.reduce((sum, item) => sum + item.usd, 0)
  const total = official + eras
  return (
    <>
      <div className="kicker">Orçamento</div>
      <h1>Custos oficiais do caminho clínico</h1>
      <p className="lead">
        Taxas lidas nas páginas oficiais em dezembro de 2026. O total oficial inclui o caminho até o J-1. O material de
        estudo com preço conferido aparece na tabela seguinte. Pathoma, livros de inglês, USCE, viagem, tradução e
        advogado ainda precisam ser cotados no dia da compra. Em anestesiologia a lista de programas tende a ser longa.
        ERAS é o sistema de aplicação. USMLE é a série de provas. OET é o inglês clínico.
      </p>
      <div className="grid grid-3">
        <article className="card">
          <div className="stat">
            {money(official)}
            <small>Taxas fixas listadas abaixo</small>
          </div>
        </article>
        <article className="card">
          <div className="stat">
            {money(eras)}
            <small>ERAS para {programs} programas</small>
          </div>
        </article>
        <article className="card">
          <div className="stat">
            {money(total)}
            <small>Total oficial estimado</small>
          </div>
        </article>
      </div>
      <article className="card" style={{ marginTop: 16 }}>
        <div className="stat">
          {money(study)}
          <small>Material de estudo com preço conferido</small>
        </div>
        <p className="muted">
          Soma First Aid, os dois UWorld de 360 dias, 10 NBME e Sketchy de 12 meses. Pathoma, Grammar in Use, livros de
          medicina em inglês e OET ficam de fora desta soma. OET está em dólar australiano na tabela oficial.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Material</th>
                <th>Valor</th>
                <th>Fonte</th>
              </tr>
            </thead>
            <tbody>
              {studyFees.map((item) => (
                <tr key={item.item}>
                  <td>{item.item}</td>
                  <td>{money(item.usd)}</td>
                  <td>{item.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
      <article className="card" style={{ marginTop: 16 }}>
        <label htmlFor="programs">Quantos programas no ERAS</label>
        <input
          id="programs"
          type="number"
          min={1}
          max={200}
          value={programs}
          onChange={(e) => setPrograms(Number(e.target.value))}
        />
        <p className="muted">
          Em 2027 o ERAS cobra US$ 11 por programa até 30 e US$ 30 a partir do 31º, por especialidade. Orçamento
          informado no diagnóstico: {money(budget)}. Se esse valor estiver perto de US$ 15 mil, ele cobre as taxas e
          deixa USCE e viagem descobertos.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Valor</th>
                <th>Fonte</th>
              </tr>
            </thead>
            <tbody>
              {fees.map((item) => (
                <tr key={item.item}>
                  <td>{item.item}</td>
                  <td>{money(item.usd)}</td>
                  <td>{item.note}</td>
                </tr>
              ))}
              <tr>
                <td>OET Medicine fora dos EUA</td>
                <td>AU$ 587</td>
                <td>OET</td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>
      <article className="card" style={{ marginTop: 16 }}>
        <h2>Taxas condicionais, fora do total fixo</h2>
        <p className="muted">
          Estas taxas só entram se a situação acontecer. Elas não estão na soma oficial acima. Confira o valor no dia.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Valor lido</th>
                <th>Quando entra</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>NRMP, taxa extra depois do prazo padrão</td>
                <td>US$ 50</td>
                <td>Registro depois de 29 de janeiro no ciclo 2027</td>
              </tr>
              <tr>
                <td>NRMP, cada rank acima de 20</td>
                <td>US$ 30</td>
                <td>Lista principal ou suplementar acima de 20 códigos, até 300</td>
              </tr>
              <tr>
                <td>NRMP, lista com 100 a 150 ranks</td>
                <td>US$ 50</td>
                <td>Taxa extra de comprimento da lista</td>
              </tr>
              <tr>
                <td>NRMP, lista com 151 a 200 ranks</td>
                <td>US$ 100</td>
                <td>Taxa extra de comprimento da lista</td>
              </tr>
              <tr>
                <td>NRMP, lista com 201 a 250 ranks</td>
                <td>US$ 150</td>
                <td>Taxa extra de comprimento da lista</td>
              </tr>
              <tr>
                <td>NRMP, lista com 251 a 300 ranks</td>
                <td>US$ 200</td>
                <td>Taxa extra de comprimento da lista</td>
              </tr>
              <tr>
                <td>USMLE, extensão única de elegibilidade</td>
                <td>US$ 70</td>
                <td>Pedido até 25 dias depois do fim do período original de 3 meses</td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>
    </>
  )
}

function Fontes() {
  return (
    <>
      <div className="kicker">Método</div>
      <h1>Fontes, método e limites</h1>
      <p className="lead">
        O site reúne o cruzamento acadêmico, o MedHub e as estatísticas oficiais. Sempre confirme prazo, taxa e regra na
        fonte oficial antes de pagar ou protocolar.
      </p>
      <article className="card">
        <h2>Como as taxas foram lidas</h2>
        <ul>
          <li>Match geral: percentual de candidatos ativos que fizeram match, publicado pelo NRMP.</li>
          <li>Anestesiologia: 82 matches de IMG estrangeiro ÷ 243 que ranquearam a especialidade = 33,7%.</li>
          <li>USMLE: percentual de aprovação publicado pela própria USMLE.</li>
          <li>I-140: aprovações ÷ (aprovações + negativas) no ano fiscal 2026.</li>
          <li>
            Índice pessoal: começa no piso da especialidade e aplica penalidades enquanto faltarem Step 1, Step 2, OET e
            USCE. O teto fica em 38/100 até haver nota e experiência americana.
          </li>
        </ul>
      </article>
      <div className="grid" style={{ marginTop: 16 }}>
        {sources.map((source) => (
          <article className="card" key={source.url}>
            <h2>
              <a href={source.url} target="_blank" rel="noreferrer">
                {source.name}
              </a>
            </h2>
            <p>{source.use}</p>
          </article>
        ))}
      </div>
      <p className="footer-note">
        Aviso: conteúdo educativo, atualizado em {DATA_AS_OF}. Regras de visto, taxas e filas mudam. Decisões de
        imigração pedem conferência oficial e, quando houver protocolo, orientação jurídica.
      </p>
    </>
  )
}
