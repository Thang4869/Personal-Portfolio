import { projects } from '../../data/projects'
import './Projects.css'

type Language = 'en' | 'vi'
type Props = { language?: Language; onOpenProject: (projectId: string) => void }

const viContent: Record<string, { category: string; summary: string; description: string }> = {
  'triad-backend': { category: 'KỸ THUẬT BACKEND', summary: 'Nền tảng API modular tập trung vào khả năng bảo trì, bảo mật và độ tin cậy khi vận hành.', description: 'Dự án Backend trọng tâm, được cải tiến qua nhiều vòng về architecture, authentication, xử lý bất đồng bộ, data consistency, testing và production operations.' },
  'triad-frontend': { category: 'KỸ THUẬT FRONTEND', summary: 'Giao diện thương mại điện tử theo hướng component-oriented, chú trọng state có thể dự đoán và tương tác dễ tiếp cận.', description: 'Phần Frontend đồng hành cùng TriAD Backend, tập trung vào rendering, phân tách controller/service, xử lý bất đồng bộ và chất lượng ở cấp trình duyệt.' },
  'visual-asset-hub': { category: 'FULL-STACK / .NET', summary: 'Ứng dụng quản lý digital asset được phát triển độc lập trong quá trình tìm hiểu kiến trúc hướng production.', description: 'Nỗ lực full-stack cá nhân đáng kể đầu tiên. Dự án khám phá asset organization, collections, tagging, collaboration và backend design; mức độ hoàn thiện chưa tương đương TriAD.' },
  mamnon: { category: 'ỨNG DỤNG DI ĐỘNG', summary: 'Ứng dụng quản lý mầm non với trải nghiệm Mobile dành cho phụ huynh, giáo viên và học sinh.', description: 'Dự án học thuật theo nhóm gồm phiên bản Web và Mobile. Tôi tham gia phát triển Flutter Mobile, điều chỉnh workflow cho thiết bị di động.' },
  tmdt: { category: 'PHÁT TRIỂN WEB', summary: 'Dự án học thuật cá nhân giai đoạn đầu, khám phá nền tảng của một ứng dụng mua sắm trực tuyến.', description: 'Được tự thực hiện trong giai đoạn đầu học lập trình, thực hành Node.js, Express, SQL Server và giao diện web cơ bản.' },
}

function Projects({ language = 'en', onOpenProject }: Props) {
  const vi = language === 'vi'
  const handleCardPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    event.currentTarget.style.setProperty('--pointer-x', (x * 100) + '%')
    event.currentTarget.style.setProperty('--pointer-y', (y * 100) + '%')
    event.currentTarget.style.setProperty('--tilt-x', ((0.5 - y) * 3.5) + 'deg')
    event.currentTarget.style.setProperty('--tilt-y', ((x - 0.5) * 4.5) + 'deg')
  }
  const resetCardPointer = (event: React.PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg')
    event.currentTarget.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <section className="projects-section" id="work" aria-labelledby="projects-title" data-reveal>
      <div className="projects-heading"><div><p className="eyebrow">{vi ? '02 / DỰ ÁN TIÊU BIỂU' : '02 / SELECTED WORK'}</p><h2 id="projects-title">{vi ? <>Minh chứng qua <span>thực hành.</span></> : <>Proof through <span>practice.</span></>}</h2></div><p className="projects-intro">{vi ? 'Năm dự án từ nền tảng học thuật đến quá trình thực hành kỹ thuật chuyên sâu hơn; đóng góp cá nhân được phân biệt rõ với phần việc của nhóm.' : 'Five projects from academic foundations to deeper engineering practice, with individual contributions distinguished from team work.'}</p></div>
      <div className="projects-grid">{projects.map((project, index) => {
        const translated = viContent[project.id]
        return <article className="project-card" key={project.id} data-reveal style={{ '--stagger-index': index } as React.CSSProperties} onPointerMove={handleCardPointerMove} onPointerLeave={resetCardPointer}>
          <div className="project-card-topline"><span className="project-number">{project.number} / CASE STUDY</span><span className="project-category">{vi ? translated.category : project.category}</span></div>
          <div className="project-card-body">
            <p className="project-label">{vi ? (project.projectType === 'TEAM PROJECT' ? 'DỰ ÁN NHÓM' : 'DỰ ÁN CÁ NHÂN') : project.projectType}</p>
            <h3>{project.title}</h3>
            <p className="project-summary">{vi ? translated.summary : project.summary}</p>
            <p className="project-description">{vi ? translated.description : project.description}</p>
            <div className="project-primary-language"><span>{vi ? 'NGÔN NGỮ CHÍNH' : 'PRIMARY LANGUAGE'}</span><strong>{project.primaryLanguage}</strong></div>
            <div className="project-stack" aria-label={vi ? 'Công nghệ sử dụng' : 'Technologies used'}>{project.technologies.slice(0, 6).map((technology) => <span className={technology === project.primaryLanguage ? 'technology-tag is-primary' : 'technology-tag'} key={technology}>{technology}</span>)}{project.technologies.length > 6 && <span className="technology-tag">+{project.technologies.length - 6}</span>}</div>
          </div>
          <div className="project-card-actions">
            <button className="project-link" type="button" onClick={() => onOpenProject(project.id)}><span>{vi ? 'XEM CHI TIẾT DỰ ÁN' : 'EXPLORE CASE STUDY'}</span><span aria-hidden="true">↗</span></button>
            {project.liveDemoUrl && <a className="project-demo-link" href={project.liveDemoUrl} target="_blank" rel="noreferrer"><span>LIVE DEMO</span><span aria-hidden="true">↗</span></a>}
          </div>
        </article>
      })}</div>
      <div className="projects-footnote"><span className="footnote-mark" aria-hidden="true">✳</span><p>{vi ? 'Phạm vi dự án và đóng góp cá nhân được trình bày riêng biệt. Chỉ bổ sung bằng chứng kỹ thuật và số liệu khi có thể xác minh.' : 'Project scope and personal contributions are described separately. Technical evidence and measurable outcomes will be added only when verified.'}</p></div>
    </section>
  )
}
export default Projects
