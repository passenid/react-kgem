import React, { useMemo, useState } from 'react'

export default function StudentActivityTracker() {
  const [page, setPage] = useState('home')
  const [selectedStudent, setSelectedStudent] = useState(null)

  const [records, setRecords] = useState([
    {
      id: 1,
      grade: 2,
      classNum: 3,
      number: 15,
      name: '김민수',
      date: '2026-05-27',
      activity:
        '영어 발표 활동에서 뛰어난 의사소통 능력을 보였으며 팀 활동에 적극적으로 참여함.',
    },
    {
      id: 2,
      grade: 2,
      classNum: 3,
      number: 15,
      name: '김민수',
      date: '2026-05-20',
      activity: '모둠 토의에서 의견 조율 역할을 수행하며 협업 능력을 보여줌.',
    },
  ])

  const [form, setForm] = useState({
    grade: 1,
    classNum: 1,
    number: 1,
    name: '',
    date: new Date().toISOString().slice(0, 10),
    activity: '',
  })

  const groupedStudents = useMemo(() => {
    const map = {}
    records.forEach((record) => {
      const key = `${record.grade}-${record.classNum}-${record.number}-${record.name}`
      if (!map[key]) {
        map[key] = {
          grade: record.grade,
          classNum: record.classNum,
          number: record.number,
          name: record.name,
          latestDate: record.date,
          count: 0,
        }
      }
      map[key].count += 1
      if (record.date > map[key].latestDate) {
        map[key].latestDate = record.date
      }
    })
    return Object.values(map).sort((a, b) => {
      if (a.grade !== b.grade) return a.grade - b.grade
      if (a.classNum !== b.classNum) return a.classNum - b.classNum
      return a.number - b.number
    })
  }, [records])

  const studentRecords = records
    .filter(
      (r) =>
        selectedStudent &&
        r.grade === selectedStudent.grade &&
        r.classNum === selectedStudent.classNum &&
        r.number === selectedStudent.number &&
        r.name === selectedStudent.name
    )
    .sort((a, b) => b.date.localeCompare(a.date))

  const saveRecord = () => {
    if (!form.name || !form.activity) {
      alert('이름과 활동 내용을 입력하세요.')
      return
    }
    const newRecord = { ...form, id: Date.now() }
    setRecords((prev) => [...prev, newRecord])
    setForm({
      grade: 1,
      classNum: 1,
      number: 1,
      name: '',
      date: new Date().toISOString().slice(0, 10),
      activity: '',
    })
    setPage('home')
  }

  const downloadCSV = () => {
    const header = ['학년', '반', '번호', '이름', '날짜', '활동내용']
    const rows = records.map((r) => [
      r.grade,
      r.classNum,
      r.number,
      r.name,
      r.date,
      r.activity,
    ])
    const csvContent = [header, ...rows]
      .map((row) => row.map((item) => `"${item}"`).join(','))
      .join('\n')
    const blob = new Blob(['\uFEFF' + csvContent], {
      type: 'text/csv;charset=utf-8;',
    })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = '학생활동기록.csv'
    link.click()
  }

  const Avatar = ({ name, size = 80 }) => (
    <div
      className="ig-avatar"
      style={{ width: size, height: size, minWidth: size }}
    >
      <div className="ig-avatar-inner">
        <div className="ig-avatar-letter" style={{ fontSize: size * 0.42 }}>
          {name ? name.slice(0, 1) : '?'}
        </div>
      </div>
    </div>
  )

  return (
    <div className="ig-root">
      {/* 모바일 화면 맞춤 대형화 스타일 시트 */}
      <style>{`
        * { box-sizing: border-box; }
        html, body, #root { margin: 0; padding: 0; width: 100%; background: #fafafa; }
        
        .ig-root {
          min-height: 100vh;
          width: 100%;
          background: #fafafa;
          color: #262626;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
            "Helvetica Neue", Arial, "Apple SD Gothic Neo", sans-serif;
          padding-bottom: 140px; /* 더 커진 하단 탭바를 위한 충분한 여백 */
          font-size: 20px; /* 기본 폰트 크기 확대 (기존 18px) */
        }
        
        .ig-header {
          position: sticky;
          top: 0;
          z-index: 20;
          background: rgba(255,255,255,0.95);
          backdrop-filter: saturate(180%) blur(10px);
          border-bottom: 1px solid #dbdbdb;
        }
        
        .ig-header-inner {
          width: 100%;
          max-width: 100%;
          margin: 0 auto;
          padding: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        
        .ig-logo {
          font-family: "Billabong", "Pacifico", cursive, sans-serif;
          font-size: 46px; /* 로고 확대 */
          font-weight: 700;
          background: linear-gradient(45deg, #f9ce34, #ee2a7b, #6228d7);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          letter-spacing: 0.5px;
          line-height: 1;
        }
        
        .ig-add-btn {
          background: linear-gradient(45deg, #f9ce34, #ee2a7b, #6228d7);
          color: #fff;
          border: none;
          width: 56px; /* 터치 영역 확대 */
          height: 56px;
          border-radius: 50%;
          font-size: 34px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          line-height: 1;
        }
        
        .ig-container {
          width: 100%;
          max-width: 100%;
          margin: 0 auto;
          padding: 20px 24px;
        }

        /* 스토리 (상단 가로 스크롤 아바타) */
        .ig-stories {
          display: flex;
          gap: 24px;
          overflow-x: auto;
          padding-bottom: 20px;
          border-bottom: 1px solid #efefef;
          margin-bottom: 24px;
        }
        .ig-stories::-webkit-scrollbar { display: none; }
        
        .ig-story-item {
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          width: 110px; /* 모바일 가독성 증대 */
          flex-shrink: 0;
        }
        
        .ig-story-name {
          font-size: 18px;
          font-weight: 500;
          color: #262626;
          max-width: 100%;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        /* 인스타 그라데이션 아바타 */
        .ig-avatar {
          border-radius: 50%;
          padding: 4px;
          background: linear-gradient(45deg, #f9ce34, #ee2a7b, #6228d7);
        }
        
        .ig-avatar-inner {
          width: 100%;
          height: 100%;
          background: #fff;
          border-radius: 50%;
          padding: 3px;
          display: flex;
        }
        
        .ig-avatar-letter {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: linear-gradient(45deg, #f9ce34, #ee2a7b, #6228d7);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
        }

        /* 학생 리스트 */
        .ig-list { list-style: none; padding: 0; margin: 0; }
        
        .ig-list-item {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 22px 8px; /* 위아래 간격 넓혀 터치 실수 방지 */
          border-bottom: 1px solid #efefef;
          cursor: pointer;
        }
        
        .ig-list-item:hover { background: #fafafa; }
        .ig-list-info { flex: 1; min-width: 0; }
        
        .ig-list-name {
          font-size: 22px; /* 이름 크기 확대 */
          font-weight: 600;
          color: #262626;
        }
        
        .ig-list-meta {
          font-size: 17px;
          color: #8e8e8e;
          margin-top: 6px;
        }
        
        .ig-list-count {
          font-size: 19px;
          font-weight: 700;
          color: #ee2a7b;
          background: #fff0f5;
          padding: 6px 14px;
          border-radius: 20px;
        }

        /* 입력 폼 (전체 크기 대폭 확대) */
        .ig-form-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 30px;
        }
        
        .ig-form-title { font-size: 24px; font-weight: 700; }
        
        .ig-form-share {
          background: none;
          border: none;
          font-weight: 700;
          font-size: 22px; /* 상단 공유 버튼 확대 */
          background: linear-gradient(45deg, #f9ce34, #ee2a7b, #6228d7);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          cursor: pointer;
          padding: 6px;
        }
        
        .ig-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-bottom: 24px;
        }
        
        .ig-field-label {
          display: block;
          font-size: 17px;
          font-weight: 700;
          color: #8e8e8e;
          margin-bottom: 10px;
          padding-left: 4px;
        }
        
        .ig-select, .ig-input, .ig-textarea {
          width: 100%;
          border: 1px solid #dbdbdb;
          border-radius: 16px;
          padding: 22px 18px; /* 터치 및 타이핑 영역 대폭 확대 */
          background: #fff;
          font-size: 22px; /* 모바일 입력 시 자동 줌인 현상 방지 및 가독성 확보 */
          color: #262626;
          font-family: inherit;
          -webkit-appearance: none;
          appearance: none;
        }
        
        .ig-select {
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='10' viewBox='0 0 12 8'><path fill='%238e8e8e' d='M6 8L0 0h12z'/></svg>");
          background-repeat: no-repeat;
          background-position: right 18px center;
          padding-right: 44px;
        }
        
        .ig-input:focus, .ig-select:focus, .ig-textarea:focus {
          outline: none;
          border-color: #ee2a7b;
          box-shadow: 0 0 0 3px rgba(238, 42, 123, 0.1);
        }
        
        .ig-textarea {
          min-height: 240px; /* 입력 창 대폭 확대 */
          resize: vertical;
          line-height: 1.6;
        }
        
        .ig-name-row {
          display: flex;
          align-items: center;
          gap: 18px;
          border: 1px solid #dbdbdb;
          border-radius: 16px;
          padding: 14px 18px;
          background: #fff;
          margin-bottom: 24px;
        }
        
        .ig-name-row input {
          flex: 1;
          border: none;
          background: transparent;
          font-size: 22px;
          font-family: inherit;
          padding: 10px 0;
          outline: none;
        }
        
        .ig-primary-btn {
          width: 100%;
          padding: 22px;
          border: none;
          border-radius: 16px;
          background: linear-gradient(45deg, #f9ce34, #ee2a7b, #6228d7);
          color: #fff;
          font-size: 24px; /* 대형 하단 저장 버튼 */
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(238, 42, 123, 0.2);
        }
        .ig-primary-btn:hover { opacity: 0.92; }

        /* 학생 상세 정보 */
        .ig-profile {
          display: flex;
          align-items: center;
          gap: 32px;
          margin-bottom: 32px;
        }
        
        .ig-profile-name { font-size: 26px; font-weight: 600; }
        .ig-profile-sub { font-size: 18px; color: #8e8e8e; margin-top: 8px; }
        
        .ig-profile-stats {
          display: flex;
          gap: 28px;
          margin-top: 16px;
          font-size: 18px;
        }
        .ig-profile-stats b { font-weight: 700; color: #262626; }
        .ig-profile-stats span { color: #8e8e8e; margin-left: 6px; }

        /* 피드 형태 포스트 카드 */
        .ig-post {
          border: 1px solid #dbdbdb;
          border-radius: 16px;
          overflow: hidden;
          background: #fff;
          margin-bottom: 24px;
        }
        
        .ig-post-header {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 18px 20px;
          border-bottom: 1px solid #efefef;
        }
        
        .ig-post-name { font-size: 20px; font-weight: 600; }
        .ig-post-date { font-size: 16px; color: #8e8e8e; margin-top: 4px; }
        
        .ig-post-body {
          padding: 22px;
          font-size: 20px;
          line-height: 1.7;
          color: #262626;
          white-space: pre-wrap;
        }

        /* 하단 탭바 (모바일 한정 극대화) */
        .ig-tabbar {
          position: fixed;
          left: 0; right: 0; bottom: 0;
          background: #fff;
          border-top: 1px solid #dbdbdb;
          z-index: 20;
          box-shadow: 0 -4px 16px rgba(0,0,0,0.04);
        }
        
        .ig-tabbar-inner {
          width: 100%;
          margin: 0 auto;
          display: flex;
          justify-content: space-around;
          padding: 16px 0 calc(16px + env(safe-area-inset-bottom, 12px)); /* 아이폰 하단 홈바 대응 */
        }
        
        .ig-tab {
          background: none;
          border: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          font-size: 16px; /* 탭 글자 확대 */
          color: #8e8e8e;
          cursor: pointer;
          flex: 1;
        }
        
        .ig-tab.active { color: #262626; font-weight: 700; }
        .ig-tab-icon { font-size: 34px; line-height: 1; } /* 아이콘 대폭 확대 */

        .ig-back {
          background: none;
          border: none;
          font-size: 22px;
          font-weight: 600;
          color: #262626;
          cursor: pointer;
          padding: 6px 0;
        }

        .ig-empty {
          text-align: center;
          font-size: 18px;
          color: #8e8e8e;
          padding: 80px 0;
        }
      `}</style>

      {/* 상단 헤더 - 우측 내보내기 제거 */}
      <header className="ig-header">
        <div className="ig-header-inner">
          <div className="ig-logo">ClassGram</div>
          <div className="ig-header-actions">
            <button
              className="ig-add-btn"
              onClick={() => setPage('input')}
              aria-label="활동 입력"
            >
              +
            </button>
          </div>
        </div>
      </header>

      <div className="ig-container">
        {/* 홈 화면 */}
        {page === 'home' && (
          <main>
            <div className="ig-stories">
              {groupedStudents.length === 0 && (
                <div className="ig-empty" style={{ padding: '16px', width: '100%' }}>
                  아직 학생 기록이 없습니다.
                </div>
              )}
              {groupedStudents.map((student, idx) => (
                <button
                  key={idx}
                  className="ig-story-item"
                  onClick={() => {
                    setSelectedStudent(student)
                    setPage('detail')
                  }}
                >
                  <Avatar name={student.name} size={96} />
                  <span className="ig-story-name">{student.name}</span>
                </button>
              ))}
            </div>

            <ul className="ig-list">
              {groupedStudents.map((student, index) => (
                <li
                  key={index}
                  className="ig-list-item"
                  onClick={() => {
                    setSelectedStudent(student)
                    setPage('detail')
                  }}
                >
                  <Avatar name={student.name} size={76} />
                  <div className="ig-list-info">
                    <div className="ig-list-name">
                      {student.name}{' '}
                      <span style={{ color: '#8e8e8e', fontWeight: 400, fontSize: 17 }}>
                        · {student.grade}-{student.classNum}-{student.number}
                      </span>
                    </div>
                    <div className="ig-list-meta">
                      최근 기록 · {student.latestDate}
                    </div>
                  </div>
                  <div className="ig-list-count">{student.count}건</div>
                </li>
              ))}
            </ul>
          </main>
        )}

        {/* 활동 입력 화면 (대형 모바일 폼 세팅) */}
        {page === 'input' && (
          <section>
            <div className="ig-form-header">
              <button className="ig-back" onClick={() => setPage('home')}>
                ← 홈
              </button>
              <div className="ig-form-title">새 활동 기록</div>
              <button className="ig-form-share" onClick={saveRecord}>
                공유
              </button>
            </div>

            <div className="ig-grid-3">
              <div>
                <label className="ig-field-label">학년</label>
                <select
                  className="ig-select"
                  value={form.grade}
                  onChange={(e) =>
                    setForm({ ...form, grade: Number(e.target.value) })
                  }
                >
                  {[1, 2, 3].map((g) => (
                    <option key={g} value={g}>
                      {g}학년
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="ig-field-label">반</label>
                <select
                  className="ig-select"
                  value={form.classNum}
                  onChange={(e) =>
                    setForm({ ...form, classNum: Number(e.target.value) })
                  }
                >
                  {Array.from({ length: 9 }, (_, i) => i + 1).map((c) => (
                    <option key={c} value={c}>
                      {c}반
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="ig-field-label">번호</label>
                <select
                  className="ig-select"
                  value={form.number}
                  onChange={(e) =>
                    setForm({ ...form, number: Number(e.target.value) })
                  }
                >
                  {Array.from({ length: 35 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      {n}번
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="ig-name-row">
              <Avatar name={form.name} size={60} />
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="학생 이름 입력"
              />
            </div>

            <div style={{ marginBottom: 20 }}>
              <label className="ig-field-label">날짜</label>
              <input
                type="date"
                className="ig-input"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </div>

            <div style={{ marginBottom: 28 }}>
              <label className="ig-field-label">활동 내용</label>
              <textarea
                className="ig-textarea"
                value={form.activity}
                onChange={(e) => setForm({ ...form, activity: e.target.value })}
                placeholder="관찰 및 서술식 활동 내용을 자유롭게 적어주세요..."
              />
            </div>

            <button className="ig-primary-btn" onClick={saveRecord}>
              기록 저장하기
            </button>
          </section>
        )}

        {/* 학생별 상세 피드 화면 */}
        {page === 'detail' && selectedStudent && (
          <section>
            <div className="ig-form-header">
              <button className="ig-back" onClick={() => setPage('home')}>
                ← 홈
              </button>
              <div className="ig-form-title">{selectedStudent.name} 피드</div>
              <div style={{ width: 50 }} />
            </div>

            <div className="ig-profile">
              <Avatar name={selectedStudent.name} size={120} />
              <div>
                <div className="ig-profile-name">{selectedStudent.name}</div>
                <div className="ig-profile-sub">
                  {selectedStudent.grade}학년 {selectedStudent.classNum}반{' '}
                  {selectedStudent.number}번
                </div>
                <div className="ig-profile-stats">
                  <div>
                    <b>{studentRecords.length}</b>
                    <span>기록</span>
                  </div>
                  <div>
                    <span>최근</span>
                    <b> {selectedStudent.latestDate}</b>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ borderTop: '1px solid #dbdbdb', paddingTop: 24 }}>
              {studentRecords.map((record) => (
                <article key={record.id} className="ig-post">
                  <div className="ig-post-header">
                    <Avatar name={selectedStudent.name} size={54} />
                    <div>
                      <div className="ig-post-name">{selectedStudent.name}</div>
                      <div className="ig-post-date">{record.date}</div>
                    </div>
                  </div>
                  <div className="ig-post-body">{record.activity}</div>
                </article>
              ))}
              {studentRecords.length === 0 && (
                <div className="ig-empty">아직 등록된 활동이 없습니다.</div>
              )}
            </div>
          </section>
        )}
      </div>

      {/* 하단 탭바 (모바일 우선 빅 사이즈 디자인) */}
      <nav className="ig-tabbar">
        <div className="ig-tabbar-inner">
          <button
            className={`ig-tab ${page === 'home' ? 'active' : ''}`}
            onClick={() => setPage('home')}
          >
            <span className="ig-tab-icon">⌂</span>
            홈
          </button>
          <button
            className={`ig-tab ${page === 'input' ? 'active' : ''}`}
            onClick={() => setPage('input')}
          >
            <span className="ig-tab-icon">＋</span>
            기록
          </button>
          <button className="ig-tab" onClick={downloadCSV}>
            <span className="ig-tab-icon">↓</span>
            저장
          </button>
        </div>
      </nav>
    </div>
  )
}