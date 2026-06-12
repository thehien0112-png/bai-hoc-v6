// ============================================================
//  V6 — Văn Hoá Gốc · data & registries
//  Modeled on vanhoagoc_v2 (Laravel): roles, modules, content
// ============================================================

// ---- Roles (UserTypeConstant + admin hierarchy) ----
const V6_ROLES = [
  { id:'admin',   short:'Quản trị hệ thống', name:'Quản trị hệ thống', sub:'Toàn quyền nội dung, trường học & hệ thống', icon:'shield',    color:'#1d4ed8' },
  { id:'editor',  short:'Biên tập viên',     name:'Biên tập viên',     sub:'Soạn & xuất bản học liệu, câu hỏi, bài tập', icon:'edit',      color:'#7c3aed' },
  { id:'sadmin',  short:'Quản trị trường',   name:'Quản trị trường',   sub:'Giáo viên, lớp, học sinh & mã kích hoạt',    icon:'building',  color:'#0d9488' },
  { id:'teacher', short:'Giáo viên',         name:'Giáo viên',         sub:'Giao bài, theo dõi kết quả lớp phụ trách',   icon:'graduate',  color:'#ea580c' },
];
const v6role = id => V6_ROLES.find(r=>r.id===id);

// ---- Navigation (role-aware), grouped like the real route map ----
const V6_NAV = [
  { group:'Tổng quan', items:[
    { id:'dashboard', name:'Bảng điều khiển', icon:'grid',     roles:['admin','editor','sadmin','teacher'] },
  ]},
  { group:'Nội dung', items:[
    { id:'create',    name:'Tạo nội dung',    icon:'wand',     roles:['admin','editor'], badge:'AI' },
    { id:'apps',      name:'Ứng dụng',        icon:'layers',   roles:['admin','editor'] },
    { id:'books',     name:'Sách',            icon:'book',     roles:['admin','editor'] },
    { id:'weeks',     name:'Tuần học',        icon:'calendar', roles:['admin','editor'] },
    { id:'lessons',   name:'Bài học',         icon:'bookOpen', roles:['admin','editor'] },
    { id:'questions', name:'Ngân hàng câu hỏi', icon:'list',   roles:['admin','editor'] },
    { id:'exercises', name:'Bài tập & Game',  icon:'puzzle',   roles:['admin','editor'] },
    { id:'comments',  name:'Bình luận',       icon:'message',  roles:['admin','editor'] },
  ]},
  { group:'Trường học', items:[
    { id:'schools',   name:'Trường',          icon:'building', roles:['admin','sadmin'] },
    { id:'teachers',  name:'Giáo viên',       icon:'users',    roles:['admin','sadmin'] },
    { id:'classes',   name:'Lớp học',         icon:'graduate', roles:['admin','sadmin','teacher'] },
    { id:'students',  name:'Học sinh',        icon:'idcard',   roles:['admin','sadmin','teacher'] },
    { id:'codes',     name:'Mã kích hoạt',    icon:'shield',   roles:['admin','sadmin'] },
  ]},
  { group:'Giảng dạy', items:[
    { id:'assign',    name:'Giao bài',        icon:'send',     roles:['admin','sadmin','teacher'] },
    { id:'results',   name:'Kết quả & Điểm',  icon:'chart',    roles:['admin','sadmin','teacher'] },
    { id:'events',    name:'Sự kiện',         icon:'trophy',   roles:['admin','sadmin','teacher'] },
    { id:'competency',name:'Khung năng lực',  icon:'award',    roles:['admin','editor'] },
  ]},
  { group:'Hệ thống', items:[
    { id:'accounts',  name:'Tài khoản & phân quyền', icon:'idcard', roles:['admin'] },
    { id:'settings',  name:'Cài đặt',         icon:'settings', roles:['admin'] },
  ]},
];
// default landing per role
const V6_HOME = { admin:'dashboard', editor:'create', sadmin:'classes', teacher:'assign' };

