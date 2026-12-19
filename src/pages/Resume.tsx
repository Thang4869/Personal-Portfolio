import { useState } from 'react'
import './Resume.css'

type Language = 'en' | 'vi'

const content = {
  en: {
    role: 'BACKEND DEVELOPER · INTERN / FRESHER',
    location: 'Ho Chi Minh City, Vietnam',
    summaryHeading: 'PROFESSIONAL SUMMARY',
    summary: 'Final-year Information Technology student at HUFLIT focused on backend development with TypeScript, Node.js, and C#/.NET. Builds maintainable APIs and data-driven applications, with practical experience in modular architecture, transaction consistency, authentication, automated testing, and production-oriented reliability.',
    education: 'EDUCATION',
    degree: 'Bachelor of Information Technology — in progress',
    school: 'Ho Chi Minh City University of Foreign Languages and Information Technology (HUFLIT)',
    educationNote: '2022–2026',
    skills: 'TECHNICAL SKILLS',
    languages: 'Languages',
    backend: 'Backend & API',
    data: 'Data & persistence',
    architecture: 'Architecture & design',
    security: 'Security & reliability',
    quality: 'Testing & delivery',
    projects: 'SELECTED PROJECTS',
    individual: 'Individual project',
    triadBackend: [
      'Designed a modular monolith with Clean Architecture and DDD boundaries: domain aggregates and value objects, application ports, infrastructure adapters, and composition-root dependency injection.',
      'Implemented consistent checkout writes in PostgreSQL using Read Committed transactions, row-level locks, version-checked stock updates, conditional discount usage, and user-scoped idempotency keys to prevent duplicate orders or stock deductions.',
      'Persisted domain events in a Transactional Outbox within the business transaction; built recoverable asynchronous processing with leases, retries, dead-letter handling, and version-aware CQRS read-model projections. Delivery is at-least-once, with idempotent handlers—not an exactly-once guarantee.',
      'Developed security and background-processing flows including TOTP replay protection, Redis-backed token handling, BullMQ jobs, CSRF protection, and rate limiting.',
      'Built automated quality gates with Vitest unit/integration/contract tests, PostgreSQL and Redis Testcontainers, architecture checks, Stryker mutation testing, and k6 checkout benchmarks; instrumented services with structured logs, Prometheus metrics, and OpenTelemetry traces.'
    ],
    vah: [
      'Developed a digital asset management system with ASP.NET Core 9, React, Entity Framework Core, PostgreSQL, and Redis, organized as a modular monolith with feature-oriented modules.',
      'Modeled assets through EF Core table-per-hierarchy inheritance; encapsulated state changes in domain methods and used value objects, domain events, and an AssetFactory to create valid asset subtypes.',
      'Separated asset commands and queries with CQRS/MediatR; used an application-service facade, user-context abstraction, and duplicate-strategy factory to coordinate use cases.',
      'Implemented collection and folder organization, normalized tagging, role-based sharing, ImageSharp WebP thumbnail generation, and authenticated user-scoped SignalR notifications.'
    ],
    tmdt: [
      'Independently built an academic e-commerce application with a Node.js/Express backend, SQL Server persistence, and a vanilla HTML/CSS/JavaScript frontend; applied foundational CRUD and client-server request flows.'
    ],
    additional: 'ADDITIONAL INFORMATION',
    workPreference: 'Work preferences',
    workModes: 'On-site · Hybrid · Remote',
    english: 'English',
    englishLevel: 'TOEIC Listening & Reading: 455',
    approach: 'Engineering focus',
    approachText: 'Root-cause analysis, clear separation of responsibilities, maintainable OOP design, regression testing, and explicit documentation of technical trade-offs.',
    print: 'PRINT / SAVE PDF',
    back: 'BACK TO PORTFOLIO',
    language: 'TIẾNG VIỆT',
    footer: 'Project descriptions are based on publicly inspectable source code and documentation. Technologies indicate hands-on project experience, not professional certifications.'
  },
  vi: {
    role: 'BACKEND DEVELOPER · INTERN / FRESHER',
    location: 'Thành phố Hồ Chí Minh, Việt Nam',
    summaryHeading: 'TÓM TẮT CHUYÊN MÔN',
    summary: 'Sinh viên năm cuối ngành Công nghệ thông tin tại HUFLIT, tập trung phát triển Backend với TypeScript, Node.js và C#/.NET. Có kinh nghiệm xây dựng API và ứng dụng dữ liệu theo hướng dễ bảo trì, xử lý tính nhất quán giao dịch, xác thực, kiểm thử tự động và độ tin cậy của hệ thống.',
    education: 'HỌC VẤN',
    degree: 'Cử nhân Công nghệ thông tin — đang theo học',
    school: 'Trường Đại học Ngoại ngữ - Tin học TP. Hồ Chí Minh (HUFLIT)',
    educationNote: '2022–2026',
    skills: 'KỸ NĂNG KỸ THUẬT',
    languages: 'Ngôn ngữ',
    backend: 'Backend & API',
    data: 'Dữ liệu & lưu trữ',
    architecture: 'Kiến trúc & thiết kế',
    security: 'Bảo mật & độ tin cậy',
    quality: 'Kiểm thử & triển khai',
    projects: 'DỰ ÁN TIÊU BIỂU',
    individual: 'Dự án cá nhân',
    triadBackend: [
      'Thiết kế kiến trúc Modular Monolith theo Clean Architecture và DDD: phân tách Domain Aggregates, Value Objects, Application Ports, Infrastructure Adapters và Dependency Injection tại Composition Root.',
      'Đảm bảo tính nhất quán khi checkout bằng PostgreSQL Read Committed Transaction, khóa dòng dữ liệu, cập nhật tồn kho có kiểm tra version, cập nhật lượt dùng mã giảm giá có điều kiện và Idempotency Key theo người dùng để tránh tạo đơn hoặc trừ kho trùng lặp.',
      'Ghi Domain Events vào Transactional Outbox trong cùng giao dịch nghiệp vụ; xây dựng xử lý bất đồng bộ có khả năng phục hồi bằng lease, retry, dead-letter và CQRS read model có kiểm soát thứ tự version. Cơ chế giao nhận là at-least-once, kết hợp handler idempotent, không khẳng định exactly-once.',
      'Phát triển các luồng bảo mật và xử lý nền gồm TOTP replay protection, quản lý token với Redis, tác vụ BullMQ, CSRF protection và rate limiting.',
      'Xây dựng quality gates tự động với Vitest (unit/integration/contract), Testcontainers cho PostgreSQL và Redis, architecture checks, Stryker mutation testing và k6 checkout benchmark; tích hợp structured logging, Prometheus metrics và OpenTelemetry tracing.'
    ],
    vah: [
      'Phát triển hệ thống quản lý tài nguyên số bằng ASP.NET Core 9, React, Entity Framework Core, PostgreSQL và Redis, tổ chức theo Modular Monolith với các module theo feature.',
      'Mô hình hóa Asset bằng EF Core Table-per-Hierarchy; đóng gói thay đổi trạng thái qua domain methods, kết hợp Value Objects, Domain Events và AssetFactory để khởi tạo đúng kiểu tài nguyên.',
      'Tách biệt Command và Query bằng CQRS/MediatR; sử dụng Application Service Facade, User Context abstraction và Duplicate Strategy Factory để điều phối use case.',
      'Triển khai quản lý collection/folder, tagging chuẩn hóa, chia sẻ theo vai trò, tạo thumbnail WebP bằng ImageSharp và thông báo SignalR giới hạn theo từng người dùng đã xác thực.'
    ],
    tmdt: [
      'Tự phát triển ứng dụng thương mại điện tử học thuật với backend Node.js/Express, SQL Server và frontend HTML/CSS/JavaScript thuần; triển khai các luồng CRUD nền tảng và giao tiếp client-server.'
    ],
    additional: 'THÔNG TIN BỔ SUNG',
    workPreference: 'Hình thức làm việc',
    workModes: 'On-site · Hybrid · Remote',
    english: 'Tiếng Anh',
    englishLevel: 'TOEIC Listening & Reading: 455',
    approach: 'Trọng tâm kỹ thuật',
    approachText: 'Phân tích nguyên nhân gốc, phân tách trách nhiệm rõ ràng, thiết kế OOP dễ bảo trì, kiểm thử hồi quy và ghi nhận minh bạch các đánh đổi kỹ thuật.',
    print: 'IN / LƯU PDF',
    back: 'QUAY LẠI PORTFOLIO',
    language: 'ENGLISH',
    footer: 'Mô tả dự án dựa trên mã nguồn và tài liệu có thể kiểm tra công khai. Công nghệ phản ánh kinh nghiệm thực hành trong dự án, không phải chứng chỉ nghề nghiệp.'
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
          <h2>{t.summaryHeading}</h2>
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
            <div><dt>{t.languages}</dt><dd>TypeScript, JavaScript, C#, SQL</dd></div>
            <div><dt>{t.backend}</dt><dd>Node.js, Express.js, ASP.NET Core, REST APIs, Dependency Injection</dd></div>
            <div><dt>{t.data}</dt><dd>PostgreSQL, SQL Server, Redis, Prisma ORM, Entity Framework Core</dd></div>
            <div><dt>{t.architecture}</dt><dd>OOP, SOLID, Clean Architecture, DDD, Modular Monolith, CQRS, Domain Events, Transactional Outbox</dd></div>
            <div><dt>{t.security}</dt><dd>JWT, TOTP, RBAC, CSRF, Rate Limiting, Idempotency, Optimistic Concurrency</dd></div>
            <div><dt>{t.quality}</dt><dd>Vitest, Testcontainers, Stryker, k6, Git, GitHub Actions, Docker, OpenTelemetry, Prometheus</dd></div>
          </dl>
        </section>

        <section className="resume-section resume-projects">
          <h2>{t.projects}</h2>
          <div className="resume-entry">
            <div className="resume-entry-heading"><strong>TriAD — Backend</strong><span>{t.individual}</span></div>
            <p className="resume-tech">Node.js · TypeScript · PostgreSQL · Prisma · Redis · BullMQ · Vitest · OpenTelemetry</p>
            <ul>{t.triadBackend.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className="resume-project-link" href="https://github.com/Thang4869/TriAD-Backend" target="_blank" rel="noreferrer">github.com/Thang4869/TriAD-Backend</a>
          </div>
          <div className="resume-entry">
            <div className="resume-entry-heading"><strong>Visual Asset Hub</strong><span>{t.individual}</span></div>
            <p className="resume-tech">C# · ASP.NET Core 9 · React · EF Core · PostgreSQL · Redis · MediatR · SignalR · ImageSharp</p>
            <ul>{t.vah.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className="resume-project-link" href="https://github.com/Thang4869/Visual-Asset-Hub" target="_blank" rel="noreferrer">github.com/Thang4869/Visual-Asset-Hub</a>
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
