// ============================================================
//  V6 — Văn Hoá Gốc · screens (part 2)
// ============================================================
const { useState: s6b } = React;

// =====================================================================
//  BÀI HỌC (CMS list: App → Book → Week → Lesson)
// =====================================================================
function LessonsScreen({role}){
  const [book, setBook] = s6b(0);
  const lessons = window.V6_LESSONS;
  const tIcon = t => window.v6content(t)||window.V6_MEDIA[0];
  const typeName = t => (window.v6content(t)||{}).name||'Bài đọc';
  return (
    <>
      <PageHead icon="bookOpen" color="#2563eb" title="Bài học" role={role}
        sub="Quản lý kho học liệu theo cấu trúc Ứng dụng → Sách → Tuần → Bài học."
        actions={<><button className="btn"><Icon name="upload2" size={15}/>Nhập từ file</button><button className="btn btn-primary"><Icon name="plus" size={15}/>Thêm bài học</button></>}/>
      <div style={{display:'flex',gap:10,flexWrap:'wrap',marginBottom:16}}>
        <select className="ctrl" style={{maxWidth:230}} defaultValue="Văn Hoá Gốc · Tiểu học"><option>Văn Hoá Gốc · Tiểu học</option><option>Văn Hoá Gốc · THCS</option></select>
        <div className="v6-chips">
          {window.V6_TREE.books.map((b,i)=>(
            <button key={i} className="v6-chip" style={{cursor:'pointer',borderColor:book===i?b.color:'var(--line)',color:book===i?b.color:'var(--ink-soft)',background:book===i?b.color+'12':'#fff',fontWeight:book===i?800:600}} onClick={()=>setBook(i)}>
              <span className="ch-dot" style={{background:b.color}}></span>{b.name} · {b.lessons} bài
            </button>
          ))}
        </div>
      </div>
      <div className="v6-panel">
        <table className="tbl" style={{margin:0}}>
          <thead><tr>
            <th style={{width:40}}></th><th>Bài học</th><th style={{width:120}}>Loại</th>
            <th style={{width:90}}>Tuần</th><th style={{width:90}}>Tiết</th><th style={{width:120}}>Trạng thái</th><th style={{width:90}}></th>
          </tr></thead>
          <tbody>
            {lessons.map(l=>{const ic=tIcon(l.type);return (
              <tr key={l.id}>
                <td><span className="rw-ic" style={{background:ic.color,width:32,height:32}}><Icon name={ic.icon} size={16}/></span></td>
                <td><b style={{fontWeight:700}}>{l.name}</b><div style={{fontSize:12,color:'var(--muted)',marginTop:2}}>{l.theme}</div></td>
                <td><span className="dh-tag" style={{background:ic.bg,color:ic.color,display:'inline-block'}}>{typeName(l.type)}</span></td>
                <td className="muted">Tuần {l.tuan}</td>
                <td className="muted">{Array.isArray(l.tiet)?l.tiet.join(', '):l.tiet}</td>
                <td><span className="badge badge-saved">Đã xuất bản</span></td>
                <td><div style={{display:'flex',gap:4,justifyContent:'flex-end'}}><button className="btn-icon"><Icon name="edit" size={16}/></button><button className="btn-icon"><Icon name="dots" size={16}/></button></div></td>
              </tr>
            );})}
          </tbody>
        </table>
      </div>
    </>
  );
}

