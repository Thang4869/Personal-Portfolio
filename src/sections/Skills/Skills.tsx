import { journey, skillGroups } from '../../data/skills'
import './Skills.css'

type Language = 'en' | 'vi'
const labelsVi: Record<string, { title: string; summary: string; evidence: string }> = {
  languages: { title: 'Ngôn ngữ lập trình', summary: 'Các ngôn ngữ đã sử dụng trong dự án Backend, Web và Mobile.', evidence: 'Được áp dụng ở các mức độ khác nhau trong TriAD, Visual Asset Hub, MamNon và TMDT.' },
  backend: { title: 'Backend & API', summary: 'Phát triển phía server, thiết kế API và triển khai application services.', evidence: 'TriAD Backend, Visual Asset Hub; thực hành API nền tảng trong TMDT và MamNon.' },
  data: { title: 'Cơ sở dữ liệu & lưu trữ', summary: 'Relational persistence, schema changes, caching và data access.', evidence: 'TriAD Backend, Visual Asset Hub và thực hành SQL Server trong TMDT.' },
  architecture: { title: 'Kiến trúc & bảo mật', summary: 'Áp dụng design principles và cân nhắc các biện pháp bảo mật trong quá trình triển khai.', evidence: 'TriAD Backend — modular composition, token replay protection và architecture checks.' },
  quality: { title: 'Kiểm thử & chất lượng', summary: 'Automated checks và review practices nhằm hạn chế regression.', evidence: 'TriAD — unit tests, browser tests, CI quality gates và regression coverage.' },
  delivery: { title: 'DevOps & observability', summary: 'Deployment workflows, diagnostics, tracing và recovery concepts.', evidence: 'TriAD Backend — tracing, health checks, automation và backup / recovery acceptance.' },
  tools: { title: 'Công cụ & quy trình', summary: 'Các công cụ thường dùng để phát triển, kiểm tra, cộng tác và duy trì dự án.', evidence: 'Được sử dụng xuyên suốt dự án cá nhân và nhóm, bao gồm cộng tác qua pull request.' },
}
const journeyVi = [
  { title: 'Xây dựng nền tảng', description: 'Củng cố kiến thức lập trình, tư duy hướng đối tượng, cấu trúc dữ liệu và thói quen viết code dễ hiểu.' },
  { title: 'Biến kiến thức thành hệ thống', description: 'Phát triển TriAD như một dự án kỹ thuật end-to-end, kết nối API, persistence, authentication và giao diện trình duyệt.' },
  { title: 'Chủ động cải thiện độ tin cậy', description: 'Xử lý các failure mode thực tế: race conditions, token replay, input validation, automated tests, observability và recovery workflows.' },
  { title: 'Phát triển theo định hướng Backend', description: 'Tiếp tục đào sâu system design, production operations và engineering judgment thông qua implementation và review.' },
]
function Skills({ language = 'en' }: { language?: Language }) {
  const vi = language === 'vi'
  return (
    <section className="skills-section" id="skills" aria-labelledby="skills-title" data-reveal>
      <div className="skills-heading"><div><p className="eyebrow">{vi ? '03 / NĂNG LỰC KỸ THUẬT' : '03 / SKILLS & TOOLS'}</p><h2 id="skills-title">{vi ? <>Công cụ để <span>xây dựng.</span></> : <>Tools to <span>build with.</span></>}</h2></div><p className="skills-intro">{vi ? 'Các nhóm kỹ năng và công nghệ đã được tiếp xúc, thực hành qua dự án và quá trình học tập.' : 'Skills and technologies I have explored and applied through projects and ongoing study. Grouped to make relevant experience easier to scan.'}</p></div>
      <div className="skills-grid">{skillGroups.map((group) => { const translated = labelsVi[group.id]; return <article className="skill-card" key={group.id} data-reveal>
        <div className="skill-card-topline"><span>{group.number} / {vi ? 'NHÓM KỸ NĂNG' : 'SKILL CATEGORY'}</span><span aria-hidden="true">↗</span></div>
        <h3>{vi ? translated.title : group.title}</h3><p className="skill-summary">{vi ? translated.summary : group.summary}</p>
        <div className="skill-tags" aria-label={vi ? translated.title : group.title}>{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
        <p className="skill-evidence"><span>{vi ? 'BỐI CẢNH ÁP DỤNG' : 'PROJECT CONTEXT'}</span>{vi ? translated.evidence : group.evidence}</p>
      </article> })}</div>
      <div className="journey-block"><div className="journey-heading"><p className="eyebrow">{vi ? 'HÀNH TRÌNH KỸ THUẬT' : 'THE ENGINEERING JOURNEY'}</p><h3>{vi ? <>Tiến bộ qua <span>thực hành.</span></> : <>Progress through <span>building.</span></>}</h3></div>
        <ol className="journey-list">{journey.map((item, index) => <li className="journey-item" key={item.number}><span className="journey-number">{item.number}</span><div><h4>{vi ? journeyVi[index].title : item.title}</h4><p>{vi ? journeyVi[index].description : item.description}</p></div></li>)}</ol>
      </div>
      <p className="skills-footnote">{vi ? 'Danh sách phản ánh công nghệ đã tiếp xúc và áp dụng trong dự án, không phải thang đo mức độ thành thạo hoặc chứng chỉ chính thức.' : 'This list reflects technologies encountered and applied in project work. It is not a formal proficiency rating or certification.'}</p>
    </section>
  )
}
export default Skills