// ---- Content authoring registry (Ứng dụng→Sách→Tuần→Bài học) ----
const V6_MEDIA = [
  { id:'reading', name:'Bài đọc',  sub:'Văn bản đọc hiểu',   icon:'reader',     color:'#2563eb', bg:'#f4f8ff', tag:'Học liệu' },
  { id:'voice',   name:'Sách nói', sub:'Chuyển văn bản → audio (Vbee)', icon:'headphones', color:'#7c3aed', bg:'#f9f5ff', tag:'Học liệu' },
  { id:'video',   name:'Video',    sub:'Video bài giảng',    icon:'video',      color:'#ea580c', bg:'#fff7f1', tag:'Học liệu' },
];
const V6_INTERACT = [
  { id:'question', name:'Câu hỏi',  sub:'Ngân hàng câu hỏi',  icon:'list',   color:'#16a34a', bg:'#f3fbf6', tag:'Đánh giá' },
  { id:'exercise', name:'Bài tập',  sub:'Game tương tác',     icon:'puzzle', color:'#0d9488', bg:'#f0fbf9', tag:'Tương tác' },
];
const V6_CREATE_ALL = [...V6_MEDIA, ...V6_INTERACT];
const v6content = id => V6_CREATE_ALL.find(x=>x.id===id);

// ---- 7 game templates (QuestionTemplateConstant::type) ----
const V6_GAMES = [
  { id:'game_chon',          name:'Chọn đáp án đúng', icon:'check',     color:'#2563eb' },
  { id:'game_chon_sap_xep',  name:'Chọn & sắp xếp',   icon:'list',      color:'#7c3aed' },
  { id:'game_ghep_anh',      name:'Ghép ảnh',         icon:'image',     color:'#16a34a' },
  { id:'game_keo',           name:'Kéo thả',          icon:'move',      color:'#ea580c' },
  { id:'game_noi',           name:'Nối',              icon:'link2',     color:'#0d9488' },
  { id:'game_sap_xep',       name:'Sắp xếp',          icon:'layers',    color:'#d97706' },
  { id:'game_dien_viet',     name:'Điền / viết',      icon:'textCursor',color:'#db2777' },
];

// ---- AI generation tools (LessonGenerator / QuizGenerator) ----
const V6_AI = [
  { id:'gen_text',  name:'Soạn bài đọc',  sub:'AI sinh văn bản đọc hiểu theo chủ đề tiết học', icon:'reader',   color:'#2563eb' },
  { id:'gen_audio', name:'Tạo sách nói',  sub:'Vbee chuyển bài đọc thành audio thuyết minh',   icon:'headphones',color:'#7c3aed' },
  { id:'gen_quiz',  name:'Sinh bộ câu hỏi', sub:'AI tạo câu hỏi & game từ nội dung bài học',   icon:'puzzle',   color:'#16a34a' },
];

// ---- Sample CMS data: App → Book → Week → Lesson ----
const V6_TREE = {
  app:'Văn Hoá Gốc · Tiểu học',
  books:[
    { name:'Tiếng Việt 2 · Tập 1', weeks:18, lessons:72, color:'#2563eb' },
    { name:'Tiếng Việt 2 · Tập 2', weeks:17, lessons:68, color:'#7c3aed' },
    { name:'Đạo đức 2', weeks:35, lessons:35, color:'#16a34a' },
  ],
};

// lessons drawn from PPCT
const V6_LESSONS = (()=>{
  const out=[]; let id=1;
  (window.PPCT||[]).slice(0,6).forEach(w=>{
    w.entries.forEach(e=>{
      let type='reading';
      if(/Nói|Nghe/.test(e.name)) type='voice';
      else if(/Viết/.test(e.name)) type='exercise';
      else if(/Đọc/.test(e.name)) type='reading';
      out.push({ id:id++, tuan:w.tuan, theme:w.theme, name:e.name.replace(/^[^:]+:\s*/,''), raw:e.name, type, tiet:e.tiet });
    });
  });
  return out;
})();

Object.assign(window, {
  V6_ROLES, v6role, V6_NAV, V6_HOME,
  V6_MEDIA, V6_INTERACT, V6_CREATE_ALL, v6content,
  V6_GAMES, V6_AI, V6_TREE, V6_LESSONS,
});
