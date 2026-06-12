// ============================================================
//  V6 — Văn Hoá Gốc · workspace shell + login + root
// ============================================================
const { useState: v10s } = React;

// ---------- Login ----------
function V6Login({onLogin}){
  const [role, setRole] = v10s(null);
  const card = role ? (
    <div className="card">
      <div className="form-head">
        <button className="back-btn" onClick={()=>setRole(null)}><Icon name="back" size={18}/></button>
        <div className="form-role">
          <span className="fr-ic" style={{background:role.color}}><Icon name={role.icon} size={20}/></span>
          <div><div className="fr-name">{role.name}</div><div className="fr-sub">Đăng nhập với tư cách này</div></div>
        </div>
      </div>
      <form onSubmit={e=>{e.preventDefault();onLogin(role);}}>
        <div className="lg-field"><label>Email / Tên đăng nhập</label>
          <div className="inp"><Icon name="mail" size={18} className="lead"/><input defaultValue="lan@vanhoagoc.edu.vn" autoFocus/></div></div>
        <div className="lg-field"><label>Mật khẩu</label>
          <div className="inp"><Icon name="lock" size={18} className="lead"/><input type="password" defaultValue="123456"/></div></div>
        <div className="row-between">
          <label className="remember"><span className="cbox on"><Icon name="check" size={12} stroke={3}/></span>Lưu đăng nhập</label>
          <a href="#" className="forgot" onClick={e=>e.preventDefault()}>Quên mật khẩu?</a>
        </div>
        <button type="submit" className="submit" style={{['--rc']:role.color}}><Icon name="login" size={18}/>Đăng nhập</button>
      </form>
      <div className="alt-role">Không phải bạn? <button onClick={()=>setRole(null)}>Chọn vai trò khác</button></div>
    </div>
  ) : (
    <div className="card">
      <div className="welcome"><h1>Chào mừng trở lại</h1><p>Chọn vai trò để đăng nhập vào hệ thống</p></div>
      <div className="roles">
        {window.V6_ROLES.map(r=>(
          <button className="role" key={r.id} style={{['--rc']:r.color}} onClick={()=>setRole(r)}>
            <span className="r-ic" style={{background:r.color}}><Icon name={r.icon} size={22}/></span>
            <span className="r-main"><span className="r-name">{r.name}</span><span className="r-sub">{r.sub}</span></span>
            <span className="r-arrow"><Icon name="chevRight" size={20}/></span>
          </button>
        ))}
      </div>
    </div>
  );

  const features = [
    {icon:'wand',   t:'Tạo nội dung bằng AI',    s:'Bài đọc, sách nói, video, câu hỏi & game tương tác'},
    {icon:'layers', t:'Quản lý theo cấp',        s:'Ứng dụng → Sách → Tuần → Bài học, mạch lạc'},
    {icon:'send',   t:'Giao bài & chấm điểm',    s:'Theo dõi kết quả, điểm số và bảng xếp hạng'},
    {icon:'shield', t:'Phân quyền theo vai trò', s:'Quản trị · Biên tập · Trường · Giáo viên'},
  ];

  return (
    <div className="v10-auth">
      <div className="v10-intro">
        <div className="vi-top">
          <span className="vi-badge"><Icon name="bookOpen" size={26}/></span>
          <h1 className="vi-title">Văn Hoá <span>Gốc</span></h1>
        </div>
        <p className="vi-tag">Hệ thống quản trị &amp; tạo học liệu thông minh cho nhà trường — số hoá toàn bộ quy trình từ soạn bài, giao bài đến theo dõi kết quả học tập.</p>
        <div className="vi-features">
          {features.map((f,i)=>(
            <div className="vi-feat" key={i}>
              <span className="vf-ic"><Icon name={f.icon} size={20}/></span>
              <span><span className="vf-t">{f.t}</span><span className="vf-s">{f.s}</span></span>
            </div>
          ))}
        </div>
        <div className="vi-stats">
          <div className="vi-stat"><div className="vs-num">12</div><div className="vs-lbl">Trường học</div></div>
          <div className="vi-stat"><div className="vs-num">3.240</div><div className="vs-lbl">Học sinh</div></div>
          <div className="vi-stat"><div className="vs-num">212</div><div className="vs-lbl">Bài học</div></div>
        </div>
      </div>
      <div className="v10-authpanel v5-login">{card}</div>
    </div>
  );
}

