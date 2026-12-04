import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import About from './sections/About/About'
import Projects from './sections/Projects/Projects'
import Skills from './sections/Skills/Skills'
import Credentials from './sections/Credentials/Credentials'
import ProjectDetail from './pages/ProjectDetail'
import { projects } from './data/projects'
import { useReducedMotion } from './hooks/useReducedMotion'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import './styles/tokens.css'
import './styles/global.css'
import './styles/responsive.css'

const BlackHoleExperience = lazy(() => import('./sections/BlackHole/BlackHoleExperience'))

type Theme = 'dark' | 'light'
type Language = 'en' | 'vi'
type SectionId = 'home' | 'about' | 'work' | 'skills' | 'credentials' | 'contact'
const sectionIds: SectionId[] = ['home', 'about', 'work', 'skills', 'credentials', 'contact']

const copy = {
  en: {
    nav: ['ABOUT', 'PROJECTS', 'SKILLS', 'CREDENTIALS', 'CONTACT'],
    dock: ['HOME', 'ABOUT', 'PROJECTS', 'SKILLS', 'PROOF', 'CONTACT'],
    theme: ['LIGHT MODE', 'DARK MODE'], motion: ['MOTION ON', 'MOTION OFF'], language: 'TIẾNG VIỆT',
    role: 'ASPIRING BACKEND ENGINEER', kicker: "HELLO, I'M",
    headline: <>Building reliable<span className="headline-muted"> systems.</span><br />Engineering<br /><span className="headline-accent">meaningful solutions.</span></>,
    description: 'I want to become a Backend Engineer who builds reliable, maintainable, and scalable software systems. I’m a fourth-year Information Technology student at HUFLIT, currently seeking an internship or Fresher opportunity to grow through real engineering work.',
    explore: 'EXPLORE MY WORK', connect: 'CONTACT ME', focus: ['Backend architecture', 'Reliable APIs & services', 'Clean, maintainable code'],
    aside: <>THINK IN SYSTEMS.<br />BUILD WITH PURPOSE.</>, location: 'HO CHI MINH CITY, VIETNAM',
    open: 'OPEN TO OPPORTUNITIES', scroll: 'SCROLL TO EXPLORE', approach: 'A NOTE ON MY APPROACH',
    principle: 'Good software is more than code that works. It is software that can be understood, trusted, tested, and improved.',
    footer: '© 2026 — NGUYEN VAN THANG', copyEmail: 'COPY EMAIL', copied: 'COPIED',
    contactEyebrow: 'LET’S BUILD SOMETHING', contactTitle: <>Have a role or project<br /><span>in mind?</span></>,
    contactText: 'I’m open to internship and Fresher Backend opportunities, technical conversations, and collaborative projects.',
    email: 'SEND AN EMAIL', github: 'GITHUB', linkedin: 'LINKEDIN', zalo: 'ZALO',
    backToTop: 'BACK TO TOP', blackHole: 'EXPLORE THE BLACK HOLE',
  },
  vi: {
    nav: ['GIỚI THIỆU', 'DỰ ÁN', 'KỸ NĂNG', 'MINH CHỨNG', 'LIÊN HỆ'],
    dock: ['ĐẦU TRANG', 'GIỚI THIỆU', 'DỰ ÁN', 'KỸ NĂNG', 'MINH CHỨNG', 'LIÊN HỆ'],
    theme: ['GIAO DIỆN SÁNG', 'GIAO DIỆN TỐI'], motion: ['HIỆU ỨNG BẬT', 'HIỆU ỨNG TẮT'], language: 'ENGLISH',
    role: 'ĐỊNH HƯỚNG BACKEND ENGINEER', kicker: 'XIN CHÀO, TÔI LÀ',
    headline: <>Xây dựng hệ thống<span className="headline-muted"> tin cậy.</span><br />Kiến tạo<br /><span className="headline-accent">giải pháp có giá trị.</span></>,
    description: 'Tôi mong muốn trở thành một Backend Engineer có khả năng xây dựng hệ thống phần mềm đáng tin cậy, dễ bảo trì và có khả năng mở rộng. Hiện tôi là sinh viên năm 4 ngành Công nghệ thông tin tại HUFLIT, đang tìm kiếm cơ hội thực tập hoặc Fresher để phát triển qua công việc kỹ thuật thực tế.',
    explore: 'KHÁM PHÁ DỰ ÁN', connect: 'LIÊN HỆ VỚI TÔI',
    focus: ['Kiến trúc Backend', 'API & services tin cậy', 'Clean Code, dễ bảo trì'],
    aside: <>TƯ DUY HỆ THỐNG.<br />XÂY DỰNG CÓ MỤC ĐÍCH.</>, location: 'THÀNH PHỐ HỒ CHÍ MINH, VIỆT NAM',
    open: 'SẴN SÀNG CHO CƠ HỘI MỚI', scroll: 'CUỘN ĐỂ KHÁM PHÁ', approach: 'QUAN ĐIỂM PHÁT TRIỂN',
    principle: 'Phần mềm tốt không chỉ là code chạy được. Đó còn là phần mềm dễ hiểu, đáng tin cậy, có thể kiểm thử và liên tục cải thiện.',
    footer: '© 2026 — NGUYỄN VĂN THẮNG', copyEmail: 'SAO CHÉP EMAIL', copied: 'ĐÃ SAO CHÉP',
    contactEyebrow: 'CÙNG TẠO NÊN GIÁ TRỊ', contactTitle: <>Bạn đang có cơ hội<br /><span>phù hợp?</span></>,
    contactText: 'Tôi sẵn sàng trao đổi về cơ hội thực tập, Fresher Backend, các vấn đề kỹ thuật và dự án cộng tác.',
    email: 'GỬI EMAIL', github: 'GITHUB', linkedin: 'LINKEDIN', zalo: 'ZALO',
    backToTop: 'LÊN ĐẦU TRANG', blackHole: 'KHÁM PHÁ HỐ ĐEN VŨ TRỤ',
  },
}