// =====================================================================
//  GIAO BÀI (assign practice to class)
// =====================================================================
function AssignScreen({role}){
  const [cls, setCls] = s6b('Lớp 2A');
  const items = window.V6_LESSONS.slice(0,6);
  const tIcon = t => window.v6content(t)||window.V6_MEDIA[0];
  const [assigned, setAssigned] = s6b(new Set([1,3]));
  const toggle = id => setAssigned(a=>{const n=new Set(a); n.has(id)?n.delete(id):n.add(id); return n;});
  return (
    <>
      <PageHead icon="send" color="#2563eb" title="Giao bài" role={role}
        sub="Giao bài học / luyện tập cho lớp, nhóm hoặc từng học sinh, kèm hạn nộp."
        actions={<select className="ctrl" style={{minWidth:150}} value={cls} onChange={e=>setCls(e.target.value)}><option>Lớp 2A</option><option>Lớp 2B</option><option>Lớp 2C</option><option>Nhóm khá</option></select>}/>
      <div className="v6-panel">
        <div className="v6-panel-head">
          <div className="v6-panel-title"><span className="pt-ic" style={{background:'#2563eb'}}><Icon name="bookOpen" size={15}/></span>Chọn bài để giao cho <span style={{color:'var(--blue-700)'}}>{cls}</span></div>
          <span style={{fontSize:13,color:'var(--muted)'}}><b style={{color:'var(--ink)'}}>{assigned.size}</b> bài đã chọn</span>
        </div>
        <div className="v6-list">
          {items.map(l=>{const ic=tIcon(l.type);const on=assigned.has(l.id);return (
            <div className="v6-row" key={l.id}>
              <span className="rw-ic" style={{background:ic.color}}><Icon name={ic.icon} size={18}/></span>
              <div className="rw-main"><div className="rw-name">{l.name}</div><div className="rw-meta">Tuần {l.tuan} · {ic.name}</div></div>
              <div className="rw-act">
                {on && <input className="ctrl" type="date" style={{height:38,width:150}} defaultValue="2026-06-20"/>}
                <button className={'btn '+(on?'btn-primary':'')} onClick={()=>toggle(l.id)}>
                  {on?<><Icon name="check" size={14} stroke={3}/>Đã chọn</>:<><Icon name="plus" size={14}/>Giao</>}
                </button>
              </div>
            </div>
          );})}
        </div>
        <div className="draft-foot">
          <div className="draft-history"><Icon name="calendar" size={15}/>Hạn nộp mặc định: 20/06/2026</div>
          <button className="btn btn-primary btn-lg"><Icon name="send" size={15}/>Giao {assigned.size} bài cho {cls}</button>
        </div>
      </div>
    </>
  );
}