// ---------- Drill-down: Ứng dụng → Sách → Tuần → Bài học → nội dung ----------
function LessonDetail({l}){
  const m = window.v6content(l.type) || window.V6_MEDIA[0];
  const parts = [
    {icon:'reader',     color:'#2563eb', name:'Bài đọc',         status:'Đã có'},
    {icon:'headphones', color:'#7c3aed', name:'Sách nói',        status:'Đã có'},
    {icon:'list',       color:'#16a34a', name:'Câu hỏi (8)',     status:'Đã có'},
    {icon:'puzzle',     color:'#0d9488', name:'Bài tập & Game',  status:'Chưa có'},
  ];
  return (
    <>
      <div className="v6-page-head">
        <div>
          <h1 className="v6-h1"><span className="h-ic" style={{background:m.color}}><Icon name={m.icon} size={22}/></span>{l.name}</h1>
          <p className="v6-h1-sub">{m.name} · Tiết {Array.isArray(l.tiet)?l.tiet.join(', '):l.tiet}</p>
        </div>
        <div className="v6-head-actions">
          <button className="btn"><Icon name="eye" size={15}/>Xem trước</button>
          <button className="btn btn-primary"><Icon name="edit" size={15}/>Chỉnh sửa</button>
        </div>
      </div>
      <div className="v6-panel"><div className="v6-list">
        {parts.map((p,i)=>(
          <div className="v6-row" key={i}>
            <span className="rw-ic" style={{background:p.color}}><Icon name={p.icon} size={18}/></span>
            <div className="rw-main"><div className="rw-name">{p.name}</div><div className="rw-meta">Nội dung trong bài học</div></div>
            <div className="rw-act">
              <span className={'badge '+(p.status==='Đã có'?'badge-saved':'badge-draft')}>{p.status}</span>
              <button className="btn">{p.status==='Đã có'?'Mở':'Tạo'}</button>
            </div>
          </div>
        ))}
      </div></div>
    </>
  );
}

