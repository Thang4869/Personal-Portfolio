import './Credentials.css'

type Language = 'en' | 'vi'

function Credentials({ language = 'en' }: { language?: Language }) {
  const vi = language === 'vi'
  const groups = vi
    ? [{ title: 'Chứng chỉ', note: 'Chưa công bố chứng chỉ đã xác minh.' }, { title: 'Giải thưởng & ghi nhận', note: 'Chưa có giải thưởng hoặc ghi nhận chính thức được công bố.' }, { title: 'Nhận xét & đề xuất', note: 'Sẽ bổ sung khi có nhận xét được cho phép trích dẫn.' }]
    : [{ title: 'Certifications', note: 'No verified certifications published yet.' }, { title: 'Awards & recognition', note: 'No formal awards or recognition published yet.' }, { title: 'Recommendations', note: 'Will be added when an attributable recommendation is available and approved for publication.' }]
  const years = vi
    ? [{ label: 'Năm 1', note: 'Nền tảng và thích nghi đại học' }, { label: 'Năm 2', note: 'Củng cố kiến thức chuyên ngành' }, { label: 'Năm 3', note: 'Phát triển dự án và kỹ năng thực hành' }, { label: 'Năm 4', note: 'Hoàn thiện định hướng nghề nghiệp' }]
    : [{ label: 'Year 1', note: 'Foundations and university transition' }, { label: 'Year 2', note: 'Building core computing knowledge' }, { label: 'Year 3', note: 'Growing through projects and practice' }, { label: 'Year 4', note: 'Preparing for professional engineering work' }]
  return (
    <section className="credentials-section" id="credentials" aria-labelledby="credentials-title" data-reveal>
      <div className="credentials-heading"><div><p className="eyebrow">{vi ? '04 / HỌC TẬP & MINH CHỨNG' : '04 / ACADEMICS & CREDENTIALS'}</p><h2 id="credentials-title">{vi ? <>Hành trình <span>học tập.</span></> : <>Academic <span>journey.</span></>}</h2></div><p>{vi ? 'Các dấu mốc học tập theo từng năm. Điểm GPA sẽ được bổ sung sau khi có số liệu xác thực.' : 'A year-by-year view of the academic journey. GPA values will be added once verified figures are available.'}</p></div>
      <div className="academic-timeline" aria-label={vi ? 'Lộ trình học tập theo năm' : 'Academic timeline by year'}>
        {years.map((year, index) => <article className="academic-milestone" key={year.label}>
          <span className="academic-marker" aria-hidden="true" />
          <span className="academic-index">0{index + 1} / {vi ? 'CỘT MỐC' : 'MILESTONE'}</span>
          <h3>{year.label}</h3><p>{year.note}</p>
          <span className="academic-gpa">{vi ? 'GPA' : 'GPA'} <i>{vi ? 'SẼ CẬP NHẬT' : 'TO BE ADDED'}</i></span>
        </article>)}
      </div>
      <div className="credentials-subheading"><p className="eyebrow">{vi ? 'MINH CHỨNG CÓ THỂ XÁC THỰC' : 'VERIFIABLE EVIDENCE'}</p></div>
      <div className="credentials-grid">{groups.map((group, index) => <article className="credential-card" key={group.title}><span className="credential-index">0{index + 1} / {vi ? 'HỒ SƠ' : 'RECORD'}</span><h3>{group.title}</h3><p>{group.note}</p><span className="credential-status">{vi ? 'CHƯA CẬP NHẬT' : 'NOT PUBLISHED'}</span></article>)}</div>
    </section>
  )
}
export default Credentials
