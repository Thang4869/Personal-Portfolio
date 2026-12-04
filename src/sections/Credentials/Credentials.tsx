import './Credentials.css'

type Language = 'en' | 'vi'

function Credentials({ language = 'en' }: { language?: Language }) {
  const vi = language === 'vi'
  const groups = vi
    ? [{ title: 'Chứng chỉ', note: 'Chưa công bố chứng chỉ đã xác minh.' }, { title: 'Giải thưởng & ghi nhận', note: 'Chưa có giải thưởng hoặc ghi nhận chính thức được công bố.' }, { title: 'Nhận xét & đề xuất', note: 'Sẽ bổ sung khi có nhận xét được cho phép trích dẫn.' }]
    : [{ title: 'Certifications', note: 'No verified certifications published yet.' }, { title: 'Awards & recognition', note: 'No formal awards or recognition published yet.' }, { title: 'Recommendations', note: 'Will be added when an attributable recommendation is available and approved for publication.' }]
  return (
    <section className="credentials-section" id="credentials" aria-labelledby="credentials-title" data-reveal>
      <div className="credentials-heading"><div><p className="eyebrow">{vi ? '04 / BẰNG CHỨNG XÁC THỰC' : '04 / CREDENTIALS'}</p><h2 id="credentials-title">{vi ? <>Niềm tin từ <span>bằng chứng.</span></> : <>Trust through <span>evidence.</span></>}</h2></div><p>{vi ? 'Khu vực dành cho chứng chỉ, thành tích và nhận xét có thể xác thực. Chỉ công bố thông tin có nguồn rõ ràng.' : 'A dedicated place for verifiable credentials, recognition, and recommendations. Only attributable information will be published.'}</p></div>
      <div className="credentials-grid">{groups.map((group, index) => <article className="credential-card" key={group.title}><span className="credential-index">0{index + 1} / {vi ? 'HỒ SƠ' : 'RECORD'}</span><h3>{group.title}</h3><p>{group.note}</p><span className="credential-status">{vi ? 'CHƯA CẬP NHẬT' : 'NOT PUBLISHED'}</span></article>)}</div>
    </section>
  )
}
export default Credentials