function AppBrowser({role}){
  const [path, setPath] = v10s([]);
  const apps = window.V10_APPS;
  const last = path.length ? path[path.length-1] : null;
  const push = (type,node)=> setPath(p=>[...p,{type,node}]);
  const goLevel = i => setPath(p=>p.slice(0,i));

  let levelType, items, title, sub, addLabel, headIcon, headColor;
  if(!last){
    levelType='app'; title='Ứng dụng'; sub='Chọn một ứng dụng để xem các sách bên trong.'; addLabel='Thêm ứng dụng';
    headIcon='layers'; headColor='#2563eb';
    items = apps.map(a=>({node:a,type:'app',icon:'layers',color:a.color,name:a.name,meta:a.books.length+' sách',badge:a.published?'Hiển thị':'Ẩn'}));
  } else if(last.type==='app'){
    const a=last.node; levelType='book'; title=a.name; sub='Các sách thuộc ứng dụng này.'; addLabel='Thêm sách';
    headIcon='layers'; headColor=a.color;
    items = a.books.map(b=>({node:b,type:'book',icon:'book',color:b.color,name:b.name,
      meta:b.weeks.length+' tuần · '+b.weeks.reduce((s,w)=>s+w.lessons.length,0)+' bài'}));
  } else if(last.type==='book'){
    const b=last.node; levelType='week'; title=b.name; sub='Các tuần học của quyển sách này.'; addLabel='Thêm tuần';
    headIcon='book'; headColor=b.color;
    items = b.weeks.map(w=>({node:w,type:'week',icon:'calendar',color:'#0d9488',name:'Tuần '+w.tuan,
      meta:w.theme+' · '+w.lessons.length+' bài'}));
  } else if(last.type==='week'){
    const w=last.node; levelType='lesson'; title='Tuần '+w.tuan; sub=w.theme; addLabel='Thêm bài học';
    headIcon='calendar'; headColor='#0d9488';
    items = w.lessons.map(l=>{const m=window.v6content(l.type)||window.V6_MEDIA[0];
      return {node:l,type:'lesson',icon:m.icon,color:m.color,name:l.name,
        meta:m.name+' · Tiết '+(Array.isArray(l.tiet)?l.tiet.join(', '):l.tiet)};});
  } else { levelType='detail'; }

  const crumb = (
    <div className="v10-crumb">
      <button className={path.length===0?'on':''} onClick={()=>goLevel(0)}><Icon name="layers" size={14}/>Ứng dụng</button>
      {path.map((p,i)=>(
        <React.Fragment key={i}>
          <Icon name="chevRight" size={13} className="cr-sep"/>
          <button className={i===path.length-1?'on':''} onClick={()=>goLevel(i+1)}>
            {p.type==='week' ? 'Tuần '+p.node.tuan : p.node.name}
          </button>
        </React.Fragment>
      ))}
    </div>
  );

  if(levelType==='detail') return <>{crumb}<LessonDetail l={last.node}/></>;

  return (
    <>
      {crumb}
      <div className="v6-page-head">
        <div>
          <h1 className="v6-h1"><span className="h-ic" style={{background:headColor}}><Icon name={headIcon} size={22}/></span>{title}</h1>
          <p className="v6-h1-sub">{sub}</p>
        </div>
        <div className="v6-head-actions">
          <button className="btn"><Icon name="search" size={15}/>Tìm kiếm</button>
          <button className="btn btn-primary"><Icon name="plus" size={15}/>{addLabel}</button>
        </div>
      </div>
      <div className="v6-panel"><div className="v6-list">
        {items.map((it,idx)=>(
          <div className="v6-row v10-drill" key={idx} onClick={()=>push(it.type,it.node)}>
            <span className="rw-ic" style={{background:it.color}}><Icon name={it.icon} size={18}/></span>
            <div className="rw-main"><div className="rw-name">{it.name}</div><div className="rw-meta">{it.meta}</div></div>
            <div className="rw-act">
              {it.badge && <span className={'badge '+(it.badge==='Hiển thị'?'badge-saved':'badge-draft')}>{it.badge}</span>}
              <Icon name="chevRight" size={18} style={{color:'var(--muted-2)'}}/>
            </div>
          </div>
        ))}
      </div></div>
    </>
  );
}

