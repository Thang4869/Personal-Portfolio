import { useState } from 'react'
import './Resume.css'

type Language = 'en' | 'vi'

const content = {
  en: {
    role: 'BACKEND DEVELOPER · INTERN / FRESHER',
    location: 'District 12, Ho Chi Minh City, Vietnam',
    summary: 'Final-year Information Technology student at HUFLIT focused on backend engineering with Node.js and TypeScript, with additional hands-on work in C# and .NET. Builds project-based experience in API design, modular architecture, authentication, data consistency, automated testing, and observability.',
    education: 'EDUCATION',
    degree: 'Bachelor of Information Technology — in progress',
    school: 'Ho Chi Minh City University of Foreign Languages and Information Technology (HUFLIT)',
    educationNote: '2022–2026',
    skills: 'TECHNICAL SKILLS',
    languages: 'Programming',
    backend: 'Backend',
    data: 'Databases',
    engineering: 'Engineering',
    tools: 'Tools & delivery',
    projects: 'SELECTED PROJECTS',
    individual: 'Individual project',
    team: 'Team project',
    triadBackend: [
      'Developed a modular Node.js and TypeScript API using explicit dependency-injection boundaries and separated application and infrastructure responsibilities.',
      'Implemented security and reliability workflows including TOTP replay protection, Redis-backed token handling, BullMQ asynchronous jobs, and transactional data-processing patterns.',
      'Added unit and integration coverage, architecture checks, OpenTelemetry tracing, health checks, and automated recovery workflows.'
    ],
    triadFrontend: [
      'Built the companion commerce frontend with JavaScript and Vite, separating services, controllers, and renderers.',
      'Improved asynchronous product and cart interactions, safe DOM rendering, accessible controls, and regression coverage with Vitest and Playwright.'
    ],
    vah: [
      'Designed a full-stack digital asset management application using ASP.NET Core 9, React, Entity Framework Core, PostgreSQL, and Redis.',
      'Explored modular monolith, CQRS with MediatR, collection and tag management, role-based access, and SignalR real-time updates.'
    ],
    mamnon: [
      'Contributed to the Flutter mobile application in a team-based preschool management project.',
      'Worked on mobile workflows involving student profiles, notifications, and API-connected features.'
    ],
    tmdt: [
      'Built an individual academic e-commerce project using Node.js, Express, SQL Server, and a basic HTML/CSS/JavaScript interface.'
    ],
    additional: 'ADDITIONAL INFORMATION',
    workPreference: 'Work preferences',
    workModes: 'On-site · Hybrid · Remote',
    english: 'English',
    englishLevel: 'TOEIC Listening & Reading: 455',
    approach: 'Engineering approach',
    approachText: 'Root-cause analysis, maintainable code, OOP, SOLID, Clean Code, regression-focused testing, and evidence-based technical claims.',
    links: 'Links',
    print: 'PRINT / SAVE PDF',
    back: 'BACK TO PORTFOLIO',
    language: 'TIẾNG VIỆT',
    footer: 'Resume content is based on public project documentation. Technologies reflect hands-on project use, not formal proficiency certifications.'
  },
  vi: {
    role: 'BACKEND DEVELOPER · INTERN / FRESHER',
    location: 'Quận 12, Thành phố Hồ Chí Minh, Việt Nam',
    summary: 'Sinh viên năm cuối ngành Công nghệ thông tin tại HUFLIT, tập trung vào Backend với Node.js và TypeScript, đồng thời có trải nghiệm thực hành với C# và .NET. Đã xây dựng kinh nghiệm qua dự án về thiết kế API, kiến trúc module, xác thực, tính nhất quán dữ liệu, kiểm thử tự động và observability.',
    education: 'HỌC VẤN',
    degree: 'Cử nhân Công nghệ thông tin',
    school: 'Trường Đại học Ngoại ngữ - Tin học TP. Hồ Chí Minh (HUFLIT)',
    educationNote: '2022–2026',
    skills: 'KỸ NĂNG KỸ THUẬT',
    languages: 'Ngôn ngữ lập trình',
    backend: 'Backend',
    data: 'Cơ sở dữ liệu',
    engineering: 'Kỹ thuật phần mềm',
    tools: 'Công cụ & triển khai',
    projects: 'DỰ ÁN TIÊU BIỂU',
    individual: 'Dự án cá nhân',
    team: 'Dự án nhóm',
    triadBackend: [
      'Phát triển API modular bằng Node.js và TypeScript, sử dụng Dependency Injection và phân tách trách nhiệm application/infrastructure.',
      'Triển khai các luồng bảo mật và độ tin cậy gồm TOTP replay protection, quản lý token với Redis, tác vụ bất đồng bộ qua BullMQ và xử lý dữ liệu có tính nhất quán.',
      'Bổ sung unit/integration tests, architecture checks, OpenTelemetry tracing, health checks và workflow khôi phục tự động.'
    ],
    triadFrontend: [
      'Phát triển frontend thương mại điện tử đi kèm bằng JavaScript và Vite, phân tách services, controllers và renderers.',
      'Cải thiện tương tác bất đồng bộ, an toàn khi render DOM, accessibility và kiểm thử hồi quy với Vitest, Playwright.'
    ],
    vah: [
      'Thiết kế ứng dụng quản lý tài nguyên số full-stack với ASP.NET Core 9, React, Entity Framework Core, PostgreSQL và Redis.',
      'Thực hành modular monolith, CQRS với MediatR, quản lý collection/tag, phân quyền và đồng bộ thời gian thực bằng SignalR.'
    ],
    mamnon: [
      'Tham gia phát triển ứng dụng Flutter Mobile trong dự án nhóm quản lý trường mầm non.',
      'Thực hiện các workflow di động liên quan hồ sơ học sinh, thông báo và tính năng tích hợp API.'
    ],
    tmdt: [
      'Tự phát triển dự án thương mại điện tử học thuật bằng Node.js, Express, SQL Server và giao diện HTML/CSS/JavaScript cơ bản.'
    ],
    additional: 'THÔNG TIN BỔ SUNG',
    workPreference: 'Hình thức làm việc',
    workModes: 'On-site · Hybrid · Remote',
    english: 'Tiếng Anh',
    englishLevel: 'TOEIC Listening & Reading: 455',
    approach: 'Phương pháp kỹ thuật',
    approachText: 'Phân tích nguyên nhân gốc, code dễ bảo trì, OOP, SOLID, Clean Code, kiểm thử hồi quy và chỉ sử dụng thông tin kỹ thuật có thể xác minh.',
    links: 'Liên kết',
    print: 'IN / LƯU PDF',
    back: 'QUAY LẠI PORTFOLIO',
    language: 'ENGLISH',
    footer: 'Nội dung CV dựa trên tài liệu dự án công khai. Công nghệ phản ánh trải nghiệm thực hành, không phải chứng chỉ đánh giá trình độ.'
  }
}