// =====================================================================
//  KẾT QUẢ & ĐIỂM (practice / class / school + point breakdown)
// =====================================================================
function ResultsScreen({role}){
  const [tab, setTab] = s6b('class');
  const rows = [
    {name:'Nguyễn An',   cls:'2A', pr:42, th:38, sum:80, done:96},
    {name:'Trần Bình',   cls:'2A', pr:38, th:34, sum:72, done:88},
    {name:'Lê Chi',      cls:'2A', pr:45, th:41, sum:86, done:100},
    {name:'Phạm Dũng',   cls:'2B', pr:30, th:28, sum:58, done:74},
    {name:'Vũ Hà',       cls:'2B', pr:40, th:36, sum:76, done:92},
  ];
  const classAgg = [
    {name:'Lớp 2A', avg:7.9, done:94, color:'#16a34a'},
    {name:'Lớp 2B', avg:7.1, done:81, color:'#2563eb'},
    {name:'Lớp 2C', avg:6.6, done:73, color:'#d97706'},
  ];
  return (
    <>
      <PageHead icon="chart" color="#0d9488" title="Kết quả & Điểm" role={role}
        sub="Theo dõi điểm luyện tập, điểm lý thuyết và tổng điểm theo học sinh, lớp và trường."
        actions={<button className="btn"><Icon name="download" size={15}/>Xuất Excel</button>}/>
      <div className="pt-tabs">
        {[['practice','Theo bài luyện tập'],['class','Theo lớp'],['school','Theo trường']].map(([id,n])=>(
          <button key={id} className={'pt-tab'+(tab===id?' on':'')} onClick={()=>setTab(id)}>{n}</button>
        ))}
      </div>

      {tab==='class' && (
        <>
          <div className="v6-stats" style={{gridTemplateColumns:'repeat(3,1fr)'}}>
            <div className="v6-stat"><span className="st-ic" style={{background:'#2563eb'}}><Icon name="target" size={20}/></span><div className="st-num">7,4</div><div className="st-label">Điểm trung bình</div></div>
            <div className="v6-stat"><span className="st-ic" style={{background:'#16a34a'}}><Icon name="check" size={20}/></span><div className="st-num">86%</div><div className="st-label">Tỉ lệ hoàn thành</div></div>
            <div className="v6-stat"><span className="st-ic" style={{background:'#7c3aed'}}><Icon name="idcard" size={20}/></span><div className="st-num">128</div><div className="st-label">Lượt nộp bài</div></div>
          </div>
          <div className="v6-panel">
            <table className="tbl" style={{margin:0}}>
              <thead><tr><th>Học sinh</th><th style={{width:70}}>Lớp</th><th style={{width:130}} className="ctr">Luyện tập</th><th style={{width:130}} className="ctr">Lý thuyết</th><th style={{width:120}} className="ctr">Tổng</th><th style={{width:170}}>Hoàn thành</th></tr></thead>
              <tbody>
                {rows.map((r,i)=>(
                  <tr key={i}>
                    <td><b style={{fontWeight:700}}>{r.name}</b></td>
                    <td className="muted">{r.cls}</td>
                    <td style={{textAlign:'center'}}><span className="point-pill practice">{r.pr}</span></td>
                    <td style={{textAlign:'center'}}><span className="point-pill theory">{r.th}</span></td>
                    <td style={{textAlign:'center'}}><span className="point-pill sum">{r.sum}</span></td>
                    <td><div style={{display:'flex',alignItems:'center',gap:10}}><div className="v6-bar" style={{width:100}}><i style={{width:r.done+'%',background:r.done>=90?'#16a34a':r.done>=80?'#2563eb':'#d97706'}}/></div><span style={{fontWeight:700,fontSize:13}}>{r.done}%</span></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab==='practice' && (
        <div className="v6-panel"><div className="v6-list">
          {window.V6_LESSONS.slice(0,5).map((l,i)=>(
            <div className="v6-row" key={i}>
              <span className="rw-ic" style={{background:'#2563eb'}}><Icon name="puzzle" size={17}/></span>
              <div className="rw-main"><div className="rw-name">{l.name}</div><div className="rw-meta">Tuần {l.tuan} · {28+i*6} lượt làm</div></div>
              <div className="rw-act"><span className="point-pill sum">TB {(6.8+i*0.2).toFixed(1)}</span><div className="v6-bar"><i style={{width:(70+i*5)+'%',background:'#16a34a'}}/></div></div>
            </div>
          ))}
        </div></div>
      )}

      {tab==='school' && (
        <div className="v6-panel"><div className="v6-list">
          {classAgg.map((c,i)=>(
            <div className="v6-row" key={i}>
              <span className="rw-ic" style={{background:c.color}}><Icon name="graduate" size={17}/></span>
              <div className="rw-main"><div className="rw-name">{c.name}</div><div className="rw-meta">Điểm TB {c.avg} · {c.done}% hoàn thành</div></div>
              <div className="rw-act"><div className="v6-bar"><i style={{width:c.done+'%',background:c.color}}/></div><span style={{fontWeight:800,color:c.color,minWidth:42,textAlign:'right'}}>{c.done}%</span></div>
            </div>
          ))}
        </div></div>
      )}
    </>
  );
}

// =====================================================================
//  SỰ KIỆN (events + ranking)
// =====================================================================
function EventsScreen({role}){
  const events = [
    {name:'Đọc sách mùa hè',   date:'01/06 – 30/06/2026', status:'Đang chạy', sc:'#15803d', grad:'linear-gradient(135deg,#16a34a,#0d9488)', icon:'bookOpen',
      ranks:[['Lê Chi',2480],['Nguyễn An',2310],['Vũ Hà',2180]]},
    {name:'Rung chuông vàng',  date:'10/06 – 17/06/2026', status:'Sắp diễn ra', sc:'#b45309', grad:'linear-gradient(135deg,#f59e0b,#ea580c)', icon:'trophy',
      ranks:[['Trần Bình',0],['Phạm Dũng',0],['Lê Chi',0]]},
  ];
  const g = i => i===0?'g1':i===1?'g2':i===2?'g3':'gn';
  return (
    <>
      <PageHead icon="trophy" color="#d97706" title="Sự kiện" role={role}
        sub="Tổ chức sự kiện học tập, xếp hạng bảng vàng và trao thưởng theo điểm."
        actions={<button className="btn btn-primary"><Icon name="plus" size={15}/>Tạo sự kiện</button>}/>
      <div className="event-grid">
        {events.map((e,i)=>(
          <div className="event-card" key={i}>
            <div className="event-banner" style={{background:e.grad}}>
              <span className="eb-ic"><Icon name={e.icon} size={24}/></span>
              <div><div className="eb-name">{e.name}</div><div className="eb-date">{e.date}</div></div>
              <span className="event-status" style={{color:e.sc}}>{e.status}</span>
            </div>
            <div className="event-body">
              <div className="ds-label" style={{fontSize:11.5,fontWeight:800,letterSpacing:'.05em',textTransform:'uppercase',color:'var(--muted-2)',marginBottom:8}}>Bảng xếp hạng</div>
              {e.ranks.map((r,j)=>(
                <div className="rank-row" key={j}>
                  <span className={'rk-pos '+g(j)}>{j+1}</span>
                  <span className="rk-name">{r[0]}</span>
                  <span className="rk-pt">{r[1]? r[1].toLocaleString('vi')+' đ' : '—'}</span>
                </div>
              ))}
              <div style={{display:'flex',gap:8,marginTop:14}}>
                <button className="btn" style={{flex:1}}><Icon name="chart" size={15}/>Bảng xếp hạng</button>
                <button className="btn" style={{flex:1}}><Icon name="download" size={15}/>Xuất kết quả</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// =====================================================================
//  TÀI KHOẢN & PHÂN QUYỀN (access module matrix)
// =====================================================================
function AccountsScreen({role}){
  const members = [
    {name:'Nguyễn Thị Lan', email:'lan@vhg.edu.vn', role:'Biên tập viên', rc:'#7c3aed', app:'Full', book:'Sửa', week:'Sửa'},
    {name:'Trần Văn Minh',  email:'minh@vhg.edu.vn', role:'Quản trị trường', rc:'#0d9488', app:'Xem', book:'Xem', week:'Xem'},
    {name:'Lê Hồng Phúc',   email:'phuc@vhg.edu.vn', role:'Giáo viên', rc:'#ea580c', app:'Xem', book:'—', week:'—'},
    {name:'Phạm Quốc Bảo',  email:'bao@vhg.edu.vn', role:'Quản trị hệ thống', rc:'#1d4ed8', app:'Full', book:'Full', week:'Full'},
  ];
  const dot = v => v==='Full'?<span className="perm-dot full"><Icon name="check" size={12} stroke={3}/></span>
    : v==='Xem'?<span className="perm-dot view"><Icon name="eye" size={12}/></span>
    : v==='Sửa'?<span className="perm-dot edit"><Icon name="edit" size={11}/></span>
    : <span className="perm-dot no"><Icon name="x" size={11}/></span>;
  return (
    <>
      <PageHead icon="idcard" color="#1d4ed8" title="Tài khoản & phân quyền" role={role}
        sub="Phân quyền truy cập theo module (Ứng dụng / Sách / Tuần) với các mức Full · Xem · Sửa · Xoá."
        actions={<button className="btn btn-primary"><Icon name="plus" size={15}/>Thêm tài khoản</button>}/>
      <div className="matrix">
        <table>
          <thead><tr><th>Thành viên</th><th>Vai trò</th><th className="ctr">Ứng dụng</th><th className="ctr">Sách</th><th className="ctr">Tuần</th><th className="ctr"></th></tr></thead>
          <tbody>
            {members.map((m,i)=>(
              <tr key={i}>
                <td><b style={{fontWeight:700}}>{m.name}</b><div style={{fontSize:12,color:'var(--muted)'}}>{m.email}</div></td>
                <td><span className="dh-tag" style={{background:m.rc+'18',color:m.rc,display:'inline-block'}}>{m.role}</span></td>
                <td className="ctr">{dot(m.app)}</td>
                <td className="ctr">{dot(m.book)}</td>
                <td className="ctr">{dot(m.week)}</td>
                <td className="ctr"><button className="btn-icon"><Icon name="settings" size={16}/></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="v6-chips" style={{marginTop:16}}>
        <span className="v6-chip"><span className="perm-dot full" style={{width:18,height:18}}><Icon name="check" size={10} stroke={3}/></span>Full — toàn quyền</span>
        <span className="v6-chip"><span className="perm-dot view" style={{width:18,height:18}}><Icon name="eye" size={10}/></span>Xem</span>
        <span className="v6-chip"><span className="perm-dot edit" style={{width:18,height:18}}><Icon name="edit" size={10}/></span>Sửa</span>
        <span className="v6-chip"><span className="perm-dot no" style={{width:18,height:18}}><Icon name="x" size={10}/></span>Không có quyền</span>
      </div>
    </>
  );
}

// =====================================================================
//  GENERIC LIST (apps, books, weeks, questions, exercises, comments,
//  schools, teachers, classes, students, codes, competency, settings)
// =====================================================================
const V6_GENERIC = {
  apps:{icon:'layers',color:'#2563eb',title:'Ứng dụng',sub:'Các sản phẩm học liệu trên hệ thống.',cols:['Tên ứng dụng','Sách','Trạng thái'],
    rows:[['Văn Hoá Gốc · Tiểu học','3 sách','Hiển thị'],['Văn Hoá Gốc · THCS','5 sách','Hiển thị'],['Luyện đọc nâng cao','2 sách','Ẩn']]},
  books:{icon:'book',color:'#7c3aed',title:'Sách',sub:'Quản lý sách trong từng ứng dụng.',cols:['Tên sách','Số tuần','Số bài'],
    rows:[['Tiếng Việt 2 · Tập 1','18 tuần','72 bài'],['Tiếng Việt 2 · Tập 2','17 tuần','68 bài'],['Đạo đức 2','35 tuần','35 bài']]},
  weeks:{icon:'calendar',color:'#0d9488',title:'Tuần học',sub:'Cấu trúc tuần học và chủ đề.',cols:['Tuần','Chủ đề','Số bài'],
    rows:[['Tuần 1','Em lớn lên từng ngày','4 bài'],['Tuần 2','Đi học vui sao','4 bài'],['Tuần 3','Niềm vui tuổi thơ','4 bài']]},
  questions:{icon:'list',color:'#16a34a',title:'Ngân hàng câu hỏi',sub:'Kho câu hỏi dùng cho bài tập và bài thi.',cols:['Câu hỏi','Dạng','Độ khó'],
    rows:[['Vì sao bạn nhỏ dậy sớm?','Chọn đáp án','Dễ'],['Sắp xếp các câu thành đoạn','Sắp xếp','Trung bình'],['Nối từ với hình','Nối','Dễ']]},
  exercises:{icon:'puzzle',color:'#0d9488',title:'Bài tập & Game',sub:'Game tương tác từ 7 dạng mẫu.',cols:['Tên bài tập','Dạng game','Số câu'],
    rows:[['Luyện đọc Tuần 1','Chọn đáp án','8 câu'],['Ghép tranh con vật','Ghép ảnh','6 câu'],['Nối từ - nghĩa','Nối','10 câu']]},
  comments:{icon:'message',color:'#ea580c',title:'Bình luận',sub:'Kiểm duyệt bình luận của học sinh.',cols:['Nội dung','Người gửi','Trạng thái'],
    rows:[['Bài đọc rất hay ạ!','HS Nguyễn An','Hiển thị'],['Em chưa hiểu câu 3','HS Trần Bình','Hiển thị'],['😀😀😀','HS Lê Chi','Chờ duyệt']]},
  schools:{icon:'building',color:'#0d9488',title:'Trường',sub:'Danh sách trường trong hệ thống.',cols:['Tên trường','Giáo viên','Học sinh'],
    rows:[['TH Lê Quý Đôn','24','680'],['TH Nguyễn Du','18','520'],['TH Kim Đồng','21','610']]},
  teachers:{icon:'users',color:'#2563eb',title:'Giáo viên',sub:'Quản lý tài khoản giáo viên.',cols:['Họ tên','Trường','Lớp phụ trách'],
    rows:[['Nguyễn Thị Lan','TH Lê Quý Đôn','2A, 2B'],['Trần Văn Minh','TH Nguyễn Du','3A'],['Lê Hồng Phúc','TH Kim Đồng','2C']]},
  classes:{icon:'graduate',color:'#7c3aed',title:'Lớp học',sub:'Danh sách lớp và sĩ số.',cols:['Lớp','Giáo viên','Sĩ số'],
    rows:[['Lớp 2A','Cô Lan','32 HS'],['Lớp 2B','Cô Lan','30 HS'],['Lớp 2C','Thầy Phúc','31 HS']]},
  students:{icon:'idcard',color:'#ea580c',title:'Học sinh',sub:'Quản lý học sinh, nhập/xuất danh sách.',cols:['Họ tên','Lớp','Mã học sinh'],
    rows:[['Nguyễn An','2A','HS2026001'],['Trần Bình','2A','HS2026002'],['Lê Chi','2A','HS2026003']]},
  codes:{icon:'shield',color:'#0d9488',title:'Mã kích hoạt',sub:'Tạo và quản lý mã kích hoạt tài khoản.',cols:['Mã','Gói','Trạng thái'],
    rows:[['VHG-2026-A1B2','1 năm','Chưa dùng'],['VHG-2026-C3D4','1 năm','Đã kích hoạt'],['VHG-2026-E5F6','6 tháng','Chưa dùng']]},
  competency:{icon:'award',color:'#d97706',title:'Khung năng lực',sub:'Năng lực & thành phần năng lực theo chương trình.',cols:['Năng lực','Thành phần','Môn'],
    rows:[['Đọc hiểu','Đọc đúng, đọc hiểu','Tiếng Việt'],['Viết','Viết câu, viết đoạn','Tiếng Việt'],['Nói & nghe','Trình bày, lắng nghe','Tiếng Việt']]},
  settings:{icon:'settings',color:'#64748b',title:'Cài đặt',sub:'Cấu hình hệ thống.',cols:['Mục','Giá trị','—'],
    rows:[['Tên hệ thống','Văn Hoá Gốc',''],['Giọng đọc mặc định','Nữ miền Bắc',''],['Thang điểm','Thang 10','']]},
};
function GenericScreen({id, role}){
  const c = V6_GENERIC[id];
  if(!c) return <div className="v6-empty"><div className="ve-ic"><Icon name="layers" size={26}/></div><div className="ve-t">Đang phát triển</div></div>;
  const stCls = v => /Hiển thị|Đã kích hoạt/.test(v)?'badge-saved':/Ẩn|Chờ/.test(v)?'badge-draft':'';
  return (
    <>
      <PageHead icon={c.icon} color={c.color} title={c.title} role={role} sub={c.sub}
        actions={<><button className="btn"><Icon name="search" size={15}/>Tìm kiếm</button><button className="btn btn-primary"><Icon name="plus" size={15}/>Thêm mới</button></>}/>
      <div className="v6-panel">
        <table className="tbl" style={{margin:0}}>
          <thead><tr><th style={{width:40}}></th>{c.cols.map((h,i)=><th key={i}>{h}</th>)}<th style={{width:80}}></th></tr></thead>
          <tbody>
            {c.rows.map((r,i)=>(
              <tr key={i}>
                <td><span className="rw-ic" style={{background:c.color,width:30,height:30}}><Icon name={c.icon} size={15}/></span></td>
                {r.map((cell,j)=>(
                  <td key={j} className={j===0?'':'muted'}>
                    {j===0 ? <b style={{fontWeight:700}}>{cell}</b>
                      : (j===r.length-1 && stCls(cell)) ? <span className={'badge '+stCls(cell)}>{cell}</span>
                      : cell}
                  </td>
                ))}
                <td><div style={{display:'flex',gap:4,justifyContent:'flex-end'}}><button className="btn-icon"><Icon name="edit" size={15}/></button><button className="btn-icon"><Icon name="dots" size={15}/></button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

Object.assign(window, { LessonsScreen, AssignScreen, ResultsScreen, EventsScreen, AccountsScreen, GenericScreen });