// ---------- Drill-down: Trường → Lớp → Học sinh → chi tiết ----------
function StudentDetail({st}){
  const recent = [
    {name:'Luyện đọc Tuần 1', icon:'puzzle', color:'#16a34a', score:(7+(st.sum%3)).toFixed(1)},
    {name:'Bài đọc — Tôi là học sinh lớp 2', icon:'reader', color:'#2563eb', score:(8+(st.sum%2)).toFixed(1)},
    {name:'Kiểm tra giữa kì 1', icon:'fileSpread', color:'#dc2626', score:(6.5+(st.pr%3)).toFixed(1)},
  ];
  return (
    <>
      <div className="v6-page-head">
        <div>
          <h1 className="v6-h1"><span className="h-ic" style={{background:'#ea580c'}}><Icon name="idcard" size={22}/></span>{st.name}</h1>
          <p className="v6-h1-sub">Mã học sinh: {st.code} · Hoàn thành {st.done}% bài giao</p>
        </div>
        <div className="v6-head-actions">
          <button className="btn"><Icon name="download" size={15}/>Xuất kết quả</button>
          <button className="btn btn-primary"><Icon name="send" size={15}/>Giao bài riêng</button>
        </div>
      </div>
      <div className="v6-stats" style={{gridTemplateColumns:'repeat(3,1fr)'}}>
        <div className="v6-stat"><span className="st-ic" style={{background:'#2563eb'}}><Icon name="puzzle" size={20}/></span><div className="st-num">{st.pr}</div><div className="st-label">Điểm luyện tập</div></div>
        <div className="v6-stat"><span className="st-ic" style={{background:'#7c3aed'}}><Icon name="list" size={20}/></span><div className="st-num">{st.th}</div><div className="st-label">Điểm lý thuyết</div></div>
        <div className="v6-stat"><span className="st-ic" style={{background:'#16a34a'}}><Icon name="target" size={20}/></span><div className="st-num">{st.sum}</div><div className="st-label">Tổng điểm</div></div>
      </div>
      <h3 className="sec-block-title" style={{fontSize:16,fontWeight:800,margin:'4px 0 14px'}}>Kết quả gần đây</h3>
      <div className="v6-panel"><div className="v6-list">
        {recent.map((r,i)=>(
          <div className="v6-row" key={i}>
            <span className="rw-ic" style={{background:r.color}}><Icon name={r.icon} size={18}/></span>
            <div className="rw-main"><div className="rw-name">{r.name}</div><div className="rw-meta">Đã nộp</div></div>
            <span className="point-pill sum">{r.score}</span>
          </div>
        ))}
      </div></div>
    </>
  );
}

function SchoolBrowser({role, root}){
  const [path, setPath] = v10s([]);
  const last = path.length ? path[path.length-1] : null;
  const push = (type,node)=> setPath(p=>[...p,{type,node}]);
  const goLevel = i => setPath(p=>p.slice(0,i));
  const rootLabel = root==='schools' ? 'Trường' : 'Lớp học';
  const rootIcon  = root==='schools' ? 'building' : 'graduate';

  let items, title, sub, addLabel, headIcon, headColor;
  const stBadge = s => s.sum>=80?'Tốt':s.sum>=65?'Khá':'Cần cố gắng';
  const classItems = list => list.map(c=>({node:c,type:'class',icon:'graduate',color:'#7c3aed',name:c.name,meta:c.teacher+' · '+c.students.length+' học sinh'}));

  if(!last){
    if(root==='schools'){
      title='Trường'; sub='Chọn một trường để xem các lớp bên trong.'; addLabel='Thêm trường'; headIcon='building'; headColor='#0d9488';
      items = window.V10_SCHOOLS.map(s=>({node:s,type:'school',icon:'building',color:s.color,name:s.name,
        meta:s.classes.length+' lớp · '+s.classes.reduce((a,c)=>a+c.students.length,0)+' học sinh'}));
    } else {
      title='Lớp học'; sub='Các lớp bạn phụ trách.'; addLabel='Thêm lớp'; headIcon='graduate'; headColor='#7c3aed';
      items = classItems(window.V10_CLASSES);
    }
  } else if(last.type==='school'){
    const s=last.node; title=s.name; sub='Các lớp thuộc trường này.'; addLabel='Thêm lớp'; headIcon='building'; headColor=s.color;
    items = classItems(s.classes);
  } else if(last.type==='class'){
    const c=last.node; title=c.name; sub=c.teacher+' · '+c.students.length+' học sinh'; addLabel='Thêm học sinh'; headIcon='graduate'; headColor='#7c3aed';
    items = c.students.map(st=>({node:st,type:'student',icon:'idcard',color:'#ea580c',name:st.name,meta:'Mã: '+st.code+' · '+st.done+'% hoàn thành',badge:stBadge(st)}));
  } else { /* student detail */ }

  const crumb = (
    <div className="v10-crumb">
      <button className={path.length===0?'on':''} onClick={()=>goLevel(0)}><Icon name={rootIcon} size={14}/>{rootLabel}</button>
      {path.map((p,i)=>(
        <React.Fragment key={i}>
          <Icon name="chevRight" size={13} className="cr-sep"/>
          <button className={i===path.length-1?'on':''} onClick={()=>goLevel(i+1)}>{p.node.name}</button>
        </React.Fragment>
      ))}
    </div>
  );

  if(last && last.type==='student') return <>{crumb}<StudentDetail st={last.node}/></>;

  const badgeCls = b => b==='Tốt'?'badge-saved':b==='Khá'?'badge-draft':'badge-wait';
  return (
    <>
      {crumb}
      <div className="v6-page-head">
        <div>
          <h1 className="v6-h1"><span className="h-ic" style={{background:headColor}}><Icon name={headIcon} size={22}/></span>{title}</h1>
          <p className="v6-h1-sub">{sub}</p>
        </div>
        <div className="v6-head-actions">
          <button className="btn"><Icon name="search" size={15}/>Tìm kiếm</button>
          <button className="btn btn-primary"><Icon name="plus" size={15}/>{addLabel}</button>
        </div>
      </div>
      <div className="v6-panel"><div className="v6-list">
        {items.map((it,idx)=>(
          <div className="v6-row v10-drill" key={idx} onClick={()=>push(it.type,it.node)}>
            <span className="rw-ic" style={{background:it.color}}><Icon name={it.icon} size={18}/></span>
            <div className="rw-main"><div className="rw-name">{it.name}</div><div className="rw-meta">{it.meta}</div></div>
            <div className="rw-act">
              {it.badge && <span className={'badge '+badgeCls(it.badge)}>{it.badge}</span>}
              <Icon name="chevRight" size={18} style={{color:'var(--muted-2)'}}/>
            </div>
          </div>
        ))}
      </div></div>
    </>
  );
}

