import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { documents, fees, pathways, planTasks, sources, studyModules } from './data/content'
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
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'caminhos', label: 'Caminhos e chances' },
  { id: 'estatisticas', label: 'Estatísticas' },
  { id: 'plano', label: 'Plano 2027–2029' },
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

  useEffect(() => {
    setProfile(loadProfile())
    setTaskChecks(loadChecks('tasks'))
    setDocChecks(loadChecks('docs'))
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

  return (
    <div className="app">
      <a className="skip" href="#conteudo">
        Ir para o conteúdo
      </a>
      <aside className="sidebar">
        <a className="brand" href="#/inicio">
          <span className="brand-mark" aria-hidden="true">
            EUA
          </span>
          <span>
            <strong>Rota EUA</strong>
            <span>Guia médico de imigração</span>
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

      <main className="main" id="conteudo">
        {page === 'inicio' && (
          <Home analysis={analysis} profile={profile} doneTasks={doneTasks} totalTasks={visibleTasks.length} go={go} />
        )}
        {page === 'diagnostico' && <Diagnostico profile={profile} onSave={updateProfile} />}
        {page === 'caminhos' && <Caminhos analysis={analysis} />}
        {page === 'estatisticas' && <Estatisticas />}
        {page === 'plano' && (
          <Plano tasks={visibleTasks} checks={taskChecks} onToggle={toggleTask} analysis={analysis} />
        )}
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
  go,
}: {
  analysis: ReturnType<typeof analyze>
  profile: Profile
  doneTasks: number
  totalTasks: number
  go: (id: PageId) => void
}) {
  return (
    <>
      <header className="topbar">
        <div>
          <div className="kicker">Plano a partir de dezembro de 2026</div>
          <h1>Imigração médica para os EUA, em um só lugar.</h1>
          <p className="lead">
            {profile.name ? `${profile.name}, o` : 'O'} horizonte de 2 a 3 anos serve para entrar no sistema americano. Para clinicar, a meta realista é o Match{' '}
            {analysis.targetMatchYear} e o início da residência em {analysis.residencyStart}. O green card vem depois,
            com números oficiais e o próximo passo já escolhido.
          </p>
        </div>
        <button className="btn" type="button" onClick={() => go('diagnostico')}>
          Atualizar meu perfil
        </button>
      </header>

      <section className="grid grid-4" aria-label="Indicadores principais">
        <article className="card">
          <div className="stat">
            {analysis.matchIndex}
            <small>Índice de preparação para o Match</small>
          </div>
        </article>
        <article className="card">
          <div className="stat">
            54,4%
            <small>Match 2026 de IMG com visto</small>
          </div>
        </article>
        <article className="card">
          <div className="stat">
            47,4%
            <small>NIW, decisões do FY2026</small>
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
            <span className="pill">{analysis.matchBand}</span>
            <span className="pill">Match {analysis.targetMatchYear}</span>
          </div>
        </article>
        <article className="card">
          <h2>Próximos passos</h2>
          <ol>
            {analysis.nextSteps.map((step) => (
              <li key={step.title}>
                <strong>{step.title}.</strong> {step.detail}{' '}
                <a href={`#/${step.page}`}>Abrir</a>
              </li>
            ))}
          </ol>
        </article>
      </section>

      <section className="card" style={{ marginTop: 16 }}>
        <h2>O que já está adiantado</h2>
        <p>
          Lattes, ORCID e Google Scholar entram como base acadêmica. Isso ajuda o Match e o NIW, mas ainda não substitui
          USMLE, OET, USCE, cartas e um empreendimento com impacto verificável.
        </p>
        <div className="pills">
          <span className={`pill ${profile.lattes ? 'ok' : ''}`}>Lattes {profile.lattes ? 'atualizado' : 'pendente'}</span>
          <span className={`pill ${profile.orcid ? 'ok' : ''}`}>ORCID {profile.orcid ? 'atualizado' : 'pendente'}</span>
          <span className={`pill ${profile.scholar ? 'ok' : ''}`}>
            Scholar {profile.scholar ? 'atualizado' : 'pendente'}
          </span>
        </div>
      </section>

      <div className="notice" style={{ marginTop: 16 }}>
        {analysis.warnings[0]} {analysis.warnings[1]}
      </div>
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
      <h1>Diagnóstico do seu ponto de partida</h1>
      <p className="lead">
        Preencha o que já sabe. O site recalcula o índice, o Match-alvo, os caminhos de green card e o foco de estudo.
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
          <label htmlFor="pubs">Publicações, abstracts e apresentações</label>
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
              <input type="checkbox" checked={form.residencyBrazil} onChange={(e) => set('residencyBrazil', e.target.checked)} />
              Tenho residência médica no Brasil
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
      <div className="kicker">Análise</div>
      <h1>Chances por tipo de aplicação</h1>
      <p className="lead">
        Cada cartão separa a taxa oficial do grupo e o encaixe do seu perfil. A taxa oficial descreve decisões passadas.
        O encaixe usa o seu diagnóstico.
      </p>
      <article className="card" style={{ marginBottom: 16 }}>
        <h2>Índice de preparação para o Match: {analysis.matchIndex}/100</h2>
        <div className="bar" aria-hidden="true">
          <span style={{ width: `${analysis.matchIndex}%` }} />
        </div>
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
        Os números abaixo vêm de NRMP, USMLE, USCIS e do Visa Bulletin. Taxas de green card foram calculadas como
        aprovações divididas por aprovações mais negativas no período.
      </p>

      <section className="grid grid-3">
        <article className="card">
          <div className="stat">
            {pct(match2026.nonUsImgMatchRate)}
            <small>Match PGY-1 de IMG estrangeiro, 2026</small>
          </div>
        </article>
        <article className="card">
          <div className="stat">
            {pct(match2026.nonUsImgVisaNeededRate)}
            <small>Mesmo grupo, quando precisava de visto</small>
          </div>
        </article>
        <article className="card">
          <div className="stat">
            {pct(usmle.step2ImgFirst2024_25)}
            <small>Step 2 CK, IMG de primeira viagem, 2024–25</small>
          </div>
        </article>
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
        <p className="muted">Fonte: {match2026.source}.</p>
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
      <h1>Plano de 2027 a 2029</h1>
      <p className="lead">
        Meta operacional: Match {analysis.targetMatchYear}, residência em {analysis.residencyStart}. Marque o que já
        cumpriu. O progresso fica salvo neste navegador.
      </p>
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
            </span>
          </label>
        ))}
      </div>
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
        {specialty}.
      </p>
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
      <p className="lead">Checklist único para não depender de várias fontes. Marque o que já está separado.</p>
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
  const [programs, setPrograms] = useState(80)
  const eras = programs <= 30 ? programs * 11 : 30 * 11 + (programs - 30) * 30
  const official = fees.reduce((sum, item) => sum + item.usd, 0)
  const total = official + eras
  return (
    <>
      <div className="kicker">Orçamento</div>
      <h1>Custos oficiais do caminho clínico</h1>
      <p className="lead">
        Taxas lidas nas páginas oficiais em dezembro de 2026. Material de estudo, USCE, viagem, tradução e advogado ficam
        de fora e costumam superar as taxas.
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
          informado no diagnóstico: {money(budget)}.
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
    </>
  )
}

function Fontes() {
  return (
    <>
      <div className="kicker">Método</div>
      <h1>Fontes, método e limites</h1>
      <p className="lead">
        O site reúne o que um médico brasileiro precisa para executar o plano. Sempre confirme prazo, taxa e regra na
        fonte oficial antes de pagar ou protocolar.
      </p>
      <article className="card">
        <h2>Como as taxas foram lidas</h2>
        <ul>
          <li>Match: percentual de candidatos ativos que fizeram match, publicado pelo NRMP.</li>
          <li>USMLE: percentual de aprovação publicado pela própria USMLE.</li>
          <li>I-140: aprovações ÷ (aprovações + negativas) no ano fiscal 2026.</li>
          <li>Índice pessoal: parte da taxa do grupo e ajusta fatores publicados, como especialidade, nota, USCE e YOG.</li>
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