function Resume() {
  const [language, setLanguage] = useState<Language>('en')
  const t = content[language]

  return (
    <main className="resume-page">
      <div className="resume-toolbar">
        <a href="#home" className="resume-back">← {t.back}</a>
        <div className="resume-toolbar-actions">
          <button type="button" onClick={() => setLanguage((current) => current === 'en' ? 'vi' : 'en')}>{t.language}</button>
          <button type="button" className="resume-print" onClick={() => window.print()}>{t.print} ↗</button>
        </div>
      </div>

      <article className="resume-sheet">
        <header className="resume-header">
          <h1>NGUYEN VAN THANG</h1>
          <p className="resume-role">{t.role}</p>
          <div className="resume-contact">
            <span>{t.location}</span>
            <a href="tel:+84924039937">0924039937</a>
            <a href="mailto:vanthang09240@gmail.com">vanthang09240@gmail.com</a>
            <a href="https://github.com/Thang4869" target="_blank" rel="noreferrer">github.com/Thang4869</a>
            <a href="https://www.linkedin.com/in/wint2109/" target="_blank" rel="noreferrer">linkedin.com/in/wint2109</a>
          </div>
        </header>

        <section className="resume-section">
          <h2>{t.summary === content.en.summary ? 'PROFESSIONAL SUMMARY' : 'TÓM TẮT CHUYÊN MÔN'}</h2>
          <p>{t.summary}</p>
        </section>

        <section className="resume-section">
          <h2>{t.education}</h2>
          <div className="resume-entry">
            <div className="resume-entry-heading"><strong>{t.school}</strong><span>Ho Chi Minh City</span></div>
            <div className="resume-entry-heading"><em>{t.degree}</em><span>{t.educationNote}</span></div>
          </div>
        </section>

        <section className="resume-section">
          <h2>{t.skills}</h2>
          <dl className="resume-skills">
            <div><dt>{t.languages}</dt><dd>TypeScript, JavaScript, C#, Dart, SQL</dd></div>
            <div><dt>{t.backend}</dt><dd>Node.js, Express.js, ASP.NET Core, REST APIs, Dependency Injection</dd></div>
            <div><dt>{t.data}</dt><dd>PostgreSQL, SQL Server, Redis, Prisma ORM, Entity Framework Core</dd></div>
            <div><dt>{t.engineering}</dt><dd>OOP, SOLID, Clean Code, Clean Architecture, DDD, CQRS, Authentication, API Security</dd></div>
            <div><dt>{t.tools}</dt><dd>Git, GitHub Actions, Docker, Vitest, Jest, Playwright, OpenTelemetry, Grafana</dd></div>
          </dl>
        </section>

        <section className="resume-section resume-projects">
          <h2>{t.projects}</h2>
          <div className="resume-entry">
            <div className="resume-entry-heading"><strong>TriAD — Backend</strong><span>{t.individual}</span></div>
            <p className="resume-tech">Node.js · TypeScript · PostgreSQL · Prisma · Redis · BullMQ · OpenTelemetry</p>
            <ul>{t.triadBackend.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className="resume-project-link" href="https://github.com/Thang4869/TriAD-Backend" target="_blank" rel="noreferrer">github.com/Thang4869/TriAD-Backend</a>
          </div>
          <div className="resume-entry">
            <div className="resume-entry-heading"><strong>TriAD — Frontend</strong><span>{t.individual}</span></div>
            <p className="resume-tech">JavaScript · Vite · Vitest · Playwright</p>
            <ul>{t.triadFrontend.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className="resume-project-link" href="https://github.com/Thang4869/TriAD-12" target="_blank" rel="noreferrer">github.com/Thang4869/TriAD-12</a>
          </div>
          <div className="resume-entry">
            <div className="resume-entry-heading"><strong>Visual Asset Hub</strong><span>{t.individual}</span></div>
            <p className="resume-tech">C# · ASP.NET Core 9 · React · EF Core · PostgreSQL · Redis · SignalR</p>
            <ul>{t.vah.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className="resume-project-link" href="https://github.com/Thang4869/Visual-Asset-Hub" target="_blank" rel="noreferrer">github.com/Thang4869/Visual-Asset-Hub</a>
          </div>
          <div className="resume-entry">
            <div className="resume-entry-heading"><strong>MamNon</strong><span>{t.team}</span></div>
            <p className="resume-tech">Flutter · Dart · REST API</p>
            <ul>{t.mamnon.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className="resume-project-link" href="https://github.com/Thang4869/MamNon" target="_blank" rel="noreferrer">github.com/Thang4869/MamNon</a>
          </div>
          <div className="resume-entry">
            <div className="resume-entry-heading"><strong>TMDT — E-commerce</strong><span>{t.individual}</span></div>
            <p className="resume-tech">Node.js · Express · SQL Server · HTML · CSS · JavaScript</p>
            <ul>{t.tmdt.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className="resume-project-link" href="https://github.com/Thang4869/TMDT" target="_blank" rel="noreferrer">github.com/Thang4869/TMDT</a>
          </div>
        </section>

        <section className="resume-section">
          <h2>{t.additional}</h2>
          <p><strong>{t.approach}: </strong>{t.approachText}</p>
          <p><strong>{t.workPreference}: </strong>{t.workModes}</p>
          <p><strong>{t.english}: </strong>{t.englishLevel}</p>
        </section>
        <p className="resume-footnote">{t.footer}</p>
      </article>
    </main>
  )
}

export default Resume
