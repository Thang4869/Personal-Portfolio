import { useEffect, useRef } from 'react'
import type { ProjectCaseStudy } from '../data/projects'
import { triadTimeline } from '../data/triadTimeline'
import './ProjectDetail.css'

type Language = 'en' | 'vi'
type Props = { project: ProjectCaseStudy; language?: Language; onClose: () => void }

function ProjectDetail({ project, language = 'en', onClose }: Props) {
  const vi = language === 'vi'
  const content = project.caseStudy[language]
  const closeButton = useRef<HTMLButtonElement>(null)
  const isTriadBackend = project.id === 'triad-backend'
  const timeline = triadTimeline[language]

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  return (
    <div className="project-detail-overlay" role="dialog" aria-modal="true" aria-labelledby="detail-title" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <article className="project-detail">
        <div className="detail-toolbar"><span>{project.number} / PROJECT CASE STUDY</span><button ref={closeButton} className="detail-close" type="button" onClick={onClose}><span aria-hidden="true">×</span>{vi ? 'ĐÓNG' : 'CLOSE'}</button></div>
        <div className="detail-hero">
          <p className="eyebrow">{project.number} / {project.category}</p>
          <h1 id="detail-title">{project.title}</h1>
          <p className="detail-summary">{project.summary}</p>
          <p className="detail-description">{project.description}</p>
          <div className="detail-meta"><span>{vi ? (project.projectType === 'TEAM PROJECT' ? 'DỰ ÁN NHÓM' : 'DỰ ÁN CÁ NHÂN') : project.projectType}</span><span>{vi ? 'NGÔN NGỮ CHÍNH' : 'PRIMARY LANGUAGE'} · {project.primaryLanguage}</span></div>
        </div>
        <section className="detail-section">
          <p className="eyebrow">{vi ? '01 / BỐI CẢNH' : '01 / CONTEXT'}</p>
          <h2>{vi ? 'Vấn đề & mục tiêu' : 'Challenge & objectives'}</h2>
          <p>{content.challenge}</p>
        </section>
        <section className="detail-section">
          <p className="eyebrow">{vi ? '02 / CÁCH TIẾP CẬN' : '02 / APPROACH'}</p>
          <h2>{vi ? 'Hướng triển khai' : 'Implementation approach'}</h2>
          <p>{content.approach}</p>
        </section>
        {isTriadBackend && <section className="detail-section detail-timeline-section">
          <p className="eyebrow">{vi ? '03 / LỊCH SỬ CẢI TIẾN' : '03 / ENGINEERING EVOLUTION'}</p>
          <h2>{vi ? 'TriAD được cải tiến qua từng vấn đề thực tế' : 'How TriAD evolved through engineering work'}</h2>
          <p className="timeline-intro">{vi ? 'Đây không phải danh sách công nghệ được thêm vào cùng lúc. Mỗi giai đoạn bắt đầu từ một vấn đề, dẫn đến thay đổi có chủ đích và được kiểm tra bằng bằng chứng kỹ thuật tương ứng.' : 'This is not a list of technologies added all at once. Each stage starts with an engineering problem, leads to a deliberate change, and is checked against relevant technical evidence.'}</p>
          <div className="engineering-timeline">{timeline.map((item) => <article className="timeline-item" key={item.phase}>
            <span className="timeline-phase">{item.phase}</span>
            <div><h3>{item.title}</h3><div className="timeline-detail-grid">
              <div><span>{vi ? 'VẤN ĐỀ' : 'PROBLEM'}</span><p>{item.problem}</p></div>
              <div><span>{vi ? 'CẢI TIẾN' : 'ENGINEERING CHANGE'}</span><p>{item.change}</p></div>
            </div><p className="timeline-evidence"><strong>{vi ? 'Bằng chứng:' : 'Evidence:'}</strong> {item.evidence}</p></div>
          </article>)}</div>
        </section>}
        <section className="detail-section detail-split">
          <div><p className="eyebrow">{vi ? '04 / CÔNG NGHỆ' : '04 / TECHNOLOGY'}</p><h2>Tech stack</h2><p>{vi ? 'Ngôn ngữ chính được nhấn mạnh; các công nghệ còn lại thể hiện hệ sinh thái được sử dụng.' : 'The primary language is highlighted; supporting technologies show the wider implementation ecosystem.'}</p></div>
          <div className="detail-stack"><div className="detail-primary-language"><span>{vi ? 'NGÔN NGỮ ƯU TIÊN' : 'PRIMARY LANGUAGE'}</span><strong>{project.primaryLanguage}</strong></div>{project.technologies.map((item) => <span className={item === project.primaryLanguage ? 'technology-tag is-primary' : 'technology-tag'} key={item}>{item}</span>)}</div>
        </section>
        <section className="detail-section">
          <p className="eyebrow">{vi ? '05 / QUYẾT ĐỊNH KỸ THUẬT' : '05 / ENGINEERING DECISIONS'}</p>
          <h2>{vi ? 'Những lựa chọn quan trọng' : 'Key technical decisions'}</h2>
          <ul className="detail-focus-list">{content.decisions.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        <section className="detail-section">
          <p className="eyebrow">{vi ? '06 / BẰNG CHỨNG' : '06 / VALIDATION & EVIDENCE'}</p>
          <h2>{vi ? 'Kiểm chứng' : 'How it was validated'}</h2>
          <ul className="detail-focus-list">{content.validation.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        <section className="detail-section detail-limitations">
          <p className="eyebrow">{vi ? '07 / PHẠM VI & GIỚI HẠN' : '07 / SCOPE & LIMITATIONS'}</p>
          <h2>{vi ? 'Phạm vi đóng góp' : 'Contribution & limitations'}</h2>
          <p>{project.projectType === 'TEAM PROJECT' ? (vi ? 'Đây là dự án nhóm. Nội dung mô tả chỉ giới hạn ở phần việc cá nhân đã tham gia, không nhận toàn bộ sản phẩm là đóng góp cá nhân.' : 'This was a team project. The description is limited to my own contribution and does not claim ownership of the entire product.') : (vi ? 'Đây là dự án cá nhân. Mô tả phản ánh phạm vi đã thực hiện và quá trình học tập, không đồng nghĩa với sản phẩm thương mại hoặc production-ready.' : 'This is an individual project. The description reflects the implemented scope and learning process, not a claim that the product is commercial or production-ready.')}</p>
          <p>{content.limitations}</p>
        </section>
        <div className="detail-actions">
          <a className="button-primary" href={project.repositoryUrl} target="_blank" rel="noreferrer">{vi ? 'MỞ SOURCE CODE' : 'VIEW SOURCE CODE'} <span>↗</span></a>
          {project.liveDemoUrl && <a className="button-secondary" href={project.liveDemoUrl} target="_blank" rel="noreferrer">LIVE DEMO <span>↗</span></a>}
          <button className="detail-back-bottom" type="button" onClick={onClose}>{vi ? '← QUAY LẠI PORTFOLIO' : '← BACK TO PORTFOLIO'}</button>
        </div>
      </article>
    </div>
  )
}
export default ProjectDetail
