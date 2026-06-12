// ============================================================
//  V6 — Văn Hoá Gốc · screens
// ============================================================
const { useState: s6, useMemo: m6 } = React;

// ---- shared header ----
function PageHead({icon, color, title, sub, role, actions}){
  return (
    <div>
      {role && (
        <span className="v6-roleline">
          <span className="rl-dot" style={{background:role.color}}><Icon name={role.icon} size={13}/></span>
          Đang xem với vai trò <b style={{color:'var(--ink)'}}>{role.name}</b>
        </span>
      )}
      <div className="v6-page-head">
        <div>
          <h1 className="v6-h1"><span className="h-ic" style={{background:color}}><Icon name={icon} size={22}/></span>{title}</h1>
          {sub && <p className="v6-h1-sub">{sub}</p>}
        </div>
        {actions && <div className="v6-head-actions">{actions}</div>}
      </div>
    </div>
  );
}

// =====================================================================
//  DASHBOARD
// =====================================================================
function DashStat({icon,color,num,label,delta,up}){
  return (
    <div className="v6-stat">
      {delta && <span className={'st-delta '+(up?'up':'flat')}>{delta}</span>}
      <span className="st-ic" style={{background:color}}><Icon name={icon} size={20}/></span>
      <div className="st-num">{num}</div>
      <div className="st-label">{label}</div>
    </div>
  );
}
function DashboardScreen({role, go}){
  const statsByRole = {
    editor:[
      {icon:'bookOpen',color:'#2563eb',num:'212',label:'Bài học đã xuất bản',delta:'+8',up:true},
      {icon:'wand',color:'#7c3aed',num:'34',label:'Nội dung AI tuần này',delta:'+12',up:true},
      {icon:'clipboard',color:'#d97706',num:'6',label:'Bản nháp chờ duyệt',delta:'mới',up:true},
      {icon:'puzzle',color:'#16a34a',num:'480',label:'Game tương tác',delta:'+5',up:true},
    ],
    sadmin:[
      {icon:'building',color:'#0d9488',num:'12',label:'Trường đang quản lý',delta:'flat',up:false},
      {icon:'users',color:'#2563eb',num:'148',label:'Giáo viên',delta:'+4',up:true},
      {icon:'graduate',color:'#7c3aed',num:'86',label:'Lớp học',delta:'+2',up:true},
      {icon:'idcard',color:'#ea580c',num:'3.240',label:'Học sinh',delta:'+120',up:true},
    ],
    teacher:[
      {icon:'graduate',color:'#ea580c',num:'4',label:'Lớp phụ trách',delta:'flat',up:false},
      {icon:'send',color:'#2563eb',num:'42',label:'Bài đã giao',delta:'+6',up:true},
      {icon:'check',color:'#16a34a',num:'86%',label:'Tỉ lệ hoàn thành',delta:'+4%',up:true},
      {icon:'target',color:'#7c3aed',num:'7,4',label:'Điểm TB lớp',delta:'+0,3',up:true},
    ],
    admin:[
      {icon:'building',color:'#0d9488',num:'12',label:'Trường',delta:'+1',up:true},
      {icon:'bookOpen',color:'#2563eb',num:'212',label:'Bài học',delta:'+8',up:true},
      {icon:'idcard',color:'#ea580c',num:'3.240',label:'Học sinh',delta:'+120',up:true},
      {icon:'trophy',color:'#d97706',num:'5',label:'Sự kiện đang chạy',delta:'flat',up:false},
    ],
  };
  const stats = statsByRole[role.id]||statsByRole.admin;
  const recent = window.V6_LESSONS.slice(0,5);
  const tIcon = t => window.v6content(t)||window.V6_MEDIA[0];
  return (
    <>
      <PageHead icon="grid" color="#1d4ed8" title={`Xin chào, ${role.name}`} sub="Tổng quan hoạt động trên hệ thống Văn Hoá Gốc." role={role}
        actions={<button className="btn btn-ai btn-lg" onClick={()=>go('create')}><Icon name="sparkles" size={16} fill/>Tạo nội dung mới</button>}/>
      <div className="v6-stats">{stats.map((s,i)=><DashStat key={i} {...s}/>)}</div>
      <div className="v6-grid2">
        <div className="v6-panel">
          <div className="v6-panel-head">
            <div className="v6-panel-title"><span className="pt-ic" style={{background:'#2563eb'}}><Icon name="bookOpen" size={15}/></span>Bài học gần đây</div>
            <span className="v6-panel-link" onClick={()=>go('lessons')}>Xem tất cả <Icon name="chevRight" size={13}/></span>
          </div>
          <div className="v6-list">
            {recent.map(l=>{const ic=tIcon(l.type);return (
              <div className="v6-row" key={l.id}>
                <span className="rw-ic" style={{background:ic.color}}><Icon name={ic.icon} size={18}/></span>
                <div className="rw-main"><div className="rw-name">{l.name}</div><div className="rw-meta">Tuần {l.tuan} · {l.theme}</div></div>
                <span className="badge badge-saved">Đã xuất bản</span>
              </div>
            );})}
          </div>
        </div>
        <div className="v6-panel">
          <div className="v6-panel-head">
            <div className="v6-panel-title"><span className="pt-ic" style={{background:'#7c3aed'}}><Icon name="clipboard" size={15}/></span>Cần xử lý</div>
          </div>
          <div className="v6-list">
            {[
              {n:'6 bản nháp AI chờ duyệt',m:'Bài đọc & câu hỏi',ic:'wand',c:'#7c3aed',to:'create'},
              {n:'Giao bài Tuần 7',m:'4 lớp chưa giao',ic:'send',c:'#2563eb',to:'assign'},
              {n:'Sự kiện "Đọc sách mùa hè"',m:'Kết thúc trong 3 ngày',ic:'trophy',c:'#d97706',to:'events'},
              {n:'12 mã kích hoạt sắp hết',m:'Trường Lê Quý Đôn',ic:'shield',c:'#0d9488',to:'codes'},
            ].map((x,i)=>(
              <div className="v6-row" key={i} style={{cursor:'pointer'}} onClick={()=>go(x.to)}>
                <span className="rw-ic" style={{background:x.c}}><Icon name={x.ic} size={17}/></span>
                <div className="rw-main"><div className="rw-name">{x.n}</div><div className="rw-meta">{x.m}</div></div>
                <Icon name="chevRight" size={16} style={{color:'var(--muted-2)'}}/>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

// =====================================================================
//  TẠO NỘI DUNG (authoring hub: AI tools + manual + game templates + draft review)
// =====================================================================
function CreateHub({role, pick}){
  const pickAi = { reading:'gen_text', voice:'gen_audio', video:'gen_text', exercise:'gen_quiz' };
  const [ai, setAi] = s6(pickAi[pick] || 'gen_quiz');
  const [games, setGames] = s6(new Set(['game_chon','game_noi']));
  const [draft, setDraft] = s6(false);
  const toggleGame = id => setGames(g=>{const n=new Set(g); n.has(id)?n.delete(id):n.add(id); return n;});
  const aiMeta = window.V6_AI.find(a=>a.id===ai);

  return (
    <>
      <PageHead icon="wand" color="#6d5cf6" title="Tạo nội dung" role={role}
        sub="Tạo học liệu, câu hỏi và game tương tác — bằng AI hoặc thủ công, bám sát chương trình."/>

      <div className="sec-divider"><span className="sd-name">Tạo bằng AI</span><span className="sd-line"></span></div>
      <div className="v6-authgrid">
        {window.V6_AI.map(a=>(
          <button key={a.id} className="auth-card" style={{['--ac']:a.color,['--acs']:a.color+'2e'}} onClick={()=>{setAi(a.id);setDraft(false);}}>
            <span className="ac-ic"><Icon name={a.icon} size={24}/></span>
            <span>
              <span className="ac-name">{a.name}</span>
              <span className="ac-sub">{a.sub}</span>
              <span className="ac-go">{ai===a.id?'Đang chọn':'Chọn'} <Icon name="chevRight" size={13}/></span>
            </span>
          </button>
        ))}
      </div>

      {/* AI config card */}
      <div className="draft-wrap" style={{marginTop:6}}>
        <div className="draft-head">
          <span className="dr-ic"><Icon name={aiMeta.icon} size={20}/></span>
          <div style={{flex:1}}>
            <div className="dr-t">{aiMeta.name}</div>
            <div className="dr-s">{aiMeta.sub}</div>
          </div>
          <span className="badge badge-draft"><Icon name="sparkles" size={12} fill/>AI</span>
        </div>
        <div style={{padding:'20px 22px'}}>
          <div className="cfg-grid">
            <div className="cfg-field"><div className="cf-label">Khối / Lớp</div><select className="ctrl" defaultValue="Lớp 2"><option>Lớp 1</option><option>Lớp 2</option><option>Lớp 3</option></select></div>
            <div className="cfg-field"><div className="cf-label">Tuần · Tiết học</div><select className="ctrl">{window.V6_LESSONS.slice(0,8).map(l=><option key={l.id}>Tuần {l.tuan} · {l.name}</option>)}</select></div>
          </div>

          {ai==='gen_quiz' && (
            <>
              <div className="sec-divider" style={{margin:'20px 0 12px'}}><span className="sd-name">Dạng game ({games.size})</span><span className="sd-line"></span></div>
              <div className="game-grid">
                {window.V6_GAMES.map(g=>{const on=games.has(g.id);return (
                  <button key={g.id} className={'game-card'+(on?' on':'')} style={{['--gc']:g.color,['--gcbg']:g.color+'12'}} onClick={()=>toggleGame(g.id)}>
                    <span className="gc-check">{on && <Icon name="check" size={12} stroke={3}/>}</span>
                    <span className="gc-ic"><Icon name={g.icon} size={19}/></span>
                    <span className="gc-name">{g.name}</span>
                  </button>
                );})}
              </div>
            </>
          )}
          {ai==='gen_audio' && (
            <div className="cfg-grid" style={{marginTop:18}}>
              <div className="cfg-field"><div className="cf-label">Giọng đọc (Vbee)</div><select className="ctrl"><option>Nữ miền Bắc — Hà My</option><option>Nam miền Bắc — Mạnh Dũng</option><option>Nữ miền Nam — Thảo Vy</option></select></div>
              <div className="cfg-field"><div className="cf-label">Tốc độ</div><select className="ctrl"><option>Chậm</option><option>Vừa</option><option>Nhanh</option></select></div>
            </div>
          )}
          {ai==='gen_text' && (
            <div className="cfg-grid" style={{marginTop:18}}>
              <div className="cfg-field"><div className="cf-label">Độ dài</div><select className="ctrl"><option>Ngắn (~120 từ)</option><option>Vừa (~220 từ)</option><option>Dài (~350 từ)</option></select></div>
              <div className="cfg-field"><div className="cf-label">Chèn hình minh hoạ</div><select className="ctrl"><option>Có</option><option>Không</option></select></div>
            </div>
          )}
        </div>
        <div className="draft-foot">
          <div className="draft-history"><Icon name="history" size={15}/>Lịch sử nháp · 6 bản gần đây</div>
          <div style={{display:'flex',gap:10}}>
            <button className="btn"><Icon name="save" size={15}/>Lưu nháp</button>
            <button className="btn btn-ai btn-lg" onClick={()=>setDraft(true)}><Icon name="sparkles" size={16} fill/>Tạo bằng AI</button>
          </div>
        </div>
      </div>

      {/* Draft review (LessonDraft approve flow) */}
      {draft && <DraftReview meta={aiMeta} games={[...games]} onClose={()=>setDraft(false)}/>}

      <div className="sec-divider"><span className="sd-name">Hoặc tạo thủ công</span><span className="sd-line"></span></div>
      <div className="v6-authgrid">
        {window.V6_CREATE_ALL.map(c=>(
          <button key={c.id} className="auth-card" style={{['--ac']:c.color,['--acs']:c.color+'2e'}}>
            <span className="ac-ic"><Icon name={c.icon} size={23}/></span>
            <span>
              <span className="ac-name">{c.name}</span>
              <span className="ac-sub">{c.sub}</span>
              <span className="ac-go">Mở trình soạn <Icon name="chevRight" size={13}/></span>
            </span>
          </button>
        ))}
      </div>
    </>
  );
}

function DraftReview({meta, games, onClose}){
  const [approved, setApproved] = s6(false);
  const gnames = games.map(g=>(window.V6_GAMES.find(x=>x.id===g)||{}).name).filter(Boolean);
  return (
    <div className="draft-wrap" style={{marginTop:16,animation:'v5fade .26s ease'}}>
      <div className="draft-head">
        <span className="dr-ic"><Icon name="clipboard" size={20}/></span>
        <div style={{flex:1}}>
          <div className="dr-t">Bản nháp AI · chờ duyệt</div>
          <div className="dr-s">{meta.name} — xem trước trước khi đưa vào thư viện</div>
        </div>
        {approved
          ? <span className="badge badge-done"><Icon name="check" size={12} stroke={3}/>Đã duyệt</span>
          : <span className="badge badge-draft">Nháp</span>}
        <button className="btn-icon" onClick={onClose}><Icon name="x" size={18}/></button>
      </div>
      <div className="draft-body">
        <div className="draft-preview">
          <h4>Tôi là học sinh lớp 2</h4>
          <p>Hôm nay là ngày khai trường. Em dậy thật sớm, mặc bộ quần áo mới và đeo chiếc cặp xinh xắn. Trên đường tới trường, em gặp lại bạn bè sau một mùa hè dài. Ai cũng háo hức bước vào năm học mới…</p>
          <div className="draft-q">
            <div className="dq-q">1. Vì sao bạn nhỏ dậy sớm?</div>
            <div className="dq-opts">
              <div className="dq-opt correct"><span className="dq-mark"><Icon name="check" size={11} stroke={3}/></span>Vì hôm nay là ngày khai trường</div>
              <div className="dq-opt"><span className="dq-mark"></span>Vì trời đã sáng</div>
              <div className="dq-opt"><span className="dq-mark"></span>Vì mẹ gọi dậy</div>
            </div>
          </div>
          <div className="draft-q">
            <div className="dq-q">2. Bạn nhỏ cảm thấy thế nào khi gặp lại bạn bè?</div>
            <div className="dq-opts">
              <div className="dq-opt correct"><span className="dq-mark"><Icon name="check" size={11} stroke={3}/></span>Háo hức, vui mừng</div>
              <div className="dq-opt"><span className="dq-mark"></span>Buồn bã</div>
            </div>
          </div>
        </div>
        <div className="draft-side">
          <div className="ds-block">
            <div className="ds-label">Thông tin bản nháp</div>
            <div className="ds-kv"><span>Loại</span><b>{meta.name}</b></div>
            <div className="ds-kv"><span>Số câu hỏi</span><b>8 câu</b></div>
            <div className="ds-kv"><span>Dạng game</span><b>{gnames.length||'—'}</b></div>
            <div className="ds-kv"><span>Tạo bởi</span><b>AI · Văn Hoá Gốc</b></div>
          </div>
          {gnames.length>0 && (
            <div className="ds-block">
              <div className="ds-label">Game đã sinh</div>
              <div className="v6-chips">{gnames.map((n,i)=><span className="v6-chip" key={i}><span className="ch-dot" style={{background:window.V6_GAMES.find(g=>g.name===n).color}}></span>{n}</span>)}</div>
            </div>
          )}
        </div>
      </div>
      <div className="draft-foot">
        <div className="draft-history"><Icon name="info" size={15}/>{approved?'Đã thêm vào thư viện · sẵn sàng giao bài':'Duyệt để đưa vào thư viện, hoặc tạo lại'}</div>
        <div style={{display:'flex',gap:10}}>
          {!approved && <button className="btn"><Icon name="refresh" size={15}/>Tạo lại</button>}
          {!approved
            ? <button className="btn btn-primary" onClick={()=>setApproved(true)}><Icon name="check" size={15} stroke={3}/>Duyệt bản nháp</button>
            : <button className="btn btn-primary"><Icon name="send" size={15}/>Giao bài ngay</button>}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { PageHead, DashboardScreen, CreateHub, DraftReview });
