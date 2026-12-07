import { useEffect, useMemo, useRef, useState } from 'react'
import { profile, projects } from './data/projects.js'

const PHASE_FILTERS = [
  { id: 'all', label: '전체 보기', match: () => true },
  { id: 'foundation', label: '기초 · 게임 (4~7주)', match: (p) => p.week <= 7 },
  { id: 'react-api', label: 'React · API (8~10주)', match: (p) => p.week >= 8 && p.week <= 10 },
  { id: 'security', label: '보안 · 암호화 (11~12주)', match: (p) => p.week >= 11 },
]

function getSystemDark() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function readStoredScheme() {
  try {
    const val = localStorage.getItem('color-scheme')
    return val === 'light' || val === 'dark' ? val : null
  } catch {
    return null
  }
}

function applySchemeMeta(scheme) {
  const meta = document.querySelector('meta[name="color-scheme"]')
  if (meta) {
    meta.content = scheme ?? 'light dark'
  }
}

function App() {
  const [activePhase, setActivePhase] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)
  const [systemDark, setSystemDark] = useState(getSystemDark)
  const [storedScheme, setStoredScheme] = useState(readStoredScheme)

  const dialogRef = useRef(null)

  const effectiveDark = storedScheme ? storedScheme === 'dark' : systemDark

  // Sync system preference changes & cross-tab storage overrides (dark-mode-toggle guide)
  useEffect(() => {
    const mql = window.matchMedia('(prefers-color-scheme: dark)')
    const onMediaChange = (event) => {
      setSystemDark(event.matches)
    }
    const onStorage = (event) => {
      if (event.key === 'color-scheme') {
        const next = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null
        setStoredScheme(next)
        applySchemeMeta(next)
      }
    }

    mql.addEventListener('change', onMediaChange)
    window.addEventListener('storage', onStorage)
    return () => {
      mql.removeEventListener('change', onMediaChange)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  // Keep <meta name="color-scheme"> synchronized
  useEffect(() => {
    applySchemeMeta(storedScheme)
  }, [storedScheme])

  // Open native modal dialog with showModal() when a project is selected
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (selectedProject && !dialog.open) {
      dialog.showModal()
    }
  }, [selectedProject])

  // Progressive enhancement fallback for browsers without native `closedby="any"`
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return

    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect()
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      )
    }

    let pressedOutside = false
    const onPointerDown = (event) => {
      pressedOutside = isOutside(event)
    }
    const onPointerUp = (event) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close()
      }
      pressedOutside = false
    }

    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('pointerup', onPointerUp)
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('pointerup', onPointerUp)
    }
  }, [])

  const toggleColorScheme = () => {
    const target = effectiveDark ? 'light' : 'dark'
    const systemScheme = systemDark ? 'dark' : 'light'

    // If target matches system preference, remove stored override instead of pinning it
    const nextStored = target === systemScheme ? null : target
    setStoredScheme(nextStored)
    applySchemeMeta(nextStored)

    try {
      if (nextStored) {
        localStorage.setItem('color-scheme', nextStored)
      } else {
        localStorage.removeItem('color-scheme')
      }
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }

  const filteredProjects = useMemo(() => {
    const current = PHASE_FILTERS.find((f) => f.id === activePhase) ?? PHASE_FILTERS[0]
    return projects.filter(current.match)
  }, [activePhase])

  const deployedCount = useMemo(
    () => projects.filter((p) => Boolean(p.url)).length,
    [],
  )

  const weekSpan = useMemo(() => {
    if (projects.length === 0) return ''
    const weeks = projects.map((p) => p.week)
    return `${Math.min(...weeks)}~${Math.max(...weeks)}주차`
  }, [])

  const handleDialogClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = ''
    }
    setSelectedProject(null)
  }

  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link">
        본문으로 건너뛰기
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a href="#main-content" className="brand-link">
            <span className="brand-mark" aria-hidden="true">
              {'</>'}
            </span>
            <span className="brand-text">26-w13-portfolio</span>
          </a>

          <nav className="header-nav" aria-label="주요 메뉴">
            <a href="#projects" className="nav-link">
              결과물
            </a>
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link"
              >
                GitHub
              </a>
            )}
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleColorScheme}
              aria-pressed={Boolean(storedScheme)}
            >
              <span aria-hidden="true">{effectiveDark ? '☀️' : '🌙'}</span>
              <span>{effectiveDark ? '라이트 모드' : '다크 모드'}</span>
            </button>
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">웹콘텐츠 제작 · 기말 포트폴리오</p>
              <h1 className="hero-title">
                {profile.name || '이름을 입력하세요'}
              </h1>
              <p className="hero-intro">
                {profile.intro || 'src/data/projects.js에서 한 줄 소개를 입력하세요'}
              </p>

              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">
                  결과물 {projects.length}개 살펴보기
                </a>
                {profile.github && (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    GitHub 프로필
                  </a>
                )}
              </div>
            </div>

            <dl className="stats-panel" aria-label="포트폴리오 요약 지표">
              <div className="stat-item">
                <dt>총 결과물</dt>
                <dd>{projects.length}개</dd>
              </div>
              <div className="stat-item">
                <dt>배포 완료</dt>
                <dd>{deployedCount}개</dd>
              </div>
              <div className="stat-item">
                <dt>실습 기간</dt>
                <dd>{weekSpan}</dd>
              </div>
            </dl>
          </div>
        </section>

        <section id="projects" className="gallery-section">
          <div className="container">
            <div className="section-heading-row">
              <div>
                <h2 className="section-title">주차별 결과물 갤러리</h2>
                <p className="section-subtitle">
                  카드를 선택해 자세한 배운 점과 실행 화면을 확인하거나, 배포 사이트로 바로 이동할 수 있습니다.
                </p>
              </div>

              <div className="filter-group" role="group" aria-label="주차별 필터">
                {PHASE_FILTERS.map((filter) => {
                  const count = projects.filter(filter.match).length
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      className="filter-pill"
                      aria-pressed={activePhase === filter.id}
                      onClick={() => setActivePhase(filter.id)}
                    >
                      <span>{filter.label}</span>
                      <span className="filter-count">{count}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="project-grid">
              {filteredProjects.map((project, index) => {
                const isReady = Boolean(project.url)
                const hasImage = Boolean(project.image)

                return (
                  <article key={project.repo} className="project-card">
                    {hasImage ? (
                      <img
                        src={`./screenshots/${project.image}`}
                        alt={`${project.title} 실행 화면 스크린샷`}
                        width={1280}
                        height={800}
                        fetchPriority={index < 2 ? 'high' : undefined}
                        loading={index < 2 ? undefined : 'lazy'}
                        decoding="async"
                        className="card-media"
                      />
                    ) : (
                      <div className="card-placeholder" aria-hidden="true">
                        <span className="placeholder-week">{project.week}주차</span>
                        <span className="placeholder-label">배포 준비 중</span>
                      </div>
                    )}

                    <header className="card-header">
                      <div className="card-meta">
                        <span className="week-badge">{project.week}주차</span>
                        <span
                          className={
                            isReady ? 'status-badge is-live' : 'status-badge is-pending'
                          }
                        >
                          {isReady ? '배포 완료' : '준비 중'}
                        </span>
                      </div>
                      <h3 className="card-title">{project.title}</h3>
                    </header>

                    <div className="card-body">
                      <p className="card-summary">
                        {project.summary || '결과물 설명이 아직 작성되지 않았습니다.'}
                      </p>
                      <p className="card-learned">
                        <span className="learned-label">배운 점</span>
                        {project.learned || '회고 내용이 아직 작성되지 않았습니다.'}
                      </p>
                      <ul className="tool-list" aria-label="사용한 기술과 도구">
                        {project.tools.map((tool) => (
                          <li key={tool} className="tool-tag">
                            {tool}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <footer className="card-footer">
                      {isReady ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="card-btn card-btn-primary"
                        >
                          배포 사이트
                          <span className="visually-hidden">
                            ({project.title} 새 창에서 열기)
                          </span>
                        </a>
                      ) : (
                        <span className="card-btn is-disabled" aria-disabled="true">
                          준비 중
                        </span>
                      )}

                      {project.code && (
                        <a
                          href={project.code}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="card-btn card-btn-secondary"
                        >
                          저장소
                          <span className="visually-hidden">
                            ({project.title} GitHub 저장소 새 창에서 열기)
                          </span>
                        </a>
                      )}

                      <button
                        type="button"
                        className="card-btn card-btn-ghost"
                        onClick={() => setSelectedProject(project)}
                      >
                        자세히
                        <span className="visually-hidden">
                          ({project.title} 상세 정보 보기)
                        </span>
                      </button>
                    </footer>
                  </article>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            © 2026 {profile.name || '백승원'} · 한국폴리텍대학 강서캠퍼스 사이버보안과 웹콘텐츠 제작 포트폴리오
          </p>
          {profile.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              GitHub ({profile.github.replace('https://github.com/', '@')})
            </a>
          )}
        </div>
      </footer>

      <dialog
        ref={dialogRef}
        className="project-dialog"
        closedby="any"
        aria-labelledby="dialog-title"
        onClose={handleDialogClose}
      >
        {selectedProject && (
          <div className="dialog-surface">
            <div className="dialog-header">
              <div className="dialog-heading-group">
                <span className="week-badge">{selectedProject.week}주차</span>
                <h1 id="dialog-title" className="dialog-title">
                  {selectedProject.title}
                </h1>
              </div>
              <form method="dialog">
                <button type="submit" className="dialog-close" aria-label="상세 창 닫기">
                  ✕
                </button>
              </form>
            </div>

            {selectedProject.image ? (
              <img
                src={`./screenshots/${selectedProject.image}`}
                alt={`${selectedProject.title} 전체 실행 화면`}
                width={1280}
                height={800}
                fetchPriority="low"
                decoding="async"
                className="dialog-media"
              />
            ) : (
              <div className="dialog-placeholder" aria-hidden="true">
                <span>{selectedProject.week}주차 결과물 — 배포 준비 중</span>
              </div>
            )}

            <div className="dialog-content">
              <div className="dialog-block">
                <h2>한 줄 설명</h2>
                <p>{selectedProject.summary || '아직 설명이 작성되지 않았습니다.'}</p>
              </div>

              <div className="dialog-block">
                <h2>배운 점</h2>
                <p>{selectedProject.learned || '아직 회고가 작성되지 않았습니다.'}</p>
              </div>

              <div className="dialog-block">
                <h2>사용 도구 · 기술</h2>
                <ul className="tool-list">
                  {selectedProject.tools.map((tool) => (
                    <li key={tool} className="tool-tag">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="dialog-actions">
              {selectedProject.url ? (
                <a
                  href={selectedProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  배포 사이트 열기
                </a>
              ) : (
                <span className="card-btn is-disabled">배포 준비 중</span>
              )}

              {selectedProject.code && (
                <a
                  href={selectedProject.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  GitHub 저장소 보기
                </a>
              )}

              <form method="dialog" className="dialog-close-form">
                <button type="submit" className="btn btn-ghost">
                  닫기
                </button>
              </form>
            </div>
          </div>
        )}
      </dialog>
    </div>
  )
}

export default App