// ---------- Screen router ----------
function V6Screen({id, role, go}){
  switch(id){
    case 'dashboard': return <DashboardScreen role={role} go={go}/>;
    case 'create':    return <CreateHub role={role}/>;
    case 'apps':      return <AppBrowser role={role}/>;
    case 'schools':   return <SchoolBrowser role={role} root="schools"/>;
    case 'classes':   return <SchoolBrowser role={role} root="classes"/>;
    case 'lessons':   return <LessonsScreen role={role}/>;
    case 'assign':    return <AssignScreen role={role}/>;
    case 'results':   return <ResultsScreen role={role}/>;
    case 'events':    return <EventsScreen role={role}/>;
    case 'accounts':  return <AccountsScreen role={role}/>;
    default:          return <GenericScreen id={id} role={role}/>;
  }
}

// ---------- Workspace ----------
function V6Workspace({role, onLogout, onRole}){
  const home = window.V10_HOME[role.id] || 'dashboard';
  const [active, setActive] = v10s(home);
  const [expanded, setExpanded] = v10s(new Set(['apps']));
  const [roleMenu, setRoleMenu] = v10s(false);

  // groups visible for this role
  const groups = window.V10_NAV
    .map(g=>({ group:g.group, items:g.items.filter(it=>it.roles.includes(role.id)) }))
    .filter(g=>g.items.length);
  const allowed = new Set(groups.flatMap(g=>g.items.flatMap(i=>[i.id, ...((i.children||[]).map(c=>c.id))])));
  const cur = allowed.has(active) ? active : (groups[0] && groups[0].items[0].id);
  const go = id => { setActive(id); document.querySelector('.v6-main') && (document.querySelector('.v6-main').scrollTop=0); window.scrollTo(0,0); };
  const toggleExp = id => setExpanded(s=>{const n=new Set(s); n.has(id)?n.delete(id):n.add(id); return n;});
  const switchRole = r => { setRoleMenu(false); onRole(r); };

  const initials = role.name.split(' ').slice(-1)[0].slice(0,1).toUpperCase();
  return (
    <div className="v5-app">
      <div className="v5-top v6-top">
        <div className="v5-logo">
          <span className="badge"><Icon name="bookOpen" size={20}/></span>
          <span className="name">Văn Hoá <span className="accent">Gốc</span></span>
        </div>
        <div className="spacer"></div>
        <div className="v5-school"><Icon name="building" size={16}/>Hệ thống quản trị</div>
        <div style={{position:'relative'}}>
          <div className="v5-user" onClick={()=>setRoleMenu(m=>!m)}>
            <span className="ava" style={{background:role.color}}>{initials}</span>
            {role.name}<Icon name="chevDown" size={14}/>
          </div>
          {roleMenu && (
            <div style={{position:'absolute',top:'46px',right:0,width:300,background:'#fff',borderRadius:13,boxShadow:'var(--shadow-lg)',border:'1px solid var(--line)',padding:8,zIndex:50}}>
              <div style={{fontSize:11.5,fontWeight:800,letterSpacing:'.05em',textTransform:'uppercase',color:'var(--muted-2)',padding:'8px 10px 6px'}}>Chuyển vai trò</div>
              {window.V6_ROLES.map(r=>(
                <button key={r.id} onClick={()=>switchRole(r)} style={{display:'flex',alignItems:'center',gap:11,width:'100%',border:'none',background:r.id===role.id?'var(--blue-50)':'transparent',borderRadius:10,padding:'10px 11px',textAlign:'left',fontFamily:'inherit',cursor:'pointer'}}>
                  <span style={{width:34,height:34,borderRadius:9,background:r.color,display:'grid',placeItems:'center',color:'#fff',flex:'none'}}><Icon name={r.icon} size={17}/></span>
                  <span style={{flex:1,minWidth:0}}><span style={{display:'block',fontWeight:700,fontSize:14,color:'var(--ink)'}}>{r.name}</span><span style={{display:'block',fontSize:11.5,color:'var(--muted)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{r.sub}</span></span>
                  {r.id===role.id && <Icon name="check" size={16} stroke={3} style={{color:'var(--blue-600)'}}/>}
                </button>
              ))}
            </div>
          )}
        </div>
        <button className="v5-logout" onClick={onLogout} title="Đăng xuất"><Icon name="logout" size={18}/></button>
      </div>

      <div className="v5-body">
        <aside className="v5-side v6-side">
          {groups.map((g,gi)=>(
            <div className="v6-navgroup" key={gi}>
              <div className="v6-grouplabel">{g.group}</div>
              {g.items.map(it=>(
                <button key={it.id} className={'v6-nav-item'+((cur===it.id||(it.id==='apps'&&['books','weeks','lessons'].includes(cur)))?' on':'')} onClick={()=>go(it.id)}>                  <span className="nv-ic"><Icon name={it.icon} size={17}/></span>
                  <span className="nv-name">{it.name}</span>
                  {it.badge && <span className="nv-badge">{it.badge}</span>}
                </button>
              ))}
            </div>
          ))}
        </aside>

        <main className="v5-content v6-main">
          <div className="wrap">
            <V6Screen id={cur} role={role} go={go}/>
          </div>
        </main>
      </div>
      {roleMenu && <div style={{position:'fixed',inset:0,zIndex:40}} onClick={()=>setRoleMenu(false)}/>}
    </div>
  );
}

// ---------- Root ----------
function V6Root(){
  const [user, setUser] = v10s(null);
  if(!user){
    return (
      <div className="v5-app">
        <V6Login onLogin={setUser}/>
      </div>
    );
  }
  return <V6Workspace role={user} onLogout={()=>setUser(null)} onRole={setUser}/>;
}

ReactDOM.createRoot(document.getElementById('root')).render(<V6Root/>);