const typewriterWords = {
  en: ['RELIABLE BACKEND SYSTEMS', 'THOUGHTFUL API DESIGN', 'ENGINEERING WITH PURPOSE'],
  vi: ['\u0048\u1EC6 \u0054\u0048\u1ED0\u004E\u0047 \u0042\u0041\u0043\u004B\u0045\u004E\u0044 \u0054\u0049\u004E \u0043\u1EAC\u0059', '\u0054\u0048\u0049\u1EBE\u0054 \u004B\u1EBE \u0041\u0050\u0049 \u0043\u00D3 \u0043\u0048\u1EE6 \u0110\u00CD\u0043\u0048', '\u004B\u1EF8 \u0054\u0048\u0055\u1EAC\u0054 \u0048\u01AF\u1EDB\u004E\u0047 \u0110\u1EBE\u004E \u0047\u0049\u00C1 \u0054\u0052\u1ECA'],
}

function TypewriterText({ language, enabled }: { language: Language; enabled: boolean }) {
  const [wordIndex, setWordIndex] = useState(0)
  const [visibleLength, setVisibleLength] = useState(enabled ? 0 : typewriterWords[language][0].length)
  const words = typewriterWords[language]
  useEffect(() => {
    if (!enabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const word = words[wordIndex % words.length]
    let length = 0
    let deleting = false
    let timer = 0
    const tick = () => {
      length += deleting ? -1 : 1
      setVisibleLength(Math.max(0, length))
      if (length >= word.length) {
        deleting = true
        timer = window.setTimeout(tick, 1700)
      } else if (length <= 0 && deleting) {
        deleting = false
        setWordIndex((current) => (current + 1) % words.length)
        timer = window.setTimeout(tick, 240)
      } else {
        timer = window.setTimeout(tick, deleting ? 28 : 58)
      }
    }
    timer = window.setTimeout(tick, 180)
    return () => window.clearTimeout(timer)
  }, [enabled, language, wordIndex, words])
  const current = words[wordIndex % words.length]
  const shouldAnimate = enabled && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return <span className="typewriter-text" aria-label={current}><span aria-hidden="true">{current.slice(0, shouldAnimate ? visibleLength : current.length)}</span><span className="typewriter-caret" aria-hidden="true" /></span>
}

function App() {
  const [theme, setTheme] = useState<Theme>(() => localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark')
  const [language, setLanguage] = useState<Language>(() => localStorage.getItem('portfolio-language') === 'vi' ? 'vi' : 'en')
  const [activeSection, setActiveSection] = useState<SectionId>('home')
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showQuickNav, setShowQuickNav] = useState(false)
  const [emailCopied, setEmailCopied] = useState(false)
  const [blackHoleOpen, setBlackHoleOpen] = useState(false)
  const [projectRoute, setProjectRoute] = useState(() => window.location.hash.match(/^#\/projects\/([^/?#]+)/)?.[1] ?? null)
  const { motionEnabled, toggleMotion } = useReducedMotion()
  const t = copy[language]
  useSmoothScroll(motionEnabled && !projectRoute && !blackHoleOpen)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])
  useEffect(() => {
    document.documentElement.lang = language
    localStorage.setItem('portfolio-language', language)
  }, [language])

  useEffect(() => {
    const syncRoute = () => {
      const match = window.location.hash.match(/^#\/projects\/([^/?#]+)/)
      setProjectRoute(match?.[1] ?? null)
    }
    window.addEventListener('hashchange', syncRoute)
    window.addEventListener('popstate', syncRoute)
    return () => {
      window.removeEventListener('hashchange', syncRoute)
      window.removeEventListener('popstate', syncRoute)
    }
  }, [])

  useEffect(() => {
    if (projectRoute) return
    const target = window.location.hash.slice(1)
    if (target && !target.startsWith('/projects/')) requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView({ behavior: motionEnabled ? 'smooth' : 'auto' }))
  }, [projectRoute, motionEnabled])

  useEffect(() => {
    if (projectRoute) return
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (!motionEnabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      targets.forEach((target) => target.classList.add('is-visible'))
      return
    }
    targets.forEach((target) => target.classList.remove('is-visible'))
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' })
    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [motionEnabled, language, projectRoute])

  useEffect(() => {
    const updateScrollState = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0)
      setShowQuickNav(!projectRoute && window.scrollY > 320)
      if (!projectRoute) {
        const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 94
        const activationLine = headerHeight + window.innerHeight * 0.28
        let current: SectionId = 'home'
        for (const id of sectionIds) {
          const section = document.getElementById(id)
          if (section && section.getBoundingClientRect().top <= activationLine) current = id
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contact'
        setActiveSection(current)
      }
    }
    let frame = 0
    const scheduleUpdate = () => {
      if (frame) return
      frame = requestAnimationFrame(() => { frame = 0; updateScrollState() })
    }
    updateScrollState()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [projectRoute])

  const openProject = useCallback((id: string) => {
    window.history.pushState(null, '', '#/projects/' + id)
    setProjectRoute(id)
  }, [])
  const closeProject = useCallback(() => {
    window.history.pushState(null, '', window.location.pathname + window.location.search)
    setProjectRoute(null)
  }, [])

  const closeBlackHole = useCallback(() => setBlackHoleOpen(false), [])
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('vanthang09240@gmail.com')
      setEmailCopied(true)
      window.setTimeout(() => setEmailCopied(false), 2200)
    } catch {
      window.location.href = 'mailto:vanthang09240@gmail.com'
    }
  }
  const selectedProject = projects.find((project) => project.id === projectRoute)

  return (
    <main className="site-shell">
      <div className="reading-progress" aria-hidden="true"><span style={{ transform: 'scaleX(' + scrollProgress / 100 + ')' }} /></div>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Go to homepage"><span className="wordmark-mark">P.</span><span>NGUYEN VAN THANG</span></a>
        <nav className="desktop-nav" aria-label={language === 'en' ? 'Main navigation' : 'Điều hướng chính'}>
          {t.nav.map((label, index) => {
            const target = ['about', 'work', 'skills', 'credentials', 'contact'][index] as SectionId
            return <a className={activeSection === target ? 'is-active' : ''} href={'#' + target} key={label}>{label}</a>
          })}
        </nav>
        <div className="header-controls">
          <button className="utility-toggle" type="button" onClick={() => setLanguage((current) => current === 'en' ? 'vi' : 'en')} aria-label={language === 'en' ? 'Chuyển sang tiếng Việt' : 'Switch to English'}>{t.language}</button>
          <button className="utility-toggle motion-toggle" type="button" onClick={toggleMotion} aria-pressed={motionEnabled}>{motionEnabled ? t.motion[0] : t.motion[1]}</button>
          <button className="theme-toggle" type="button" onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}><span className="theme-toggle-icon" aria-hidden="true">{theme === 'dark' ? '☼' : '☾'}</span><span>{theme === 'dark' ? t.theme[0] : t.theme[1]}</span></button>
        </div>
      </header>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-topline"><span className="eyebrow"><span className="availability-dot" /> <TypewriterText language={language} enabled={motionEnabled} /></span><span className="hero-index">PORTFOLIO — 2026</span></div>
        <div className="hero-main">
          <div className="hero-copy" data-reveal>
            <p className="hero-kicker">{t.kicker} <span>NGUYEN VAN THANG.</span></p>
            <h1 id="hero-title">{t.headline}</h1>
            <p className="hero-description">{t.description}</p>
            <div className="hero-actions"><a className="button-primary" href="#work">{t.explore} <span aria-hidden="true">↗</span></a><a className="text-link" href="#contact">{t.connect} <span aria-hidden="true">↗</span></a></div>
            <div className="hero-contact-shortcuts"><a href="mailto:vanthang09240@gmail.com">EMAIL ↗</a><a href="https://github.com/Thang4869" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://www.linkedin.com/in/wint2109/" target="_blank" rel="noreferrer">LINKEDIN ↗</a></div>
          </div>
          <aside className="hero-aside" aria-label={language === 'en' ? 'Engineering focus' : 'Định hướng kỹ thuật'} data-reveal>
            <div className="aside-orbit" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit-core"><span>BE</span></div><span className="orbit-point point-one" /><span className="orbit-point point-two" /><span className="orbit-point point-three" /></div>
            <p className="aside-caption">{t.aside}</p>
            <div className="focus-list">{t.focus.map((label, index) => <div className="focus-item" key={label}><span>{String(index + 1).padStart(2, '0')}</span><span>{label}</span><span aria-hidden="true">↗</span></div>)}</div>
            <button className="black-hole-launch" type="button" onClick={() => setBlackHoleOpen(true)}><span aria-hidden="true">✳</span>{t.blackHole}<span aria-hidden="true">↗</span></button>
          </aside>
        </div>
        <div className="hero-bottom"><div className="location-note"><span className="location-cross">✳</span> {t.location} <span className="note-divider">/</span> {t.open}</div><a className="scroll-cue" href="#about">{t.scroll} <span aria-hidden="true">↓</span></a><span className="hero-counter">01 <span>/</span> 06</span></div>
      </section>
      <About language={language} />
      <Projects language={language} onOpenProject={openProject} />
      <Skills language={language} />
      <Credentials language={language} />
      <section className="contact-section" id="contact" aria-labelledby="contact-title" data-reveal>
        <div className="contact-copy"><p className="eyebrow">{t.contactEyebrow}</p><h2 id="contact-title">{t.contactTitle}</h2><p>{t.contactText}</p></div>
        <div className="contact-actions">
          <a className="contact-primary" href="mailto:vanthang09240@gmail.com">{t.email}<span>↗</span></a>
          <div className="contact-links"><a href="https://github.com/Thang4869" target="_blank" rel="noreferrer">{t.github} ↗</a><a href="https://www.linkedin.com/in/wint2109/" target="_blank" rel="noreferrer">{t.linkedin} ↗</a><a href="https://zalo.me/0923039937" target="_blank" rel="noreferrer">{t.zalo} ↗</a></div>
          <button className="copy-email" type="button" onClick={handleCopyEmail} aria-live="polite">{emailCopied ? t.copied : t.copyEmail} <span aria-hidden="true">{emailCopied ? '✓' : '↗'}</span></button>
        </div>
      </section>
      <footer className="site-footer"><span>{t.footer}</span><a href="#home">{language === 'en' ? 'BACK TO TOP ↑' : 'LÊN ĐẦU TRANG ↑'}</a></footer>

      {selectedProject && <ProjectDetail project={selectedProject} language={language} onClose={closeProject} />}
      {projectRoute && !selectedProject && <div className="project-not-found"><p className="eyebrow">404 / PROJECT NOT FOUND</p><h1>Project unavailable.</h1><button className="button-primary" type="button" onClick={closeProject}>BACK TO PORTFOLIO ↗</button></div>}
      {blackHoleOpen && <Suspense fallback={<div className="black-hole-loading" role="status">INITIALIZING WEBGL EXPERIENCE…</div>}><BlackHoleExperience onClose={closeBlackHole} motionEnabled={motionEnabled} language={language} /></Suspense>}

      <nav style={{ ['--active-index']: sectionIds.indexOf(activeSection) } as import('react').CSSProperties} className={'quick-nav ' + (showQuickNav && !projectRoute ? 'is-visible' : '')} aria-label={language === 'en' ? 'Quick page navigation' : 'Điều hướng nhanh'} aria-hidden={!showQuickNav || Boolean(projectRoute)}>
        <span className="quick-nav-indicator" aria-hidden="true" />
        {sectionIds.map((id, index) => <a href={'#' + id} key={id} tabIndex={showQuickNav && !projectRoute ? 0 : -1} aria-current={activeSection === id ? 'location' : undefined} title={t.dock[index]}><span className="quick-nav-dot" aria-hidden="true" /><span className="quick-nav-label">{t.dock[index]}</span></a>)}
        <button className="quick-nav-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: motionEnabled ? 'smooth' : 'auto' })} tabIndex={showQuickNav && !projectRoute ? 0 : -1} aria-label={t.backToTop} title={t.backToTop}>↑</button>
      </nav>
    </main>
  )
}
export default App
