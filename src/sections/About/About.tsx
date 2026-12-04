import './About.css'
type Props = { language: 'en' | 'vi' }
function About({ language }: Props) {
  const vi = language === 'vi'
  const cards = vi ? [
    { number: '01', title: 'Cách tôi tiếp cận', body: 'Bắt đầu từ vấn đề có thể quan sát, tìm nguyên nhân gốc, chọn thay đổi nhỏ nhưng có tác động rõ ràng, rồi bổ sung kiểm thử để hạn chế hồi quy.' },
    { number: '02', title: 'Điều tôi tập trung', body: 'Backend development với Node.js và TypeScript; thiết kế API, phân tách trách nhiệm, bảo mật, xử lý bất đồng bộ, tính nhất quán dữ liệu và khả năng quan sát hệ thống.' },
    { number: '03', title: 'Hướng tôi theo đuổi', body: 'Tìm kiếm cơ hội thực tập hoặc Fresher Backend để học cách phát triển, review, kiểm thử và vận hành phần mềm trong môi trường kỹ thuật thực tế.' },
  ] : [
    { number: '01', title: 'How I approach problems', body: 'Start with an observable problem, investigate its root cause, choose a focused change with a clear purpose, and add regression coverage to reduce the chance of repeating it.' },
    { number: '02', title: 'What I am working on', body: 'Backend development with Node.js and TypeScript: API design, separation of concerns, security, asynchronous processing, data consistency, and system observability.' },
    { number: '03', title: 'Where I want to grow', body: 'Looking for an internship or Fresher Backend opportunity to learn how software is developed, reviewed, tested, and operated within a real engineering team.' },
  ]
  return <section className="about-section" id="about" aria-labelledby="about-title" data-reveal>
    <div className="about-heading"><p className="eyebrow">{vi ? '01 / GIỚI THIỆU' : '01 / ABOUT'}</p><h2 id="about-title">{vi ? <>Học cách xây dựng<br /><span>hệ thống đáng tin cậy.</span></> : <>Learning to build<br /><span>systems worth trusting.</span></>}</h2></div>
    <div className="about-lead"><p className="about-lead-label">{vi ? 'ĐIỂM XUẤT PHÁT' : 'WHERE I AM TODAY'}</p><p>{vi ? 'Tôi là sinh viên năm 4 ngành Công nghệ thông tin tại HUFLIT, định hướng phát triển thành Backend Engineer. Tôi đang tìm kiếm cơ hội thực tập hoặc Fresher để chuyển kiến thức và quá trình tự thực hành thành năng lực kỹ thuật trong môi trường làm việc thực tế.' : 'I am a fourth-year Information Technology student at HUFLIT, working toward a career as a Backend Engineer. I am seeking an internship or Fresher opportunity to turn my studies and self-directed engineering practice into practical skills within a real team.'}</p></div>
    <div className="about-cards">{cards.map((card) => <article className="about-card" key={card.number}><span>{card.number}</span><h3>{card.title}</h3><p>{card.body}</p></article>)}</div>
    <div className="about-principle"><span>{vi ? 'NGUYÊN TẮC LÀM VIỆC' : 'WORKING PRINCIPLE'}</span><p>{vi ? 'Không xem một lần build thành công là điểm kết thúc. Tôi muốn hiểu vì sao giải pháp hoạt động, giới hạn của nó ở đâu và cách kiểm chứng thay đổi.' : 'A successful build is not the finish line. I want to understand why a solution works, where its limits are, and how each change can be verified.'}</p></div>
  </section>
}
export default About