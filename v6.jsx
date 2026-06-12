// ============================================================
//  V6 — Văn Hoá Gốc · workspace shell + login + root
// ============================================================
const { useState: v6s } = React;

// ---------- Login ----------
function V6Login({onLogin}){
  const [role, setRole] = v6s(null);
  if(role){
    return (
      <div className="v5-login">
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
      </div>
    );
  }
  return (
    <div className="v5-login">
      <div className="card">
        <div className="welcome"><h1>Văn Hoá Gốc</h1><p>Chọn vai trò để đăng nhập vào hệ thống</p></div>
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
    </div>
  );
}

// ---------- Screen router ----------
function V6Screen({id, role, go}){
  switch(id){
    case 'dashboard': return <DashboardScreen role={role} go={go}/>;
    case 'create':    return <CreateHub role={role}/>;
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
  const home = window.V6_HOME[role.id] || 'dashboard';
  const [active, setActive] = v6s(home);
  const [roleMenu, setRoleMenu] = v6s(false);

  // groups visible for this role
  const groups = window.V6_NAV
    .map(g=>({ group:g.group, items:g.items.filter(it=>it.roles.includes(role.id)) }))
    .filter(g=>g.items.length);
  const allowed = new Set(groups.flatMap(g=>g.items.map(i=>i.id)));
  const cur = allowed.has(active) ? active : (groups[0] && groups[0].items[0].id);
  const go = id => { setActive(id); document.querySelector('.v6-main') && (document.querySelector('.v6-main').scrollTop=0); window.scrollTo(0,0); };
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
                <button key={it.id} className={'v6-nav-item'+(cur===it.id?' on':'')} onClick={()=>go(it.id)}>
                  <span className="nv-ic"><Icon name={it.icon} size={17}/></span>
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
  const [user, setUser] = v6s(null);
  if(!user){
    return (
      <div className="v5-app">
        <div className="v5-top v6-top">
          <div className="v5-logo"><span className="badge"><Icon name="bookOpen" size={20}/></span><span className="name">Văn Hoá <span className="accent">Gốc</span></span></div>
        </div>
        <V6Login onLogin={setUser}/>
        <div style={{textAlign:'center',color:'#9aa3af',fontSize:12.5,padding:18}}>© 2026 Văn Hoá Gốc · Hệ thống quản trị học liệu</div>
      </div>
    );
  }
  return <V6Workspace role={user} onLogout={()=>setUser(null)} onRole={setUser}/>;
}

ReactDOM.createRoot(document.getElementById('root')).render(<V6Root/>);
