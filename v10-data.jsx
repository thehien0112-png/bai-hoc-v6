// ============================================================
//  V10 — Văn Hoá Gốc · nav (Ứng dụng as parent w/ children;
//  Giáo viên gets the full "Nội dung" group like Biên tập viên)
//  Loads after v6-data.jsx (reuses V6_ROLES, screens, registries)
// ============================================================

const V10_NAV = [
  { group:'Tổng quan', items:[
    { id:'dashboard', name:'Bảng điều khiển', icon:'grid', roles:['admin','editor','sadmin','teacher'] },
  ]},
  { group:'Nội dung', items:[
    { id:'create', name:'Tạo nội dung', icon:'wand', roles:['admin','editor','teacher'], badge:'AI' },
    { id:'apps',   name:'Ứng dụng',     icon:'layers', roles:['admin','editor','teacher'] },
  ]},
  { group:'Trường học', items:[
    { id:'schools', name:'Trường',       icon:'building',  roles:['admin','sadmin'] },
    { id:'classes', name:'Lớp học',      icon:'graduate',  roles:['teacher'] },
    { id:'codes',   name:'Mã kích hoạt', icon:'shield',    roles:['admin','sadmin'] },
  ]},
  { group:'Giảng dạy', items:[
    { id:'assign',     name:'Giao bài',       icon:'send',  roles:['admin','sadmin','teacher'] },
    { id:'results',    name:'Kết quả & Điểm', icon:'chart', roles:['admin','sadmin','teacher'] },
    { id:'events',     name:'Sự kiện',        icon:'trophy',roles:['admin','sadmin','teacher'] },
    { id:'competency', name:'Khung năng lực', icon:'award', roles:['admin','editor','teacher'] },
  ]},
  { group:'Hệ thống', items:[
    { id:'accounts', name:'Tài khoản & phân quyền', icon:'idcard', roles:['admin'] },
    { id:'settings', name:'Cài đặt', icon:'settings', roles:['admin'] },
  ]},
];
const V10_HOME = { admin:'dashboard', editor:'apps', sadmin:'schools', teacher:'create' };

// ---- Drill-down tree: Ứng dụng → Sách → Tuần → Bài học → (nội dung) ----
const _v10wk = (window.PPCT||[]).slice(0,6).map(w=>({
  tuan:w.tuan, theme:w.theme,
  lessons:w.entries.map((e,i)=>({
    id:'l'+w.tuan+'_'+i,
    name:e.name.replace(/^[^:]+:\s*/,''),
    raw:e.name,
    type:/Nói|Nghe/.test(e.name)?'voice':/Viết/.test(e.name)?'exercise':'reading',
    tiet:e.tiet,
  })),
}));
const V10_APPS = [
  { id:'app1', name:'Văn Hoá Gốc · Tiểu học', color:'#2563eb', published:true, books:[
    { id:'b1', name:'Tiếng Việt 2 · Tập 1', color:'#2563eb', weeks:_v10wk },
    { id:'b2', name:'Tiếng Việt 2 · Tập 2', color:'#7c3aed', weeks:_v10wk.slice(0,4) },
    { id:'b3', name:'Đạo đức 2', color:'#16a34a', weeks:_v10wk.slice(0,3) },
  ]},
  { id:'app2', name:'Văn Hoá Gốc · THCS', color:'#0d9488', published:true, books:[
    { id:'b4', name:'Ngữ văn 6 · Tập 1', color:'#0d9488', weeks:_v10wk.slice(0,5) },
    { id:'b5', name:'Ngữ văn 6 · Tập 2', color:'#ea580c', weeks:_v10wk.slice(0,4) },
  ]},
  { id:'app3', name:'Luyện đọc nâng cao', color:'#d97706', published:false, books:[
    { id:'b6', name:'Đọc hiểu lớp 2', color:'#d97706', weeks:_v10wk.slice(0,3) },
  ]},
];

Object.assign(window, { V10_NAV, V10_HOME, V10_APPS });

// ---- Drill-down tree: Trường → Lớp → Học sinh → (chi tiết) ----
const _mkStudents = arr => arr.map((n,i)=>{
  const pr = 30+((i*7)%16), th = 26+((i*5)%16);
  return { id:'st'+n.replace(/\s/g,''), name:n, code:'HS2026'+String(100+i).slice(-3),
    pr, th, sum:pr+th, done:70+((i*9)%30) };
});
const V10_SCHOOLS = [
  { id:'s1', name:'TH Lê Quý Đôn', color:'#0d9488', classes:[
    { id:'c1', name:'Lớp 2A', teacher:'Cô Lan', students:_mkStudents(['Nguyễn An','Trần Bình','Lê Chi','Phạm Dũng','Vũ Hà','Đỗ Khánh']) },
    { id:'c2', name:'Lớp 2B', teacher:'Cô Lan', students:_mkStudents(['Bùi Lan','Hoàng Minh','Ngô Phúc','Đặng Quân','Lý Sương']) },
  ]},
  { id:'s2', name:'TH Nguyễn Du', color:'#2563eb', classes:[
    { id:'c3', name:'Lớp 3A', teacher:'Thầy Minh', students:_mkStudents(['Cao Tuấn','Mai Vy','Tô Yến','Hồ Khoa']) },
    { id:'c4', name:'Lớp 3B', teacher:'Cô Hương', students:_mkStudents(['Phan Bảo','Trịnh Thảo','Lương Đạt']) },
  ]},
  { id:'s3', name:'TH Kim Đồng', color:'#7c3aed', classes:[
    { id:'c5', name:'Lớp 2C', teacher:'Thầy Phúc', students:_mkStudents(['Đinh Hân','Tạ Long','Chu Nhi','Võ Phong','Hà Uyên']) },
  ]},
];
// flat list for teacher (their classes)
const V10_CLASSES = [
  { id:'tc1', name:'Lớp 2A', teacher:'Cô Lan', students:_mkStudents(['Nguyễn An','Trần Bình','Lê Chi','Phạm Dũng','Vũ Hà','Đỗ Khánh']) },
  { id:'tc2', name:'Lớp 2B', teacher:'Cô Lan', students:_mkStudents(['Bùi Lan','Hoàng Minh','Ngô Phúc','Đặng Quân','Lý Sương']) },
  { id:'tc3', name:'Lớp 2C', teacher:'Cô Lan', students:_mkStudents(['Đinh Hân','Tạ Long','Chu Nhi','Võ Phong']) },
  { id:'tc4', name:'Lớp 2D', teacher:'Cô Lan', students:_mkStudents(['Lâm Khuê','Tống Vũ','Kiều My']) },
];

Object.assign(window, { V10_SCHOOLS, V10_CLASSES });
