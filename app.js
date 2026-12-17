(function(){
"use strict";
const $ = s => document.querySelector(s);
const app = $("#app");
let S = null;            // الحالة العامة
let RESP = null;         // الردود (للفريق فقط)
const VALUE_IND = new Set(["احترام الثقافات","الاحترام","الروح الرياضية","الالتزام بالتعليمات"]);
const AR = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]).replace(/\./g,"٫");
const esc = t => String(t==null?"":t).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const track = id => TRACKS.find(t=>t.id===id) || TRACKS[0];
const evById = id => S.events.find(e=>e.id===id);
const pct = (a,b) => b ? Math.round(a*1000/b)/10 : null;
const fmtP = v => v==null ? null : AR(v.toFixed ? (Math.round(v*10)/10) : v)+"٪";


const IC = {
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>', x:'<path d="M18 6 6 18M6 6l12 12"/>',
 moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>', contrast:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18Z" fill="currentColor"/>',
 zin:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/>', zout:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M8 11h6"/>',
 spark:'<path d="M9.9 4.2 11 7.6a2 2 0 0 0 1.3 1.3l3.4 1.1-3.4 1.1a2 2 0 0 0-1.3 1.3L9.9 15.8 8.8 12.4a2 2 0 0 0-1.3-1.3L4.1 10l3.4-1.1A2 2 0 0 0 8.8 7.6Z"/><path d="M18 3v4M16 5h4M18 15v4M16 17h4"/>',
 book:'<path d="M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3Z"/>',
 backpack:'<path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M8 21v-5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5M8 10h8"/>',
 teacher:'<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
 home:'<path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"/>',
 lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
 trophy:'<path d="M6 9H4a2 2 0 0 1 0-4h2M18 9h2a2 2 0 0 0 0-4h-2M4 22h16M10 15v3a2 2 0 0 1-2 2h8a2 2 0 0 1-2-2v-3M18 2H6v7a6 6 0 0 0 12 0Z"/>',
 chart:'<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>', camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3Z"/><circle cx="12" cy="13" r="3"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>', calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
 hand:'<path d="M18 11V6a2 2 0 0 0-4 0M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-5.9-2.4L3.4 16a2 2 0 0 1 3-2.6L8 15"/>',
 msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>', clip:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 12h6M9 16h4"/>',
 eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>', target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
 arrow:'<path d="M19 12H5M12 19l-7-7 7-7"/>', help:'<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
 users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>'
};
const icon = (n,cls="") => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]||""}</svg>`;
const banner = (t, sub) => `<div class="pbanner"><h1 class="ptitle">${t}</h1>${sub?`<p>${sub}</p>`:""}</div>`;
const secT = t => `<h2 class="sec">${t}</h2>`;
/* ---------- اختيار الفعالية الحالية ---------- */
function currentEventId(){
  const saved = KV.get("kh2_ev");
  if(saved && evById(saved)) return saved;
  const today = new Date().toISOString().slice(0,10);
  const upcoming = S.events.filter(e=>e.status!=="مسودة" && e.iso>=today).sort((a,b)=>a.iso<b.iso?-1:1)[0];
  return (upcoming || S.events.filter(e=>e.status!=="مسودة").slice(-1)[0] || S.events[0]).id;
}
function setEvent(id){ KV.set("kh2_ev", id); }

/* ---------- عناصر مشتركة ---------- */
function toast(msg, ok=true){
  const t = document.createElement("div"); t.className="toast "+(ok?"ok":"bad"); t.textContent=msg;
  document.body.appendChild(t); setTimeout(()=>t.classList.add("show"),10);
  setTimeout(()=>{t.classList.remove("show"); setTimeout(()=>t.remove(),400)},3200);
}
function back(href, label){ return `<a class="back" href="${href}"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg> ${label}</a>`; }
function statusChip(st){ const c={"منفّذة":"c-done","مجدولة":"c-sched","مسودة":"c-draft"}[st]||"c-draft"; return `<span class="chip ${c}">${st} ✦</span>`; }
function saveBadge(){
  return STORE.shared
    ? `<div class="savebar on">🟢 الحفظ المشترك مفعّل — تصل إجابتك إلى فريق المبادرة.</div>`
    : `<div class="savebar">🟡 وضع المعاينة: تُحفظ الإجابة على هذا الجهاز فقط إلى أن يُفعَّل الحفظ المشترك.</div>`;
}
function eventPicker(base){
  const list = S.events.filter(e=>e.status!=="مسودة");
  const cur = currentEventId();
  return `<div class="evpick" role="tablist">${list.map(e=>{const t=track(e.track);return `<button class="evbtn ${e.id===cur?"on":""}" data-act="pick-ev" data-id="${e.id}" data-base="${base}" style="--c:${t.c}"><span>${t.ic}</span><b>${esc(t.name)}</b><small>${esc(e.date)}</small></button>`}).join("")}</div>`;
}
function stepMap(steps, active){
  return `<nav class="ministeps">${steps.map((s,i)=>`<a class="ms ${i===active?"on":""} ${i<active?"past":""}" href="${s.href}"><span>${s.ic}</span>${s.t}</a>`).join("")}</nav>`;
}
function todoBox(title, steps, c){
  return `<div class="todo2"><h2>${title}</h2>${steps.map((s,i)=>`
    <a class="tdo" href="${s.href}"><span class="tn">${AR(i+1)}</span><span class="ti">${icon(s.ico||"spark")}</span><span class="tt"><b>${s.t}</b><small>${s.todo}</small></span><span class="tgo">${s.btn} ←</span></a>`).join("")}</div>`;
}
function linkBtn(url, label, cls="btn ghost"){
  return url ? `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${label} ↗</a>`
             : `<span class="btn disabled" title="يضيفه فريق المبادرة من لوحة التحكم">${label} · الرابط بانتظار الإضافة</span>`;
}
function facesInput(name){
  return `<div class="faces" role="radiogroup">${FACES.map(f=>`<label class="face"><input type="radio" name="${name}" value="${f.v}" required><span class="fe">${f.e}</span><small>${f.t}</small></label>`).join("")}</div>`;
}
function savedCode(){ try{ return KV.get("kh2_code")||""; }catch(e){ return ""; } }
function codePicker(){
  const c = savedCode();
  if(c) return `<div class="mycode"><span>${icon("users")} رمزكِ: <b>${esc(c)}</b></span><button type="button" class="btn ghost sm" data-act="code-change">ليس رمزي؟ تغيير</button><input type="hidden" name="savedcode" value="${esc(c)}"></div>`;
  const stages = Object.keys(CONFIG.classes);
  return `<fieldset class="codebox"><legend>رمزكِ في المبادرة <small>· مرة واحدة فقط</small></legend>
    <div class="row2 keep">
      <label>المرحلة<select name="stage" data-act="stage-change" required><option value="">اختاري</option>${stages.map(s=>`<option>${s}</option>`).join("")}</select></label>
      <label>الفصل<select name="cls" required><option value="">—</option></select></label>
      <label>رقمك في الكشف<select name="num" required><option value="">—</option>${Array.from({length:40},(_,i)=>`<option value="${String(i+1).padStart(2,"0")}">${AR(i+1)}</option>`).join("")}</select></label>
      <label>أول حرفين من اسمك<input name="letters" maxlength="2" minlength="2" pattern="[ء-ي]{2}" placeholder="فا" required></label>
    </div>
    <div class="codeprev">رمزك: <b data-codeprev>—</b> · يُحفظ على جهازك فلا تكتبينه مرة أخرى.</div>
  </fieldset>`;
}
function readCode(form){
  const f = new FormData(form);
  if(f.get("savedcode")) return f.get("savedcode");
  const cls=f.get("cls"), num=f.get("num"), l=(f.get("letters")||"").trim().replace(/[أإآ]/g,"ا");
  if(!cls||!num||l.length!==2) return null;
  return `${cls}-${AR(+num)}-${l}`;
}
function rememberCode(c){ try{ KV.set("kh2_code", c); }catch(e){} }

/* ================= الصفحة الرئيسية ================= */
function vHome(){
  const ch = S.events.find(e=>e.status==="مجدولة");
  const done = S.events.filter(e=>e.status==="منفّذة").length;
  return `
  <section class="hero">
    <div class="grid-bg"></div><div class="glow"></div>
    <div class="hero-in">
      <div class="seal big"><span>خميسنا</span><b>أحلى</b><small>١٤٤٨هـ</small></div>
      <div class="kicker">${icon("spark")} ${esc(CONFIG.school)}</div>
      <h1 class="logo">خميسنا أحلى</h1>
      <div class="tagline">نتعلّم · نشارك · نُبدع</div>
      <p class="lead">كل خميس فعالية تجمع التعلّم والمتعة والمشاركة. الطالبات يقترحن ويخطّطن وينظّمن ويقدّمن، والمعلمات يشرفن ويرصدن المهارات، والأسرة تدعم وتُثري.</p>
      ${ch?`<div class="count" data-iso="${ch.iso}">
        <div class="ctitle">${esc(ch.title)}</div><small class="cdate">${esc(ch.date)}</small>
        <div class="cdown"><div><b data-d>–</b><small>يوم</small></div><div><b data-h>–</b><small>ساعة</small></div><div><b data-m>–</b><small>دقيقة</small></div></div>
        <a class="btn hot" href="#/s">شاهدي فعالية هذا الأسبوع ${icon("arrow")}</a>
      </div>`:""}
    </div>
  </section>

  <section class="wrap">
    ${homeKpis(done)}
    ${homeQuotes()}
    ${secT("مرحبًا بكنّ في خميسنا أحلى")}
    <p class="intro">«خميسنا أحلى» مبادرة مدرسية ممتدة في ${esc(CONFIG.school)} خلال ${esc(CONFIG.term)}، تجعل يوم الخميس مساحة للتعلّم والمتعة، وتمنح طالبات المرحلتين المتوسطة والثانوية دورًا حقيقيًا في <b>اقتراح الفعاليات واختيارها والتخطيط لها وتنظيمها وتقديمها وتوثيقها</b>.</p>
    <div class="vm">
      <div class="vmc"><h3>الرؤية</h3><p>خميسٌ تنتظره كل طالبة؛ تتعلّم فيه وتقود وتُبدع، وتكتشف موهبتها في مدرسة جاذبة.</p></div>
      <div class="vmc c2"><h3>الرسالة</h3><p>فعاليات أسبوعية متنوعة تصنعها الطالبات بإشراف المعلمات وشراكة الأسرة، تنمّي المهارات والقيم والمواهب والقيادة، ونقيس أثرها لنطوّرها باستمرار.</p></div>
    </div>
    ${secT("أهدافنا")}
    <div class="goals">
      ${[["home","خميس جاذب","يوم ننتظره يقوّي الانتماء ويدعم الحضور"],["users","مشاركة أوسع","فرصة لكل طالبة لتشارك بدورها"],["trophy","قيادة ومسؤولية","تعاون وتواصل وتحمّل للمسؤولية"],["spark","مواهب تظهر","مساحة للإلقاء والرسم والتصميم وغيرها"],["heart","شراكة مع الأسرة","الأسرة تدعم بناتها وتُثري الفعاليات"]].map(g=>`<div class="goal">${icon(g[0],"gi")}<b>${g[1]}</b><small>${g[2]}</small></div>`).join("")}
    </div>
    ${secT("خميسات المبادرة")}
    <div class="tracks">
      ${TRACKS.map(t=>{const evs=S.events.filter(e=>e.track===t.id&&e.status!=="مسودة");
        return `<div class="track ${evs.length?"has":"idea"}">
          ${evs.length?`<span class="badge">${evs[0].status} ✦</span>`:`<span class="badge soft">مسار مقترح</span>`}
          <div class="tic">${t.ic}</div><b>${t.name}</b><small>${t.d}</small>
          ${evs.map(e=>`<div class="tev">${icon("calendar")} ${esc(e.date)}</div>`).join("")}
        </div>`}).join("")}
    </div>
    ${secT("ادخلي إلى موقع المبادرة حسب الفئة")}
    <div class="portals">
      <a class="portal p1" href="#/s">${icon("backpack","pic")}<b>الطالبات</b><small>تعرّفي على فعالية الخميس، وكيف تشاركين فيها، وأين تسجّلين رأيك بعدها.</small><span class="go">ادخلي ${icon("arrow")}</span></a>
      <a class="portal p2" href="#/t">${icon("teacher","pic")}<b>المعلمات</b><small>اطلعي على دليل التنفيذ، وسجّلي ملاحظاتك عن المشاركة والمهارات التي ظهرت.</small><span class="go">ادخلي ${icon("arrow")}</span></a>
      <a class="portal p3" href="#/p">${icon("home","pic")}<b>أولياء الأمور</b><small>تعرّفوا على الفعاليات، وكيف تدعمون مشاركة بناتكم، وشاركونا ما لاحظتموه بعدها.</small><span class="go">ادخلوا ${icon("arrow")}</span></a>
      <a class="portal p4" href="#/team">${icon("lock","pic")}<b>فريق المبادرة · لوحة التحكم</b><small>دخول برقم سري لإدارة الفعاليات ومراجعة نتائج التقويم والشواهد وتصديرها.</small><span class="go">دخول ${icon("arrow")}</span></a>
    </div>
    <a class="commband" href="#/evidence">${icon("users","gi")}<span><b>معرض الخميسات · شاركونا رأيكم</b><small>للمجتمع وزوار المدرسة: شاهدوا ما حدث في كل خميس، وشاركونا رأيكم.</small></span><span class="go">ادخلوا ${icon("arrow")}</span></a>
    <div class="quick">
      <a class="qcard" href="#/board">${icon("trophy","gi")}<b>النقاط والشارات</b><small>ترتيب الفصول وشاراتك.</small><span class="lnk">افتحي ${icon("arrow")}</span></a>
      <a class="qcard" href="#/impact">${icon("chart","gi")}<b>بصمة الأثر</b><small>نتائج المؤشرات المجمّعة.</small><span class="lnk">افتحي ${icon("arrow")}</span></a>
      <a class="qcard" href="#/evidence">${icon("camera","gi")}<b>معرض الخميسات</b><small>الشواهد والتقارير ورأي المجتمع.</small><span class="lnk">افتحي ${icon("arrow")}</span></a>
      <a class="qcard" href="#/about">${icon("info","gi")}<b>عن المبادرة</b><small>الأدوات والقياس والخصوصية.</small><span class="lnk">افتحي ${icon("arrow")}</span></a>
    </div>
  </section>`;
}

/* ===== مؤشرات الرئيسية و«ماذا قالوا» ===== */
function homeKpis(done){
  const P=(S.published&&S.published.overall)||{}; const recs=Object.values(S.records||{}); const sum=k=>recs.reduce((x,r)=>x+(+r[k]||0),0);
  const pc=x=>x&&x.v!=null?AR(Math.round(x.v))+"٪":null;
  const K=[
    ["✅","فعالية منفّذة",AR(done)],
    ["🙋‍♀️","مشاركة في الفعاليات",sum("participants")?AR(sum("participants")):null],
    ["👑","أدوار قيادية",sum("participants")&&sum("leaders")?AR(Math.round(sum("leaders")/Math.min(sum("participants"),CONFIG.totalStudents||1e9)*100))+"٪":null],
    ["🧠","التعلّم التأمّلي",P.expressed&&P.expressed.v!=null?AR(Math.round(P.expressed.v))+"٪":null],
    ["😍","رضا الطالبات",pc(P.satS)],
    ["👨‍👩‍👧","رضا أولياء الأمور",pc(P.satP)],
  ];
  return `<div class="kpihome">${K.map(([i,l,v])=>`<div><span>${i}</span><b>${v!=null?v:'<em>⏳</em>'}</b><small>${l}</small></div>`).join("")}</div>
    <p class="kpinote">⏳ تعني: بانتظار البيانات · <a href="#/impact">كل المؤشرات في «بصمة الأثر» ←</a></p>`;
}
let quoteTab="community";
function homeQuotes(){
  const Q=(S.quotes||[]); const tabs=[["community","🌍 المجتمع الخارجي"],["parent","👨‍👩‍👧 أولياء الأمور"],["student","🎒 صوت الطالبة"],["media","📰 الصدى الإعلامي"]];
  return `<div class="qwrap">${secT("💬 ماذا قالوا عن المبادرة؟")}
    <div class="tabs qtabs">${tabs.map(([k,l])=>`<button class="tab ${k===quoteTab?"on":""}" data-act="qtab" data-v="${k}">${l}</button>`).join("")}</div>
    ${tabs.map(([k])=>{ if(k==="media") return `<div class="quotes" data-q="media" ${k===quoteTab?"":"hidden"}>${(window.MEDIA||[]).map(m=>{const e=evById(m.event); return `<div class="mcard"><span class="mo">${esc(m.outlet)} · ${esc(m.date)}</span><b>${esc(m.title)}</b><small>بقلم ${esc(m.writer)}${e?" · عن "+esc(track(e.track).name):""}</small><div class="chips" style="margin-top:8px"><a class="btn sm" href="${esc(m.url)}" target="_blank" rel="noopener">اقرأ المقال ↗</a>${m.img?`<a class="btn ghost sm" href="${esc(m.img)}" target="_blank" rel="noopener">📰 صورة المقال</a>`:""}</div></div>`;}).join("")||'<p class="small qempty">ستظهر هنا التغطيات الإعلامية للمبادرة.</p>'}</div>`;
      const L=Q.filter(q=>q.src===k); return `<div class="quotes ${L.length>9?"clip":""}" data-q="${k}" ${k===quoteTab?"":"hidden"}>${L.length?L.map(q=>`<blockquote class="quote"><p>«${esc(q.text)}»</p><cite>— ${esc(q.who)}</cite></blockquote>`).join(""):`<p class="small qempty">${k==="parent"?"ستظهر هنا آراء أولياء الأمور قريبًا.":k==="student"?"ستظهر هنا عبارات الطالبات قريبًا.":"ستظهر هنا آراء المجتمع قريبًا. شاركونا رأيكم من «معرض الخميسات»."}</p>`}${L.length>9?`<button class="btn ghost qmore" data-act="qmore">عرض الكل (${AR(L.length)})</button>`:""}</div>`;}).join("")}</div>`;
}
function commWho(ts,p){ const o=(S.whoLabel||{})[ts]; if(o) return o; if(p.pub && String(p.who||"").trim()) return String(p.who).trim().slice(0,80); return (p.role&&p.role!=="غير ذلك")?p.role:"من المجتمع"; }
function buildQuotes(resp){
  const hid=new Set(S.hiddenQ||[]), out=[];
  const tname=id=>{const e=evById(id); return e?(track(e.track)||{}).name||e.title:"";};
  resp.forEach(r=>{ const p=r.payload||{};
    if(r.kind==="parent" && String(p.note||"").trim().length>=5) out.push({id:r.ts,src:"parent",text:String(p.note).trim().slice(0,300),who:"ولي أمر طالبة"+(p.cls?" من "+p.cls:"")});
    if(r.kind==="community" && String(p.note||"").trim().length>=5) out.push({id:r.ts,src:"community",text:String(p.note).trim().slice(0,300),who:commWho(r.ts,p)+" · "+tname(r.event_id)});
    if(r.kind==="post") ["deep","spec"].forEach(k=>{ const t=String(p[k]||"").trim(); if(t.length>=15 && (S.studentPick||[]).includes(r.ts+"|"+k)) out.push({id:r.ts+"|"+k,src:"student",text:t.slice(0,300),who:"طالبة من "+String(p.code||"").split("-")[0]+" · "+tname(r.event_id)}); });
  });
  return out.filter(q=>!hid.has(q.id)).sort((a,b)=>a.id<b.id?1:-1);
}
/* آراء أولياء الأمور والمجتمع تُجلب مباشرة فتظهر فور إرسالها */
async function liveNotes(){
  const rows=await STORE.publicNotes(); if(!Array.isArray(rows)) return;
  const hid=new Set(S.hiddenQ||[]);
  const tname=id=>{const e=evById(id); return e?(track(e.track)||{}).name||e.title:"";};
  const L=rows.map(r=>typeof r==="string"?JSON.parse(r):r).filter(r=>!hid.has(r.ts)).map(r=>r.kind==="parent"
    ?{id:r.ts,src:"parent",text:r.note,who:"ولي أمر طالبة"+(r.cls?" من "+r.cls:"")}
    :{id:r.ts,src:"community",text:r.note,who:commWho(r.ts,r)+" · "+tname(r.event_id)});
  S.quotes=(S.quotes||[]).filter(q=>q.src==="student").concat(L);
  const box=document.querySelector(".qwrap"); if(box) box.outerHTML=homeQuotes();
}
function quoteBtn(r,src,k){
  if(src==="student"){ const id=r.ts+"|"+k, on=(S.studentPick||[]).includes(id);
    return `<button type="button" class="pill btnpill ${on?"on":""}" data-act="spick" data-id="${esc(id)}">${on?"✓ تظهر في «ماذا قالوا» · إخفاء":"⭐ اعرضيها في «ماذا قالوا»"}</button>`; }
  const id=k?r.ts+"|"+k:r.ts, hidden=(S.hiddenQ||[]).includes(id);
  return `<button type="button" class="pill btnpill ${hidden?"":"on"}" data-act="quote" data-id="${esc(id)}">${hidden?"↩️ مخفي من «ماذا قالوا» · إظهار":"✓ ظاهر في «ماذا قالوا» · إخفاء"}</button>`;
}
/* ================= الطالبات ================= */
const S_STEPS = [
  {href:"#/s/week", ico:"calendar", ic:"📅", t:"خميس هذا الأسبوع", todo:"اطّلعي على الموعد وفكرة الفعالية ودورك.", btn:"شاهدي الفعالية"},
  {href:"#/s/join", ico:"hand", ic:"🙋‍♀️", t:"كيف أشارك؟", todo:"أجيبي عن الاختبار القبلي قبل الفعالية، واختاري دورك أو قدّمي فكرة.", btn:"ابدئي المشاركة"},
  {href:"#/s/after", ico:"msg",ic:"💬", t:"رأيي بعد الفعالية", todo:"أجيبي عن الاختبار البعدي، واكتبي ما تعلّمتِه، وقيّمي رضاكِ 😍.", btn:"سجّلي رأيك"}
];
function doneKey(kind,eid){ return "kh2_done_"+kind+"_"+eid+"_"+savedCode(); }
function isDone(kind,eid){ return savedCode() ? KV.get(doneKey(kind,eid)) : null; }
function studentEvents(){ return S.events.filter(e=>e.status!=="مسودة").sort((a,b)=>a.iso<b.iso?-1:1); }
function codeGate(){
  return savedCode()
    ? `<div class="stepbox ok"><span class="sn">✓</span><div class="sb">${codePicker()}</div></div>`
    : `<form class="stepbox" data-form="setcode"><span class="sn">١</span><div class="sb"><h3>سجّلي بياناتك أولًا</h3><p class="small">مرة واحدة فقط، ثم تفتح لكِ كل الخميسات.</p>${codePicker()}<button class="btn hot">حفظ والمتابعة</button></div></form>`;
}
function vStudents(){
  const has = !!savedCode();
  const evs = studentEvents();
  return `<section class="wrap page">
    ${back("#/","الرئيسية")}
    ${banner("الطالبات","سجّلي بياناتك، ثم ادخلي الخميس الذي تشاركين فيه.")}
    ${codeGate()}
    <div class="stepbox ${has?"":"dim"}"><span class="sn">${has?"٢":"٢"}</span><div class="sb"><h3>المطلوب منكِ في كل خميس</h3>
      <ol class="req"><li><b>قبل الفعالية:</b> الاختبار القبلي.</li><li><b>سجّلي دورك</b> في الفعالية.</li><li><b>بعد الفعالية:</b> الاختبار البعدي، وماذا تعلّمتِ، وقياس الرضا.</li></ol></div></div>
    ${has && (S.general.termPre||S.general.termPost) ? `<div class="stepbox"><span class="sn">📋</span><div class="sb"><h3>استبانة المبادرة <small>· Microsoft Forms</small></h3><p class="small">مرة في بداية الفصل ومرة في نهايته، عن حماسك للخميس وانتمائك للمدرسة.</p><div class="acts">${S.general.termPre?linkBtn(S.general.termPre,"الاستبانة القبلية"):""}${S.general.termPost?linkBtn(S.general.termPost,"الاستبانة البعدية"):""}</div></div></div>` : ""}
    <h2 class="sec">خميسات المبادرة</h2>
    ${has?"":`<p class="pending big">⬆️ سجّلي بياناتك أولًا لتفتح الخميسات.</p>`}
    <div class="evlist">${evs.map(e=>{const t=track(e.track); const n=["pre","role","post"].filter(k=>isDone(k,e.id)).length;
      return `<a class="evrow ${has?"":"locked"}" href="${has?"#/s/ev":"#/s"}" data-act="${has?"pick-ev-go":""}" data-id="${e.id}">
        <span class="evi">${t.ic}</span>
        <span class="evt"><b>${esc(e.title)}</b><small>${icon("calendar")} ${esc(e.date)} · ${esc(e.stage)}</small>
        <span class="prog3">${[0,1,2].map(i=>`<i class="${i<n?"on":""}"></i>`).join("")}<em>${AR(n)} من ٣</em></span></span>
        ${statusChip(e.status)}
        <span class="go">${has?`ادخلي ${icon("arrow")}`:"🔒"}</span></a>`}).join("")}</div>
    ${myBoard()}
  </section>`;
}
function myBoard(){
  const c=savedCode(); if(!c) return "";
  const evs=studentEvents();
  const doneEv=evs.filter(e=>["pre","role","post"].every(k=>isDone(k,e.id))).length;
  const steps=evs.reduce((a,e)=>a+["pre","role","post"].filter(k=>isDone(k,e.id)).length,0);
  const my=S.badges[c]||[];
  const cls=c.includes("-")?c.split("-")[0]:c.slice(0,2);
  const ranks=Object.entries(S.board).sort((a,b)=>b[1]-a[1]); const ri=ranks.findIndex(x=>x[0]===cls);
  const H=S.highlights||{};
  const lead=ranks[0];
  return `<h2 class="sec">إنجازاتي وشاراتي ونقاط فصلي</h2>
  <div class="mytiles">
    <div class="mt">${icon("calendar","gi")}<b>${AR(steps)}</b><small>خطوة أنجزتِها${doneEv?` · ${AR(doneEv)} خميس مكتمل`:""}</small></div>
    <div class="mt">${icon("spark","gi")}<b>${AR(my.length)}</b><small>${my.length?my.map(k=>(BADGES.find(b=>b.k===k)||{}).e+" "+k).join(" · "):"شارة — شاركي لتحصلي على أولاها"}</small></div>
    <div class="mt">${icon("trophy","gi")}<b>${ri>=0?AR(ri+1):"—"}</b><small>ترتيب فصل ${esc(cls)}${ri>=0?` · ${AR(ranks[ri][1])} نقطة`:" · لا نقاط بعد"}</small></div>
  </div>
  <div class="hilites">
    <div class="hl1">${icon("trophy")}<span><small>الفصل المتصدّر</small><b>${lead?esc(lead[0])+" · "+AR(lead[1])+" نقطة":"⏳ يُعلن بعد أول رصد"}</b></span></div>
    <div class="hl2">💡<span><small>فكرة الشهر</small><b>${H.idea?esc(H.idea):"⏳ تُعلن قريبًا — قدّمي فكرتك من داخل أي خميس"}</b></span></div>
    <div class="hl3">🌟<span><small>موهبة الخميس</small><b>${H.talent?esc(H.talent):"⏳ تُعلن بعد الفعالية"}</b></span></div>
  </div>
  <h2 class="sec">كيف تتميّزين؟</h2>
  <div class="mechs">
    <div class="mc"><span>👑</span><b>قائدة الخميس</b><small>تقود فريق فعالية: توزّع المهام وتتابع التنفيذ.</small><em>+٣ لفصلك · شارة قائدة</em></div>
    <div class="mc"><span>👭</span><b>فريق الخميس</b><small>تخطّط وتنظّم الفعالية مع المعلمة المشرفة.</small><em>+٣ لفصلك</em></div>
    <div class="mc"><span>🌟</span><b>موهبة الخميس</b><small>تقدّم موهبتها: إلقاء، رسم، تصميم، طبخ…</small><em>+٣ لفصلك · شارة موهوبة</em></div>
    <div class="mc"><span>💡</span><b>فكرة الشهر</b><small>أفضل اقتراح يتحوّل إلى خميس تنفّذه صاحبته.</small><em>+٥ إذا نُفّذت · شارة صاحبة فكرة</em></div>
    <div class="mc"><span>🙋‍♀️</span><b>كل مشاركة</b><small>أي دور في الفعالية يرفع رصيد فصلك.</small><em>+١ لفصلك</em></div>
  </div>
  <div class="acts"><a class="btn ghost" href="#/board">ترتيب كل الفصول وشاراتي</a></div>`;
}
function optOrder(q,sh){ const idx=q.o.map((_,j)=>j); if(!sh) return idx; const last=idx.filter(j=>q.o[j]==="لا أعرف"), rest=idx.filter(j=>q.o[j]!=="لا أعرف");
  for(let k=rest.length-1;k>0;k--){ const r=Math.floor(Math.random()*(k+1)); [rest[k],rest[r]]=[rest[r],rest[k]]; } return rest.concat(last); }
function testForm(kind, e){
  const Q=QUESTIONS[e.id]; const qs=Q[kind]; const isPost=kind==="post";
  return `<form data-form="${kind}" class="test inline">
      <input type="hidden" name="savedcode" value="${esc(savedCode())}">
      <div class="prog"><div class="bar" data-bar></div></div>
      ${qs.map((q,i)=>`<div class="q" data-q="${i}">
        <div class="qn">سؤال ${AR(i+1)} من ${AR(qs.length)}</div>
        <p class="qt">${esc(q.q)}</p>
        <div class="opts">${optOrder(q,Q.shuffle).map(j=>`<label class="opt"><input type="radio" name="q${i}" value="${j}" required><span>${esc(q.o[j])}</span></label>`).join("")}</div>
      </div>`).join("")}
      ${isPost?`
      <h3 class="part">✍️ ماذا تعلّمتِ؟</h3>
      <div class="q write"><p class="qt">قبل هذا الخميس كنتُ أظن… والآن…</p><div class="ex">مثال: ${esc(Q.deepEx)}</div>
        <textarea name="deep" rows="3" maxlength="400" required placeholder="كنتُ أظن … والآن …"></textarea></div>
      <div class="q write"><p class="qt">${esc(Q.specQ||"اكتبي معلومة جديدة أو مهارة واحدة تعلّمتِها.")}</p><div class="ex">مثال: ${esc(Q.specEx)}</div>
        <textarea name="spec" rows="2" maxlength="300" required></textarea></div>
      <div class="q write"><p class="qt">ما الذي تقترحينه لتحسين الخميس القادم؟ <small>(اختياري)</small></p>
        <textarea name="improve" rows="2" maxlength="300"></textarea></div>
      <div class="satbox"><h3>😍 قياس الرضا</h3><p class="qt">ما مدى رضاكِ عن هذه الفعالية؟</p>${facesInput("sat")}</div>`:""}
      <button class="btn hot big">إرسال</button>
    </form>`;
}
function vSEvent(){
  if(!savedCode()){ location.hash="#/s"; return ""; }
  const e=evById(currentEventId());
  if(!e){ location.hash="#/s"; return ""; }
  const t=track(e.track)||{ic:"📅",name:""}, L=(S.links||{})[e.id]||{}, Q=QUESTIONS[e.id];
  if(!Q) return `<section class="wrap page">${back("#/s","كل الخميسات")}<div class="box"><h3>🔄 حدّثي الصفحة</h3><p>عندكِ نسخة قديمة من الموقع. اضغطي الزر لتظهر لكِ أسئلة هذا الخميس.</p><button class="btn hot big" onclick="location.replace(location.pathname+'?v='+Date.now()+'#/s')">تحديث الموقع</button></div></section>`;
  const roles = ["قائدة الخميس","عضوة في فريق الخميس","مقدّمة أو مُلقية","مصممة أو راسمة","منظّمة أركان أو مسابقة","موثّقة بالصور","مشاركة أو زائرة"];
  const pre=isDone("pre",e.id), role=isDone("role",e.id), post=isDone("post",e.id);
  const step=(n,title,done,body,doneMsg)=>`<div class="stepbox ${done?"ok":""}"><span class="sn">${done?"✓":AR(n)}</span><div class="sb"><h3>${title}</h3>${done?`<p class="donemsg">${doneMsg}</p>`:body}</div></div>`;
  return `<section class="wrap page">
    ${back("#/s","كل الخميسات")}
    <article class="evcard">
      <div class="evhead"><span class="evic">${t.ic}</span><div><h2>${esc(e.title)}</h2><div class="meta">${statusChip(e.status)} ${esc(e.date)} · ${esc(e.stage)}</div></div></div>
      ${e.poster?`<a href="${esc(e.poster)}" target="_blank" rel="noopener"><img class="poster" src="${esc(e.poster)}" alt="ملصق الفعالية" loading="lazy"></a>`:""}
      <h4>🎯 الهدف</h4><p>${esc(e.goal)}</p>
      <h4>🙋‍♀️ دوركِ</h4><p>${esc(e.tasks.students)}</p>
      ${L.padlet?`<div class="acts">${linkBtn(L.padlet,"إعلان الفعالية وصورها على Padlet")}</div>`:""}
    </article>
    <div class="mycodeline">${codePicker()}</div>
    ${step(1,"الاختبار القبلي <small>· ٥ أسئلة قبل الفعالية</small>", pre, Q?testForm("pre",e):`<p class="pending">⏳ الأسئلة لم تُضف بعد</p>`, "✅ أرسلتِ الاختبار القبلي. أحسنتِ!")}
    ${step(2,"سجّلي دورك", role, `<form data-form="role"><input type="hidden" name="savedcode" value="${esc(savedCode())}"><div class="chips">${roles.map(r=>`<label class="pill"><input type="radio" name="role" value="${r}" required><span>${r}</span></label>`).join("")}</div><button class="btn">سجّلي دورك</button></form>`, `✅ سجّلتِ دورك: <b>${esc(role||"")}</b>`)}
    ${step(3,"الاختبار البعدي وماذا تعلّمتِ وقياس الرضا", post, (e.status!=="منفّذة" && !(e.iso && e.iso <= new Date(Date.now()+3*3600e3).toISOString().slice(0,10)))?`<p class="pending">🔒 يُفتح بعد تنفيذ الفعالية</p>`:(Q?testForm("post",e):""), `✅ أرسلتِ البعدي ورأيك. نتيجتك: <b>${esc(post||"")}</b>`)}
    ${(window.NAFS_PRACTICE&&NAFS_PRACTICE.event===e.id)?`<div class="stepbox nafsbox"><span class="sn">📝</span><div class="sb"><h3>اختبار محاكٍ لنافس <small>· تدريب</small></h3><p class="small">٣٠ سؤالًا: لغتي والرياضيات والعلوم، ١٠ دقائق لكل قسم. بعد كل سؤال يظهر لكِ الحل واستراتيجيته. <b>لا يُحسب في درجاتكِ.</b></p><a class="btn hot" href="#/s/nafs">ابدئي التدريب ${icon("arrow")}</a></div></div>`:""}
    <div class="stepbox opt"><span class="sn">💡</span><div class="sb"><h3>قدّمي فكرة لخميس قادم <small>(اختياري)</small></h3>
      <form data-form="idea"><input type="hidden" name="savedcode" value="${esc(savedCode())}"><textarea name="idea" rows="2" maxlength="300" required placeholder="مثال: خميس ألعاب ذهنية بين الفصول"></textarea><button class="btn ghost">أرسلي الفكرة</button></form>
      <p class="small">قد تُختار فكرتك «فكرة الشهر» وتنفّذينها مع فريقك.</p></div></div>
    <div class="acts"><a class="btn ghost" href="#/board">🏅 شاراتي ونقاط فصلي</a><a class="btn ghost" href="#/s">كل الخميسات</a></div>
    ${saveBadge()}
  </section>`;
}

/* ================= اختبار محاكٍ لنافس (تدريب) ================= */
const NX_KEY="kh2_nafs_prog";
function nxGet(){ try{ return JSON.parse(KV.get(NX_KEY))||{a:{},sec:0}; }catch(e){ return {a:{},sec:0}; } }
function nxSet(x){ KV.set(NX_KEY, JSON.stringify(x)); }
function nxScore(x){ const P=NAFS_PRACTICE; return P.sections.map((sec,si)=>sec.qs.reduce((n,q,qi)=>n+(+x.a[si+"-"+qi]===q.a?1:0),0)); }
function nxAnswered(x,si){ return NAFS_PRACTICE.sections[si].qs.filter((_,qi)=>x.a[si+"-"+qi]!=null).length; }
let nxTimer=null;
function nxQ(si,qi,q,x){
  const k=si+"-"+qi, ch=x.a[k], done=ch!=null, L="أبجد";
  return `<div class="q nq ${done?(+ch===q.a?"right":"wrong"):""}" data-nq="${k}">
    <div class="qn">سؤال ${AR(qi+1)} من ${AR(NAFS_PRACTICE.sections[si].qs.length)}</div>
    <div class="qt">${q.h?q.q:esc(q.q)}</div>
    ${q.img?`<img class="nqimg" src="${q.img}" alt="شكل السؤال" loading="lazy">`:""}
    <div class="nopts">${q.o.map((o,j)=>`<button type="button" class="nopt ${done&&j===q.a?"ok":""} ${done&&+ch===j&&j!==q.a?"bad":""}" data-act="nx-ans" data-k="${k}" data-j="${j}" ${done?"disabled":""}><b>${L[j]}</b><span>${q.h?o:esc(o)}</span></button>`).join("")}</div>
    <div class="nsol" ${done?"":"hidden"}><b>${done&&+ch===q.a?"✅ إجابة صحيحة!":"❌ الإجابة الصحيحة: "+L[q.a]}</b><p>💡 <b>الاستراتيجية:</b> ${esc(q.s)}</p></div>
  </div>`;
}
function vNafs(){
  if(!window.NAFS_PRACTICE) return vHome();
  if(!savedCode()){ location.hash="#/s"; return ""; }
  const P=NAFS_PRACTICE, x=nxGet(); setEvent(P.event,true);
  const total=P.sections.reduce((a,s)=>a+s.qs.length,0), nAns=Object.keys(x.a).length;
  if(x.view==="result"){
    const sc=nxScore(x), sum=sc.reduce((a,b)=>a+b,0);
    return `<section class="wrap page">${back("#/s/ev","خميس مهرجان نافس")}
      <div class="box nres"><h2>🏅 نتيجتكِ في الاختبار المحاكي</h2>
      <div class="nbig">${AR(sum)} <small>من ${AR(total)}</small></div>
      <div class="ntiles">${P.sections.map((s,i)=>`<div><span>${s.ic}</span><b>${AR(sc[i])} من ${AR(s.qs.length)}</b><small>${s.name}</small></div>`).join("")}</div>
      <p>${sum>=24?"🌟 أداء متميز! استمري على هذا المستوى.":sum>=15?"👏 أداء جيد، راجعي الأسئلة التي أخطأتِ فيها واقرئي استراتيجيتها.":"💪 بداية جيدة! التدريب يصنع الفرق، راجعي الحلول وأعيدي المحاولة."}</p>
      <p class="small">${x.sent?"✅ وصلت نتيجتكِ لفريق المبادرة (دون اسم).":""}</p>
      <div class="acts"><a class="btn" href="#/s/nafs" data-act="nx-review">راجعي الحلول</a><button class="btn ghost" data-act="nx-reset">أعيدي التدريب</button><a class="btn ghost" href="#/s/ev">العودة للخميس</a></div>
      <p class="small">لتتدرّبي أكثر: تطبيق «مستقبلهم» ← مقاييس مستقبلهم ← مقياس تحصيلي ثالث متوسط.</p></div></section>`;
  }
  const si=Math.min(x.sec||0,P.sections.length-1), sec=P.sections[si];
  return `<section class="wrap page">${back("#/s/ev","خميس مهرجان نافس")}
    <div class="box nhead"><h2>📝 اختبار محاكٍ لنافس</h2><p class="small">المصدر: ${esc(P.source)}</p>
      <p class="small">اقرئي السؤال واختاري إجابة واحدة. بعد اختياركِ يظهر الحل واستراتيجيته. <b>تدريب فقط، لا يُحسب في درجاتكِ.</b></p>
      <div class="ntabs">${P.sections.map((s,i)=>`<button class="ntab ${i===si?"on":""}" data-act="nx-sec" data-i="${i}">${s.ic} ${s.name}<small>${AR(nxAnswered(x,i))}/${AR(s.qs.length)}</small></button>`).join("")}</div>
      <div class="ntimer" data-min="${sec.min}">⏱️ <span data-nt>${AR(sec.min)}:٠٠</span> <small>الوقت المقترح للقسم</small></div>
    </div>
    ${sec.passage?`<article class="box npass"><h3>${esc(sec.passageTitle)}</h3>${sec.passage.map(t=>`<p>${esc(t)}</p>`).join("")}<p class="small">💡 تذكّري: اقرئي السؤال أولًا، ثم ارجعي إلى النص.</p></article>`:""}
    <div class="test">${sec.qs.map((q,qi)=>nxQ(si,qi,q,x)).join("")}</div>
    <div class="acts">${si<P.sections.length-1?`<button class="btn hot big" data-act="nx-sec" data-i="${si+1}">القسم التالي: ${P.sections[si+1].ic} ${P.sections[si+1].name} ${icon("arrow")}</button>`:""}
      <button class="btn ${si===P.sections.length-1?"hot big":"ghost"}" data-act="nx-finish">انتهيت، اعرضي نتيجتي (${AR(nAns)} من ${AR(total)})</button></div>
  </section>`;
}
function nxStartTimer(){
  clearInterval(nxTimer); const box=document.querySelector(".ntimer"); if(!box) return;
  const x=nxGet(), key="t"+(x.sec||0); if(!x[key]){ x[key]=Date.now(); nxSet(x); }
  const end=x[key]+(+box.dataset.min)*6e4;
  const tick=()=>{ const d=Math.max(0,end-Date.now()), m=Math.floor(d/6e4), s=Math.floor(d%6e4/1e3);
    const el=box.querySelector("[data-nt]"); if(!el){ clearInterval(nxTimer); return; }
    el.textContent=AR(m)+":"+AR(String(s).padStart(2,"0"));
    if(d===0){ box.classList.add("over"); el.textContent="انتهى الوقت المقترح"; clearInterval(nxTimer); } };
  tick(); nxTimer=setInterval(tick,1000);
}

/* ================= المعلمات ================= */
const T_STEPS = [
  {href:"#/t/guide", ico:"book",  ic:"📘", t:"دليل تنفيذ الفعالية", todo:"اطّلعي على الهدف ودورك.", btn:"افتحي الدليل"},
  {href:"#/t/card", ico:"clip",   ic:"📝", t:"بطاقة الملاحظة", todo:"سجّلي لكل فصل ما شاهدتِه من مشاركة ومهارات، وقيّمي رضاكِ، وأضيفي إجراء تحسين.", btn:"افتحي بطاقة الملاحظة"},
  {href:"#/t/results", ico:"chart",ic:"📊", t:"نتائج التقويم المجمّعة", todo:"شاهدي ما تحقق في الخميس.", btn:"شاهدي النتائج"}
];
function vTeachers(){
  const e = evById(currentEventId()), t=track(e.track);
  return `<section class="wrap page">
    ${back("#/","الرئيسية")}
    ${banner("المعلمات","دليل التنفيذ وبطاقة الملاحظة والنتائج.")}
    ${todoBox("المطلوب منكِ", T_STEPS, t.c)}
    <p class="small">اختاري الخميس:</p>
    ${eventPicker("#/t")}
  </section>`;
}
function vTGuide(){
  const e = evById(currentEventId()), t=track(e.track), Q=QUESTIONS[e.id]||{};
  return `<section class="wrap page">
    ${back("#/t","المعلمات")}
    ${stepMap(T_STEPS,0)}
    ${eventPicker("#/t/guide")}
    <article class="evcard" style="--c:${t.c}">
      <div class="evhead"><span class="evic">${t.ic}</span><div><h2>${esc(e.title)}</h2><div class="meta">${statusChip(e.status)} 📅 ${esc(e.date)} · 🎓 ${esc(e.stage)}</div></div></div>
      <h4>🎯 الهدف</h4><p>${esc(e.goal)}</p>
      <h4>👩‍🏫 دورك</h4><p>${esc(e.tasks.teachers)}</p>
      <h4>⏱️ قبل · أثناء · بعد</h4>
      <div class="phases">
        <div><b>قبل</b><small>ذكّري الطالبات بالاختبار القبلي وساعدي فصلك على توزيع الأدوار.</small></div>
        <div><b>أثناء</b><small>لاحظي المؤشرات الأربعة واكتبي مثالًا واحدًا لافتًا.</small></div>
        <div><b>بعد</b><small>عبّئي بطاقة الملاحظة لفصلك، وذكّري الطالبات بالبعدي.</small></div>
      </div>
      ${Q.teacherInd?`<h4>🔎 دليل المؤشرات (لتوحيد الحكم بين المعلمات)</h4>
      <table class="tbl"><tr><th>الحكم</th><th>متى أختاره؟</th></tr>
        <tr><td>ظهر بوضوح</td><td>أغلب طالبات الفصل أظهرن السلوك أكثر من مرة دون توجيه.</td></tr>
        <tr><td>ظهر جزئيًا</td><td>ظهر عند بعض الطالبات أو احتاج توجيهًا.</td></tr>
        <tr><td>لم يظهر</td><td>لم ألاحظه أو ظهر عكسه.</td></tr></table>
      <p class="small">مؤشرات هذا الخميس: ${Q.teacherInd.map(x=>`<span class="tag">${x}</span>`).join(" ")}</p>`:""}
      <div class="acts"><a class="btn hot" href="#/t/card">افتحي بطاقة الملاحظة</a></div>
    </article>
  </section>`;
}
function vTCard(){
  const e = evById(currentEventId()), t=track(e.track), Q=QUESTIONS[e.id]||{teacherInd:["المشاركة","التعاون","التواصل","الاحترام"]};
  const classes = [].concat(...Object.values(CONFIG.classes));
  const talentOpts = (e.talents&&e.talents.length?e.talents:["الإلقاء","الرسم","التصميم الرقمي","الطبخ","الرياضة"]).concat(["أخرى"]);
  const L=S.links[e.id]||{};
  return `<section class="wrap page">
    ${back("#/t","المعلمات")}
    ${stepMap(T_STEPS,1)}
    ${eventPicker("#/t/card")}
    <form class="box" data-form="teacher">
      <h3>📝 بطاقة الملاحظة · ${esc(t.name)}</h3>
      <p class="small">بطاقة واحدة لكل فصل.</p>
      <div class="row3">
        <label>الفصل<select name="cls" required><option value="">اختاري</option>${classes.map(c=>`<option>${c}</option>`).join("")}</select></label>
        <label>اسم المعلمة (اختياري)<input name="teacher" maxlength="40"></label>
      </div>
      <table class="obs"><tr><th>المؤشر</th><th>ظهر بوضوح</th><th>ظهر جزئيًا</th><th>لم يظهر</th></tr>
      ${Q.teacherInd.map((ind,i)=>`<tr><td>${ind} <small class="kind">${VALUE_IND.has(ind)?"قيمة":"مهارة"}</small></td>${["واضح","جزئي","لم"].map(v=>`<td><input type="radio" name="ind${i}" value="${v}" required aria-label="${ind} ${v}"></td>`).join("")}</tr>`).join("")}
      </table>
      <label>مثال محدد شاهدتِه (اختياري)<textarea name="example" rows="2" maxlength="300" placeholder="مثال: نسّقت طالبات الفصل الركن ووزّعن الشرح على الزائرات بالتناوب"></textarea></label>
      <div><b class="lbl">مواهب ظهرت في فصلك</b><div class="chips">${talentOpts.map(x=>`<label class="pill"><input type="checkbox" name="talents" value="${x}"><span>${x}</span></label>`).join("")}</div></div>
      <label>عدد الطالبات اللاتي أظهرن موهبة (تقريبي)<input type="number" name="talentCount" min="0" max="40" value="0"></label>
      <label>إجراء مقترح لتحسين الخميس القادم<textarea name="improve" rows="2" maxlength="300" required></textarea></label>
      <div class="satbox"><h3>😍 قياس الرضا</h3><p class="qt">ما مدى رضاكِ عن الفعالية؟</p>${facesInput("sat")}</div>
      <button class="btn hot big">إرسال البطاقة</button>
      ${saveBadge()}
    </form>
  </section>`;
}
function vTResults(){
  return `<section class="wrap page">
    ${back("#/t","المعلمات")}
    ${stepMap(T_STEPS,2)}
    ${eventPicker("#/t/results")}
    ${eventResultsBlock(currentEventId())}
  </section>`;
}

/* ================= أولياء الأمور ================= */
const P_STEPS = [
  {href:"#/p/about", ico:"info",  ic:"📣", t:"تعرّفوا على الفعالية", todo:"اطّلعوا على هدف الفعالية وموعدها.", btn:"تعرّفوا عليها"},
  {href:"#/p/support", ico:"heart",ic:"🤲", t:"كيف تدعمون ابنتكم؟", todo:"خطوات بسيطة تدعم مشاركتها من المنزل.", btn:"اطّلعوا"},
  {href:"#/p/form", ico:"msg",   ic:"💬", t:"رأيكم في المبادرة", todo:"مرة واحدة: شاركونا ما لاحظتموه على ابنتكم خلال المبادرة، وقيّموا رضاكم 😍.", btn:"شاركونا"}
];
function vParents(){
  const e = evById(currentEventId()), t=track(e.track);
  return `<section class="wrap page">
    ${back("#/","الرئيسية")}
    ${banner("أولياء الأمور","شراكتكم تصنع الفرق في يوم بناتكم.")}
    ${todoBox("المطلوب منكم", P_STEPS, t.c)}
    <p class="small">اختاروا الخميس:</p>
    ${eventPicker("#/p")}
  </section>`;
}
function vPAbout(){
  const e=evById(currentEventId()), t=track(e.track);
  return `<section class="wrap page">${back("#/p","أولياء الأمور")}${stepMap(P_STEPS,0)}${eventPicker("#/p/about")}
    <article class="evcard" style="--c:${t.c}"><div class="evhead"><span class="evic">${t.ic}</span><div><h2>${esc(e.title)}</h2><div class="meta">${statusChip(e.status)} 📅 ${esc(e.date)} · 🎓 ${esc(e.stage)}</div></div></div>
    <h4>🎯 هدف الفعالية</h4><p>${esc(e.goal)}</p>${e.summary?`<h4>📝 ماذا حدث؟</h4><p>${esc(e.summary)}</p>`:""}
    <div class="acts"><a class="btn hot" href="#/p/support">كيف أدعم ابنتي؟ ←</a></div></article></section>`;
}
function vPSupport(){
  const e=evById(currentEventId()), t=track(e.track);
  return `<section class="wrap page">${back("#/p","أولياء الأمور")}${stepMap(P_STEPS,1)}${eventPicker("#/p/support")}
    <div class="box hl" style="--c:${t.c}"><h3>🤲 دعمكم في ${esc(t.name)}</h3><p>${esc(e.tasks.parents)}</p>
    <ul class="ticks"><li>اسألوها: ما دوركِ في هذا الخميس؟</li><li>بعد الفعالية: ما أجمل شيء تعلّمتِه؟</li><li>شجّعوها على الإجابة عن الاختبار البعدي ورأيها.</li></ul>
    <a class="btn hot" href="#/p/form">شاركونا رأيكم في المبادرة ←</a></div></section>`;
}
function vPForm(){
  const classes=[].concat(...Object.values(CONFIG.classes));
  const OBS=["تحدّثت عمّا تعلّمته في أيام الخميس","أصبحت متحمّسة ليوم الخميس والحضور","بادرت بالمشاركة أو الاستعداد لفعالية","ظهرت عليها مهارة أو موهبة","لم أتمكن من الملاحظة"];
  if(KV.get("kh2_done_parent")) return `<section class="wrap page">${back("#/p","أولياء الأمور")}${stepMap(P_STEPS,2)}
    <div class="box done"><h3>🌷 شكرًا لكم</h3><p>وصل رأيكم في المبادرة. نسعد بشراكتكم.</p></div></section>`;
  return `<section class="wrap page">${back("#/p","أولياء الأمور")}${stepMap(P_STEPS,2)}
    <form class="box" data-form="parent"><h3>💬 رأيكم في مبادرة «خميسنا أحلى»</h3>
      <p class="small">مرة واحدة عن المبادرة كلها، وليس عن خميس محدد.</p>
      <label>فصل الابنة (اختياري)<select name="cls"><option value="">—</option>${classes.map(c=>`<option>${c}</option>`).join("")}</select></label>
      <b class="lbl">ماذا لاحظتم على ابنتكم خلال المبادرة؟ (يمكن اختيار أكثر من خيار)</b>
      <div class="chips col">${OBS.map(o=>`<label class="pill"><input type="checkbox" name="obs" value="${o}"><span>${o}</span></label>`).join("")}</div>
      <b class="lbl">هل ساعدت الأسرة ابنتها في الاستعداد لأي فعالية؟</b>
      <div class="chips">${["نعم","لا","لا ينطبق"].map(o=>`<label class="pill"><input type="radio" name="support" value="${o}" required><span>${o}</span></label>`).join("")}</div>
      <div class="satbox"><h3>😍 قياس الرضا</h3><p class="qt">ما مدى رضاكم عن المبادرة؟</p>${facesInput("sat").replace(/راضية/g,"راضٍ").replace(/محايدة/g,"محايد")}</div>
      <label>ملاحظة أو اقتراح (اختياري)<textarea name="note" rows="2" maxlength="300"></textarea></label>
      <button class="btn hot big">إرسال</button>
      ${saveBadge()}
    </form></section>`;
}

/* ================= لوحة النقاط والشارات ================= */
function vBoard(){
  const entries = Object.entries(S.board).sort((a,b)=>b[1]-a[1]);
  const max = Math.max(1,...entries.map(x=>x[1]));
  return `<section class="wrap page">${back("#/","الرئيسية")}
    ${banner("النقاط والشارات","أي فصل يتصدّر؟ واكتشفي شاراتك برمزك.")}
    <div class="grid2">
      <div class="box">
        <h3>🏆 ترتيب الفصول</h3>
        ${entries.length?`<div class="bars">${entries.map(([c,p],i)=>`<div class="brow"><span class="bc">${i===0?"🥇":i===1?"🥈":i===2?"🥉":""} ${esc(c)}</span><div class="bt"><div style="width:${p/max*100}%"></div></div><b>${AR(p)}</b></div>`).join("")}</div>`:`<div class="empty">⏳ بانتظار أول رصد للنقاط من فريق المبادرة.</div>`}
        <h4>كيف تُحسب النقاط؟</h4>
        <table class="tbl">${POINTS.map(p=>`<tr><td>${p.t}</td><td><b>+${AR(p.p)}</b></td></tr>`).join("")}</table>
        <p class="small">مثال: اقترحت طالبة فكرة فاختيرت ونُفّذت → يحصل فصلها على ٥ نقاط، وتحصل هي على شارة «صاحبة فكرة».</p>
      </div>
      <div class="box">
        <h3>🎖️ شاراتي</h3>
        <form data-form="badges">${codePicker()}<button class="btn hot">اعرضي شاراتي</button></form>
        <div data-badges></div>
        <h4>الشارات</h4>
        <div class="bgrid">${BADGES.map(b=>`<div><span>${b.e}</span><b>${b.k}</b><small>${b.d}</small></div>`).join("")}</div>
      </div>
    </div></section>`;
}

/* ================= التحليل ================= */
function score(kind, evId, ans){
  const qs = QUESTIONS[evId] && QUESTIONS[evId][kind]; if(!qs) return null;
  const dr=(QUESTIONS[evId].drop)||[]; let c=0,n=0; qs.forEach((q,i)=>{ if(dr.includes(i)) return; n++; if(+ans["q"+i]===q.a) c++; }); return n? c/n*100 : null;
}
function analyze(resp){
  const out = {};
  for(const e of S.events){
    const R = resp.filter(r=>r.event_id===e.id);
    const pre={}, post={};
    R.filter(r=>r.kind==="pre").forEach(r=>{ const s=r.payload.score!=null?r.payload.score:score("pre",e.id,r.payload); if(s!=null) pre[r.payload.code]=s; });
    R.filter(r=>r.kind==="post").forEach(r=>{ const s=r.payload.score!=null?r.payload.score:score("post",e.id,r.payload); if(s!=null) post[r.payload.code]=s; });
    const matched = Object.keys(pre).filter(c=>post[c]!=null);
    const gs = matched.filter(c=>pre[c]<100).map(c=>(post[c]-pre[c])/(100-pre[c]));
    const mean = a => a.length? a.reduce((x,y)=>x+y,0)/a.length : null;
    const posts = R.filter(r=>r.kind==="post");
    const cls = S.classify||{};
    const written = posts.flatMap(r=>[["deep",r],["spec",r]].filter(([k])=>r.payload[k]).map(([k])=>clsOf(r,k)));
    const classified = written.filter(Boolean);
    const teach = R.filter(r=>r.kind==="teacher");
    const Q = QUESTIONS[e.id]||{teacherInd:[]};
    let sk=0,skC=0,va=0,vaC=0; const skillsClear=new Set();
    teach.forEach(r=>Q.teacherInd.forEach((ind,i)=>{ const v=r.payload["ind"+i]; if(!v) return;
      if(VALUE_IND.has(ind)){ va++; if(v==="واضح") vaC++; } else { sk++; if(v==="واضح"){ skC++; skillsClear.add(ind);} } }));
    const par = [];
    const parObs = par.filter(r=>{const o=r.payload.obs||[]; return o.length && !(o.length===1 && o[0]==="لم أتمكن من الملاحظة");});
    const parPos = parObs.filter(r=>(r.payload.obs||[]).some(o=>o!=="لم أتمكن من الملاحظة"));
    const sat = arr => { const v=arr.map(r=>+r.payload.sat).filter(Boolean); return {n:v.length, pos:pct(v.filter(x=>x>=4).length,v.length), dist:[1,2,3,4,5].map(k=>v.filter(x=>x===k).length)}; };
    const talentFields = new Set(); let talentCount=0;
    teach.forEach(r=>{ (r.payload.talents||[]).forEach(x=>talentFields.add(x)); talentCount += +r.payload.talentCount||0; });
    out[e.id] = {
      nPre:Object.keys(pre).length, nPost:Object.keys(post).length, nMatched:matched.length,
      preMean:mean(matched.map(c=>pre[c])), postMean:mean(matched.map(c=>post[c])), g:mean(gs), nG:gs.length, ceil:pct(matched.filter(c=>pre[c]>=100).length, matched.length),
      written:written.length, classified:classified.length, expressed:pct(classified.filter(x=>x==="عميق"||x==="محدد").length, classified.length),
      teacherN:teach.length, skills:pct(skC,sk), values:pct(vaC,va), skillsClear:[...skillsClear],
      parentN:par.length, parentObsN:parObs.length, parentPos:pct(parPos.length,parObs.length),
      satS:sat(posts), satT:sat(teach), satP:sat(par), satC:sat(R.filter(r=>r.kind==="community")), commN:R.filter(r=>r.kind==="community").length,
      talentFields:[...talentFields], talentCount,
      roles:R.filter(r=>r.kind==="role").length, leadRoles:R.filter(r=>r.kind==="role"&&/قائدة|فريق|مقدّمة|منظّمة|مصممة/.test(r.payload.role)).length,
      ideas:R.filter(r=>r.kind==="idea").length,
      improve: teach.map(r=>r.payload.improve).filter(Boolean).concat(posts.map(r=>r.payload.improve).filter(Boolean))
    };
  }
  { // أولياء الأمور: رأي واحد عن المبادرة عمومًا
    const par=resp.filter(r=>r.kind==="parent"&&r.payload);
    const parObs=par.filter(r=>{const o=r.payload.obs||[]; return o.length && !(o.length===1 && o[0]==="لم أتمكن من الملاحظة");});
    const v=par.map(r=>+r.payload.sat).filter(Boolean);
    Object.defineProperty(out,"_par",{enumerable:false,value:{n:par.length,obsN:parObs.length,pos:pct(parObs.length,parObs.length),
      satP:{n:v.length,pos:pct(v.filter(x=>x>=4).length,v.length),dist:[1,2,3,4,5].map(k=>v.filter(x=>x===k).length)}}});
  }
  return out;
}
function overall(A){
  // تجميع على مستوى الفصل للمؤشرات
  const ids = Object.keys(A); const m={};
  const wavg = (key, nkey) => { let s=0,n=0; ids.forEach(i=>{ if(A[i][key]!=null){ s+=A[i][key]*(A[i][nkey]||1); n+=(A[i][nkey]||1);} }); return n? {v:s/n, n} : null; };
  { const pm=wavg("preMean","nMatched"), po=wavg("postMean","nMatched"), ce=wavg("ceil","nMatched"), g=wavg("g","nG");
    if(pm && ce && ce.v>=50) m.gain={ceiling:true, v:null, n:pm.n, pre:pm.v, post:po?po.v:null, ceil:ce.v};
    else m.gain = g ? Object.assign(g,{pre:pm&&pm.v, post:po&&po.v}) : null; }
  m.expressed = wavg("expressed","classified");
  m.skills = wavg("skills","teacherN");
  m.values = wavg("values","teacherN");
  const PA=A._par; m.parents = PA&&PA.obsN?{v:PA.pos,n:PA.obsN}:null;
  const sv=new Set(); ids.forEach(i=>A[i].skillsClear.forEach(x=>sv.add(x))); m.skillvar = sv.size?{v:sv.size,n:ids.reduce((a,i)=>a+A[i].teacherN,0)}:null;
  const tf=new Set(); let tc=0; ids.forEach(i=>{A[i].talentFields.forEach(x=>tf.add(x)); tc+=A[i].talentCount;}); m.talents = (tc||tf.size)?{v:tc, fields:tf.size, n:ids.reduce((a,i)=>a+A[i].teacherN,0)}:null;
  const satAll = k => { let pos=0,n=0; ids.forEach(i=>{ const s=A[i][k]; if(s.n){ pos+=s.pos*s.n/100; n+=s.n; } }); return n?{v:pos/n*100,n}:null; };
  m.satS=satAll("satS"); m.satT=satAll("satT"); m.satP=PA&&PA.satP.n?{v:PA.satP.pos,n:PA.satP.n,dist:PA.satP.dist}:null; m.satC=satAll("satC");
  return m;
}
function mergeSat(k){ if(k==="satP"){ const o=S.published&&S.published.overall&&S.published.overall.satP; if(o&&o.dist) return {n:o.n,dist:o.dist,pos:o.v}; } const ev=(S.published&&S.published.events)||{}; const d=[0,0,0,0,0]; Object.values(ev).forEach(x=>x[k]&&x[k].dist.forEach((v,i)=>d[i]+=v)); const n=d.reduce((a,b)=>a+b,0); return {n,dist:d,pos:n?(d[3]+d[4])/n*100:null}; }
function publishedFor(id){ return S.published && S.published.events ? S.published.events[id] : null; }

function cell(v, unit, pending="بانتظار البيانات"){
  return v==null ? `<span class="pending">⏳ ${pending}</span>` : `<b class="val">${v}${unit||""}</b>`;
}
function satPanel(a){
  const rows=[["🎒 الطالبات",a&&a.satS],["👩‍🏫 المعلمات",a&&a.satT],["🏡 أولياء الأمور",a&&a.satP],["🌍 المجتمع",a&&a.satC]];
  return `<div class="satbox"><h3>😍 قياس الرضا</h3>${rows.map(([k,x])=>`<div class="satrow"><b>${k}</b>${x&&x.n?`<div class="sfaces">${FACES.map((f,i)=>`<span title="${f.t}">${f.e}<small>${AR(x.dist[i])}</small></span>`).join("")}</div><b class="val">${AR(Math.round(x.pos))}٪</b>`:`<span class="pending">⏳ بانتظار البيانات</span>`}</div>`).join("")}<p class="small">النسبة = «راضية» + «راضية جدًا» · المستهدف ٨٠٪</p></div>`;
}
function eventResultsBlock(id){
  const e=evById(id), t=track(e.track), a=publishedFor(id), r=S.records[id]||{};
  const n = x => x==null?null:AR(Math.round(x*10)/10);
  const g = a&&a.ceil!=null&&a.ceil>=50 ? `<span class="ceil">⚠️ لا يُقاس: ${AR(Math.round(a.ceil))}٪ نلن الدرجة الكاملة في القبلي</span>` : (a&&a.g!=null ? AR(a.g.toFixed(2)) : null);
  return `<div class="box hl" style="--c:${t.c}">
    <h3>📊 نتائج ${esc(t.name)} المجمّعة</h3>
    ${!a?`<p class="pending big">⏳ بانتظار البيانات</p>`:""}
    <div class="kpis">
      <div><small>متوسط القبلي</small>${cell(a&&a.preMean!=null?n(a.preMean):null,"٪")}</div>
      <div><small>متوسط البعدي</small>${cell(a&&a.postMean!=null?n(a.postMean):null,"٪")}</div>
      <div><small>مكسب التعلّم g</small>${cell(g)}<small class="tg">المستهدف ٠٫٣</small></div>
      <div><small>مستوى التعلّم التأمّلي</small>${cell(a&&a.expressed!=null?n(a.expressed):null,"٪")}<small class="tg">المستهدف ٦٠٪</small></div>
      <div><small>مؤشرات المهارات (واضح)</small>${cell(a&&a.skills!=null?n(a.skills):null,"٪")}</div>
      <div><small>مؤشرات القيم (واضح)</small>${cell(a&&a.values!=null?n(a.values):null,"٪")}</div>
    </div>
    ${satPanel(a)}
    ${a?`<p class="small">عدد الردود: قبلي ${AR(a.nPre)} · بعدي ${AR(a.nPost)} · متطابقة ${AR(a.nMatched)} · بطاقات ملاحظة ${AR(a.teacherN)}</p>`:""}
    <h4>🧾 سجل التنفيذ</h4>
    <div class="kpis">
      <div><small>الحضور</small>${cell(r.attendance?AR(r.attendance):null)}</div>
      <div><small>المشاركات</small>${cell(r.participants?AR(r.participants):null)}</div>
      <div><small>أدوار قيادية</small>${cell(r.leaders?AR(r.leaders):null)}</div>
      <div><small>مواهب ظهرت</small>${cell(r.talents?AR(r.talents):null)}</div>
    </div>
    ${r.source?`<p class="small">مصدر الأرقام: ${esc(r.source)}</p>`:""}
    ${e.summary?`<h4>📝 ماذا حدث؟</h4><p>${esc(e.summary)}</p>`:""}
    <h4>🔧 إجراء التحسين للخميس القادم</h4>${r.improvement?`<p>${esc(r.improvement)}</p>`:`<p class="pending">⏳ لم يُضف بعد</p>`}
  </div>`;
}

/* ================= بصمة الأثر ================= */
function mediaBox(){
  const L=window.MEDIA||[]; if(!L.length) return "";
  const nC=(S.quotes||[]).filter(q=>q.src==="community").length;
  return `<div class="box media"><h3>📰 الصدى المجتمعي والإعلامي</h3>
    <div class="mstats"><div><b>${AR(L.length)}</b><small>${L.length===1?"مقال صحفي":"مقالات صحفية"}</small></div><div><b>${AR(nC)}</b><small>رأيًا من المجتمع والجهات الشريكة</small></div></div>
    ${L.map(m=>{const e=evById(m.event); return `<a class="mcard" href="${esc(m.url)}" target="_blank" rel="noopener">
      <span class="mo">${esc(m.outlet)} · ${esc(m.date)}</span><b>${esc(m.title)}</b>
      <small>بقلم ${esc(m.writer)}${e?" · عن "+esc(track(e.track).name):""}</small><span class="mgo">اقرأ المقال ↗</span></a>`;}).join("")}
  </div>`;
}
function vImpact(){
  const P = S.published && S.published.overall || {};
  const M = S.impact || {};
  const n1 = v => AR(Math.round(v*10)/10);
  const auto = {
    gain: P.gain?(P.gain.ceiling?{v:`<span class="ceil">⚠️ لا يُقاس المكسب: ${AR(Math.round(P.gain.ceil))}٪ من الطالبات نلن الدرجة الكاملة في القبلي (اختبار سهل)<br><small>متوسط القبلي ${AR(Math.round(P.gain.pre))}٪ · البعدي ${AR(Math.round(P.gain.post))}٪</small></span>`,n:P.gain.n}:{v:AR(P.gain.v.toFixed(2)),n:P.gain.n}):null,
    expressed: P.expressed?{v:n1(P.expressed.v)+"٪",n:P.expressed.n}:null,
    skills: P.skills?{v:n1(P.skills.v)+"٪",n:P.skills.n}:null,
    values: P.values?{v:n1(P.values.v)+"٪",n:P.values.n}:null,
    parents: P.parents?{v:n1(P.parents.v)+"٪",n:P.parents.n}:null,
    skillvar: P.skillvar?{v:AR(P.skillvar.v)+" مهارات",n:P.skillvar.n}:null,
    talents: P.talents?{v:AR(P.talents.v)+" موهبة في "+AR(P.talents.fields)+" مجالات",n:P.talents.n}:null,
    satis: (P.satS||P.satT||P.satP)?{v:[["الطالبات",P.satS],["المعلمات",P.satT],["أولياء الأمور",P.satP]].map(([k,x])=>k+": "+(x?n1(x.v)+"٪":"⏳")).join(" · "), n:[P.satS,P.satT,P.satP].reduce((a,x)=>a+(x?x.n:0),0)}:null
  };
  const recs=Object.values(S.records); const sum=k=>recs.reduce((x,r)=>x+(+r[k]||0),0);
  if(sum("participants")&&sum("leaders")){ const den=Math.min(sum("participants"),CONFIG.totalStudents||1e9); auto.leaders={v:n1(sum("leaders")/den*100)+"٪", n:den}; }
  const oursDone=S.events.filter(e=>e.track==="ours"&&e.status==="منفّذة").length; if(oursDone) auto.ideas={v:AR(oursDone)+" فعالية",n:oursDone};
  if(!auto.talents && sum("talents")) auto.talents={v:AR(sum("talents"))+" موهبة", n:recs.length};
  // التنوع يُحسب من الفعاليات المنفّذة
  const byMonth={}; S.events.filter(e=>e.status==="منفّذة").forEach(e=>{const k=e.iso.slice(0,7); (byMonth[k]=byMonth[k]||new Set()).add(e.track);});
  const months=Object.entries(byMonth);
  if(months.length) auto.diversity={v:months.map(([k,s])=>AR(s.size)+" نوع ("+AR(k.slice(5))+"/"+AR(k.slice(0,4))+")").join(" · "), n:months.length};
  const domains=[...new Set(INDICATORS.map(i=>i.dom))];
  const domIc={"الحضور":"🏫","المشاركة":"🙋‍♀️","المعرفة":"🧠","المهارات":"🛠️","القيم":"💎","المواهب":"🌟","القيادة":"👑","الانتماء":"❤️","الرضا":"😍"};
  return `<section class="wrap page">${back("#/","الرئيسية")}
    ${banner("بصمة الأثر","نتائج المبادرة مجمّعة دون بيانات فردية.")}
    <div class="baseline">${(S.impact.belong&&S.impact.belong.baseline)?`✅ القياس القبلي للفصل متاح`:`⏳ بانتظار بيانات القياس القبلي`}</div>
    ${satPanel(S.published?{satS:mergeSat("satS"),satT:mergeSat("satT"),satP:mergeSat("satP"),satC:mergeSat("satC")}:null)}
    ${mediaBox()}
    ${domains.map(d=>`<h3 class="domh">${domIc[d]||"•"} ${d}</h3><div class="inds">${INDICATORS.filter(i=>i.dom===d).map(i=>{
      const man=M[i.id]||{}; const a=auto[i.id];
      let val=null, n=null, period=man.period||"الفصل الأول ١٤٤٨هـ";
      if(man.value){ val=esc(man.value); n=man.n||null; } else if(a){ val=a.v; n=a.n; }
      let diff="";
      if(man.baseline && man.value && !isNaN(parseFloat(man.baseline)) && !isNaN(parseFloat(man.value))){
        const b=parseFloat(man.baseline), v=parseFloat(man.value);
        diff = i.id==="absence" && b ? `<small class="diff">التغيّر النسبي: ${AR(((v-b)/b*100).toFixed(1))}٪</small>` : `<small class="diff">الفرق: ${AR((v-b).toFixed(1))} نقطة</small>`;
      }
      return `<div class="ind"><div class="ih"><b>${i.n}</b><span class="tgt">🎯 ${i.tgt}</span></div>
        <div class="iv">${cell(val)}</div>${diff}
        <div class="im"><span>📂 ${i.src}</span><span>🗓️ ${esc(period)}</span><span>👥 ${n!=null?"الردود: "+AR(n):"الردود: —"}</span></div>
        </div>`;}).join("")}</div>`).join("")}
    <div class="box"><h3>🌱 الأثر النوعي وإجراء التحسين</h3>
      ${S.events.filter(e=>e.status==="منفّذة").map(e=>{const r=S.records[e.id]||{}; return `<p><b>${esc(track(e.track).name)}:</b> ${e.summary?esc(e.summary):'<span class="pending">⏳ بانتظار الملخص</span>'}<br><b>إجراء التحسين:</b> ${r.improvement?esc(r.improvement):'<span class="pending">⏳ لم يُضف بعد</span>'}</p>`}).join("")||'<p class="pending">⏳ بانتظار البيانات</p>'}
    </div>
    ${S.published?`<p class="small">آخر نشر للنتائج: ${new Date(S.published.at).toLocaleString("ar-SA")}</p>`:""}
  </section>`;
}

/* ================= الشواهد وعن المبادرة ================= */
function vEvidence(){
  const evs=S.events.filter(e=>e.status==="منفّذة").sort((a,b)=>a.iso<b.iso?1:-1);
  return `<section class="wrap page">${back("#/","الرئيسية")}${banner("معرض الخميسات","ماذا حدث في كل خميس؟ شاهدوا الشواهد والتقارير وشاركونا رأيكم.")}
    ${evs.length?`<div class="galist">${evs.map(e=>galCard(e)).join("")}</div>`:`<div class="empty">⏳ تُعرض الفعاليات هنا بعد تنفيذها.</div>`}
  </section>`;
}
function galCard(e, full){
  const t=track(e.track), L=S.links[e.id]||{}, r=S.records[e.id]||{}, a=publishedFor(e.id);
  const satAll = a ? (()=>{ let d=[0,0,0,0,0]; ["satS","satT","satP","satC"].forEach(k=>a[k]&&a[k].dist&&a[k].dist.forEach((v,i)=>d[i]+=v)); const n=d.reduce((x,y)=>x+y,0); return n?Math.round((d[3]+d[4])/n*100):null; })() : null;
  const stats=[[r.participants,"مشاركة"],[r.leaders,"دور قيادي"],[r.talents,"موهبة"],[satAll!=null?satAll+"٪":null,"رضا"]].filter(x=>x[0]);
  return `<article class="gcard" style="--c:${t.c}">
    <div class="ghead"><span class="evic">${t.ic}</span><div><h2>${esc(e.title)}</h2><div class="meta">📅 ${esc(e.date)} · 🎓 ${esc(e.stage)}</div></div></div>
    ${e.poster?`<a href="${esc(e.poster)}" target="_blank" rel="noopener"><img class="poster" src="${esc(e.poster)}" alt="ملصق الفعالية" loading="lazy"></a>`:""}
    <p class="ggoal"><b>🎯 الهدف:</b> ${esc(e.goal)}</p>
    ${e.summary?`<div class="gsum"><b>📝 ماذا حدث؟</b><p>${esc(e.summary)}</p></div>`:`<p class="pending">⏳ ملخص الفعالية قيد الإعداد</p>`}
    ${stats.length?`<div class="gstats">${stats.map(([v,l])=>`<div><b>${typeof v==="number"||/^\d+$/.test(v)?AR(v):AR(v)}</b><small>${l}</small></div>`).join("")}</div>`:""}
    <div class="acts">
      ${L.padlet?linkBtn(L.padlet,"📸 صور وشواهد الفعالية","btn hot"):`<span class="pending">📸 الشواهد قيد الإضافة</span>`}
      ${(S.reports||{})[e.id]?((S.reports[e.id].url)?`<a class="btn ghost" href="${esc(S.reports[e.id].url)}" target="_blank" rel="noopener">📄 تقرير الفعالية</a>`+(window.MEDIA||[]).filter(m=>m.event===e.id).map(m=>`<a class="btn ghost" href="${esc(m.img||m.url)}" target="_blank" rel="noopener">📰 رأي الإعلام في المبادرة</a>`).join(""):`<button class="btn ghost" data-act="open-report" data-id="${e.id}">📄 تقرير الفعالية</button>`):`<span class="pending">📄 التقرير قيد الإعداد</span>`}
    </div>
    ${full?"":`<a class="gopin" href="#/opinion" data-act="pick-ev-go" data-id="${e.id}">💬 شاركونا رأيكم في هذا الخميس ←</a>`}
  </article>`;
}
function vOpinion(){
  const e=evById(currentEventId());
  if(!e||e.status!=="منفّذة") { location.hash="#/evidence"; return ""; }
  const done=KV.get("kh2_done_community_"+e.id);
  const roles=["زائرة للفعالية","ضيفة أو مقدّمة","جهة شريكة","من المجتمع المحلي","غير ذلك"];
  return `<section class="wrap page">${back("#/evidence","معرض الخميسات")}
    ${galCard(e,true)}
    ${done?`<div class="stepbox ok"><span class="sn">✓</span><div class="sb"><h3>شكرًا لكم 🌷</h3><p class="donemsg">وصل رأيكم في هذا الخميس، وسيساعدنا على تطوير الخميسات القادمة.</p></div></div>`:`
    <form class="box" data-form="community"><h3>💬 شاركونا رأيكم في هذا الخميس</h3>
      <b class="lbl">صفتكم</b>
      <div class="chips">${roles.map(r=>`<label class="pill"><input type="radio" name="role" value="${r}" required><span>${r}</span></label>`).join("")}</div>
      <div class="satbox"><h3>😍 قياس الرضا</h3><p class="qt">ما مدى رضاكم عن هذه الفعالية؟</p>${facesInput("sat").replace(/راضية/g,"راضٍ")}</div>
      <label>رأيكم أو اقتراحكم<textarea name="note" rows="3" maxlength="500" required placeholder="ما الذي أعجبكم؟ وما الذي تقترحونه؟"></textarea></label>
      <label>الاسم (اختياري)<input name="who" maxlength="50"></label>
      <label>الجهة<input name="org" maxlength="60" required></label>
      <button class="btn hot big">إرسال الرأي</button>
    </form>`}
  </section>`;
}
function vAbout(){
  return `<section class="wrap page">${back("#/","الرئيسية")}${banner("عن المبادرة","الفكرة والرؤية والرسالة وطريقة القياس.")}
  <div class="vm"><div class="vmc"><h3>الرؤية</h3><p>خميسٌ تنتظره كل طالبة؛ تتعلّم فيه وتقود وتُبدع، وتكتشف موهبتها في مدرسة جاذبة.</p></div><div class="vmc c2"><h3>الرسالة</h3><p>فعاليات أسبوعية متنوعة تصنعها الطالبات بإشراف المعلمات وشراكة الأسرة، تنمّي المهارات والقيم والمواهب والقيادة، ونقيس أثرها لنطوّرها باستمرار.</p></div></div>
  <div class="vals">${["المشاركة","الإبداع","الانتماء","الاحترام","المسؤولية"].map(v=>`<span>${v}</span>`).join("")}</div>
  <div class="box"><h3>الفكرة</h3><p>«خميسنا أحلى» مبادرة مدرسية ممتدة تخصّص يوم الخميس لفعاليات متنوعة تجمع التعلّم والمتعة والمشاركة، وتمنح طالبات المرحلتين المتوسطة والثانوية دورًا في اقتراح الفعاليات واختيارها والتخطيط لها وتنظيمها وتقديمها وتوثيقها.</p></div>
  <div class="box"><h3>📏 كيف نقيس الأثر؟</h3>
    <div class="mgrid">
      <div><span>🧠</span><b>المعرفة</b><small>اختبار قبلي وبعدي لكل خميس.</small></div>
      <div><span>✍️</span><b>مستوى التعلّم التأمّلي</b><small>سؤالان كتابيان: «كنتُ أظن… والآن…» ومعلومة أو مهارة محددة.</small></div>
      <div><span>🛠️</span><b>المهارات والقيم</b><small>بطاقة ملاحظة المعلمة لكل فصل.</small></div>
      <div><span>🏡</span><b>الأسرة</b><small>ما لاحظه ولي الأمر في المنزل، مع خيار «لم أتمكن من الملاحظة».</small></div>
      <div><span>😍</span><b>الرضا</b><small>خمسة وجوه تعبيرية لكل فئة.</small></div>
      <div><span>🧾</span><b>السجلات</b><small>الحضور والمشاركة والأدوار والمواهب، مع مصدر كل رقم.</small></div>
    </div></div>
  <div class="box"><h3>🧰 الأدوات الرقمية</h3>
    <table class="tbl">
      <tr><td><b>Excel</b></td><td>تصدير الردود والنتائج من لوحة الفريق.</td></tr>
      <tr><td><b>Copilot</b></td><td>للفريق والمعلمات فقط: مقارنة القبلي بالبعدي وتصنيف الإجابات الكتابية.</td></tr>
      <tr><td><b>Padlet</b></td><td>إعلان كل خميس وصوره وشواهده.</td></tr>
      <tr><td><b>منصة مدرستي</b></td><td>نشر إعلان الفعالية ورابطها فقط.</td></tr>
    </table></div>
  <div class="box"><h3>🔐 الخصوصية</h3><ul class="ticks"><li>لا أسماء: كل طالبة برمز (الفصل + رقم الكشف + أول حرفين من الاسم).</li><li>يُعرض للزوار النتائج المجمّعة فقط.</li><li>بطاقة الملاحظة لكل فصل لا لكل طالبة.</li><li>الردود الفردية لا يطّلع عليها إلا فريق المبادرة عبر الرقم السري.</li></ul></div>
  </section>`;
}

/* ================= لوحة الفريق ================= */
let teamTab = "before";
const hint = t => `<small class="hint">${t}</small>`;
function vTeam(){
  if(!STORE.isAdmin()) return `<section class="wrap page">${back("#/","الرئيسية")}${banner("فريق المبادرة","لوحة التحكم · الدخول بالرقم السري")}
    <form class="box login" data-form="login"><h3>🔑 أدخلي الرقم السري</h3><input name="pin" type="password" inputmode="numeric" autocomplete="current-password" required placeholder="••••"><button class="btn hot">دخول</button>
    <p class="small">${STORE.shared?"🟢 يُتحقق من الرقم على الخادم.":"🟡 وضع المعاينة: التحقق على هذا الجهاز."}</p></form></section>`;
  const tabs=[["guide","📘 دليل الفريق"],["before","١. قبل الخميس"],["after","٢. بعد الخميس"],["answers","📊 الإجابات"],["extra","إضافي"]];
  const q = new URLSearchParams((location.hash.split("?")[1]||"")); if(q.get("tab")) teamTab=q.get("tab");
  if(!["guide","before","after","answers","extra"].includes(teamTab)) teamTab="before";
  return `<section class="wrap page">${back("#/","الرئيسية")}
    ${banner("لوحة فريق المبادرة","مهمتان لكل خميس: قبله وبعده")}
    <div class="teamhead"><button class="btn ghost sm" data-act="logout">خروج</button></div>
    <div class="tabs">${tabs.map(([k,l])=>`<button class="tab ${k===teamTab?"on":""}" data-act="tab" data-tab="${k}">${l}</button>`).join("")}</div>
    <div class="tabbody">${({guide:tGuide,before:tBefore,after:tAfter,answers:tAnswers,extra:tExtra})[teamTab]()}</div>
  </section>`;
}

function tGuide(){
  const sec=(n,t,items,start)=>`<div class="box gsec"><h3><span class="gn">${n}</span> ${t}</h3><ol start="${start}">${items.map(x=>`<li>${x}</li>`).join("")}</ol></div>`;
  return `<div class="guide"><b>دليل فريق المبادرة</b><br>خطوات المعلمة المسؤولة عن الخميس، من التخطيط حتى نشر النتائج.</div>
  ${sec("١","قبل الخميس",[
    "ادخلي الموقع ← القائمة ☰ ← <b>«فريق المبادرة»</b> ← اكتبي الرقم السري.",
    "تبويب <b>«١. قبل الخميس»</b> ← افتحي الفعالية أو اضغطي <b>«＋ إضافة فعالية جديدة»</b>.",
    "اكتبي <b>العنوان والموعد والمرحلة والهدف</b> والمطلوب من كل فئة.",
    "ضعي <b>رابط Padlet</b>، واجعلي الحالة <b>«مجدولة»</b> ← <b>حفظ</b>.",
    "أرسلي <b>أسئلة القبلي والبعدي</b> للقائدة قبل الموعد بأسبوع.",
    "ذكّري الطالبات بـ<b>الاختبار القبلي</b> و<b>«سجّلي دورك»</b>."],1)}
  ${sec("٢","يوم الخميس",[
    "نفّذي الفعالية، ووثّقي بالصور في <b>Padlet</b> (دون وجوه الطالبات).",
    "ذكّري معلمات الفصول بـ<b>بطاقة الملاحظة</b> (بطاقة لكل فصل).",
    "سجّلي في ورقة: <b>القائدات والمنظّمات وصاحبات المواهب</b>."],7)}
  ${sec("٣","بعد الخميس مباشرة",[
    "غيّري الحالة إلى <b>«منفّذة»</b> ← حفظ، فيُفتح <b>الاختبار البعدي</b>.",
    "ذكّري الطالبات بـ<b>البعدي وقياس الرضا</b>، وأولياء الأمور بنموذجهم."],10)}
  ${sec("٤","توثيق النتائج",[
    "تبويب <b>«٢. بعد الخميس»</b>: اكتبي <b>الحضور</b>، وراجعي <b>المشاركات</b> المقترحة.",
    "اكتبي <b>الأدوار القيادية</b> و<b>المواهب</b> و<b>مصدر الأرقام</b>.",
    "اكتبي <b>«ماذا حدث؟»</b> و<b>إجراء التحسين</b> ← <b>حفظ</b>.",
    "ارفعي <b>تقرير الفعالية PDF</b> (نسخة دون الختم والتوقيع).",
    "تبويب <b>«📊 الإجابات»</b> ← اختاري الخميس، وصنّفي الإجابات: <b>عميق / محدد / عام</b>.",
    "اضغطي <b>«احسبي وانشري النتائج»</b> ← نزّلي <b>تقرير Excel</b>."],12)}
  <div class="box gsec"><h3><span class="gn">🏅</span> اختياري · التحفيز</h3><p>تبويب «إضافي»: ارصدي <b>نقاط الفصول</b>، وامنحي <b>الشارات</b> برمز الطالبة، واكتبي <b>موهبة الخميس</b> دون اسم كامل.</p></div>
  <div class="box warnbox"><h3>⚠️ تنبيهات مهمة</h3><ul class="ticks"><li>لا تُكتب أسماء الطالبات في الموقع، الرموز فقط.</li><li>لا يُعطى الرقم السري لأي طالبة.</li><li>الصور والتقارير تظهر للجميع في «معرض الخميسات»: بلا وجوه، وبلا ختم وتوقيع.</li></ul></div>`;
}
function guideBox(title, steps){ return `<div class="guide"><b>${title}</b><ol>${steps.map(x=>`<li>${x}</li>`).join("")}</ol></div>`; }
function tBefore(){
  return guideBox("المطلوب قبل كل خميس (مرة واحدة لكل فعالية):",[
    "اختاري الفعالية أو أضيفي فعالية جديدة.",
    "اكتبي العنوان والموعد، واجعلي الحالة «مجدولة» ليظهر الخميس للطالبات.",
    "اكتبي الهدف وما المطلوب من كل فئة في سطر أو سطرين.",
    "ضعي رابط لوحة Padlet التي فيها إعلان الفعالية، ثم اضغطي «حفظ»."])
  + S.events.map((e,i)=>evForm(e,i)).join("")
  + `<button class="btn" data-act="add-ev">＋ إضافة فعالية جديدة</button>`;
}
function evForm(e,i){
  const L=S.links[e.id]||{};
  return `<details class="box evedit" ${i===S.events.length-1&&e.status==="مسودة"?"open":""}><summary>${track(e.track).ic} <b>${esc(e.title)}</b> ${statusChip(e.status)}</summary>
  <form data-form="ev" data-i="${i}">
    <div class="row2">
      <label>عنوان الفعالية<input name="title" value="${esc(e.title)}" required>${hint("يظهر للطالبات والمعلمات وأولياء الأمور.")}</label>
      <label>نوع الخميس<select name="track">${TRACKS.map(t=>`<option value="${t.id}" ${t.id===e.track?"selected":""}>${t.name}</option>`).join("")}</select>${hint("يحدد البطاقة التي تظهر فيها الفعالية في الرئيسية.")}</label>
      <label>الحالة<select name="status">${["مسودة","مجدولة","منفّذة"].map(s=>`<option ${s===e.status?"selected":""}>${s}</option>`).join("")}</select>${hint("مسودة: لا تظهر للزوار · مجدولة: قبل الموعد · منفّذة: بعد التنفيذ.")}</label>
      <label>المرحلة المستهدفة<select name="stage">${["جميع طالبات المدرسة","المتوسطة","الثانوية"].map(s=>`<option ${s===e.stage?"selected":""}>${s}</option>`).join("")}</select></label>
      <label>الموعد كما يُكتب<input name="date" value="${esc(e.date)}" placeholder="الخميس ٩ / ٦ / ١٤٤٨هـ">${hint("النص الذي يظهر في الموقع.")}</label>
      <label>تاريخ الفعالية من التقويم<input type="date" name="iso" value="${esc(e.iso)}">${hint("يستخدمه الموقع للعدّ التنازلي فقط.")}</label>
    </div>
    <label>الهدف<textarea name="goal" rows="2">${esc(e.goal)}</textarea>${hint("جملة واحدة: ماذا نريد أن تتعلم الطالبة أو تمارس؟")}</label>
    <label>المطلوب من الطالبات<textarea name="t_students" rows="2">${esc(e.tasks.students)}</textarea>${hint("يظهر للطالبة في «خميس هذا الأسبوع».")}</label>
    <label>المطلوب من المعلمات<textarea name="t_teachers" rows="2">${esc(e.tasks.teachers)}</textarea>${hint("يظهر للمعلمة في «دليل التنفيذ».")}</label>
    <label>المطلوب من أولياء الأمور<textarea name="t_parents" rows="2">${esc(e.tasks.parents)}</textarea>${hint("يظهر في «كيف تدعمون ابنتكم؟».")}</label>
    <label>رابط لوحة Padlet للفعالية<input name="padlet" type="url" dir="ltr" value="${esc(L.padlet||"")}" placeholder="https://padlet.com/...">${hint("انسخيه من زر «مشاركة» في Padlet. تجد فيه الطالبات إعلان الفعالية، ثم صورها بعد التنفيذ.")}</label>
    ${QUESTIONS[e.id]?`<p class="small">✅ الاختبار القبلي والبعدي جاهزان لهذه الفعالية.</p>`:`<p class="small warn">⚠️ لا توجد أسئلة قبلي/بعدي لهذه الفعالية بعد — اطلبيها من Claude لتُضاف.</p>`}
    <button class="btn">حفظ</button>
  </form></details>`;
}
function autoCounts(id){
  if(!RESP) return null;
  const R=RESP.filter(r=>r.event_id===id && r.payload && r.payload.code);
  const part=new Set(R.filter(r=>r.kind==="role"||r.kind==="post").map(r=>r.payload.code));
  const lead=new Set(R.filter(r=>r.kind==="role"&&/قائدة|فريق|مقدّمة|منظّمة|مصممة/.test(r.payload.role||"")).map(r=>r.payload.code));
  return {part:part.size, lead:lead.size};
}
function tAfter(){
  return guideBox("المطلوب بعد كل خميس:",[
    "اكتبي عدد الحاضرات من كشف الحضور، وعدد الأدوار القيادية بعد التحقق. عدد المشاركات يقترحه الموقع، وعدّليه إن اختلف عن الواقع.",
    "اكتبي ملخصًا قصيرًا لما حدث، وإجراءً واحدًا لتحسين الخميس القادم.",
    "غيّري حالة الفعالية إلى «منفّذة» (من تبويب «قبل الخميس»).",
    "اضغطي «احسبي وانشري النتائج» في الأسفل؛ يحسب الموقع الاختبارات والرضا والملاحظات وحده.",
    "ارفعي <b>تقرير الفعالية</b> الذي أعددتموه (PDF) من خانة «رفع تقرير الفعالية»، فيظهر في «معرض الخميسات»."])
  + S.events.filter(e=>e.status!=="مسودة").map(e=>{const r=S.records[e.id]||{}; const ac=autoCounts(e.id);
    const pv = r.participants!==undefined && r.participants!=="" ? r.participants : (ac&&ac.part?ac.part:"");
    const lv = r.leaders||"";
    const sug = (n,what) => ac ? `<small class="auto">🤖 عدّ الموقع: <b>${AR(n)}</b> ${what}${n?" — عدّليه إن اختلف عن الواقع.":""}</small>` : `<small class="auto">جارٍ العدّ…</small>`;
    return `<form class="box" data-form="rec" data-id="${e.id}"><h4>${track(e.track).ic} ${esc(e.title)} ${statusChip(e.status)}</h4>
    <div class="row2">
      <label>عدد الحاضرات يوم الفعالية<input type="number" min="0" name="attendance" value="${esc(r.attendance||"")}">${hint("من كشف الحضور الرسمي.")}</label>
      <label>عدد المشاركات<input type="number" min="0" name="participants" value="${esc(pv)}">${sug(ac?ac.part:0,"طالبة سجّلت دورها أو أجابت عن البعدي (كل طالبة مرة واحدة)")}${hint("أضيفي من شاركت ولم تدخل الموقع.")}</label>
      <label>عدد من تولّين دورًا قياديًا<input type="number" min="0" name="leaders" value="${esc(lv)}">${hint("يكتبه الفريق بعد التحقق من الواقع: تخطيط أو تنظيم أو تقديم.")}</label>
      <label>عدد المواهب التي ظهرت<input type="number" min="0" name="talents" value="${esc(r.talents||"")}">${hint("مثل الإلقاء والرسم والتصميم والطبخ.")}</label>
    </div>
    <label>مصدر الأرقام<input name="source" value="${esc(r.source||"")}" placeholder="كشف الحضور + سجل الفريق">${hint("من أين أخذتِ الأرقام؟ يظهر بجانبها في النتائج.")}</label>
    <label>ماذا حدث؟ (ملخص قصير)<textarea name="summary" rows="3">${esc(e.summary||"")}</textarea>${hint("ثلاثة أسطر: ماذا نُفّذ، وما الذي لفت انتباهكن. يظهر للجميع.")}</label>
    <div class="upbox"><b class="lbl">📄 رفع تقرير الفعالية (PDF)</b>
      ${(S.reports||{})[e.id]?`<p class="small">✅ مرفوع: <b>${esc(S.reports[e.id].name)}</b> <button type="button" class="btn ghost sm" data-act="open-report" data-id="${e.id}">عرض</button> <button type="button" class="btn ghost sm" data-act="del-report" data-id="${e.id}">حذف</button></p>`:""}
      <input type="file" accept="application/pdf" data-act="up-report" data-id="${e.id}">
      ${hint("ارفعي التقرير الذي أعددتموه للإدارة بصيغة PDF (حتى ٨ ميجابايت). يظهر في «معرض الخميسات» لأي زائر: تأكدي أنه بلا أسماء طالبات ولا صور وجوه، ويُفضّل نسخة دون الختم والتوقيع. رفع ملف جديد يستبدل القديم.")}</div>
    <label>إجراء التحسين للخميس القادم<textarea name="improvement" rows="2">${esc(r.improvement||"")}</textarea>${hint("إجراء واحد واضح، مثل: زيادة وقت الأركان ١٠ دقائق.")}</label>
    <button class="btn">حفظ</button></form>`}).join("")
  + `<div class="box hl"><h4>📊 تقرير Excel الشامل</h4>${hint("ملف Excel فيه ست أوراق: نتائج الخميسات، والمؤشرات الخمسة عشر، والإجابات الكتابية، وبطاقات المعلمات، ونقاط الفصول، وكل الردود. احفظيه في OneDrive أو Teams، وافتحيه مع Copilot للتحليل.")}<button class="btn hot" data-act="exp-xlsx">⬇️ تنزيل تقرير Excel</button></div>`
  + `<div class="box hl"><h4>📤 احسبي وانشري النتائج</h4>${hint("يحسب من ردود الطالبات والمعلمات وأولياء الأمور: الاختبارات والرضا والمهارات والقيم، وينشرها مجمّعة في «بصمة الأثر» دون أسماء. اضغطيه بعد كل خميس، ويمكن تكراره.")}<button class="btn hot" data-act="publish">احسبي وانشري النتائج</button></div>`;
}
function tExtra(){
  const classes=[].concat(...Object.values(CONFIG.classes));
  const M=S.impact||{};
  const manual=[["absence","غياب الخميس","متوسط نسبة الغياب أيام الخميس من نظام نور. اكتبي قبل المبادرة في «خط الأساس» وأثناءها في «القيمة»."],["monthly","المشاركة الشهرية","نسبة الطالبات اللاتي شاركن مرة على الأقل في الشهر."],["sustain","استدامة المشاركة","نسبة من شاركن في خميسين أو أكثر."],["belong","الحماس والانتماء","نسبة «دائمًا/غالبًا» في الاستبانة القبلية (خط الأساس) والبعدية (القيمة)."]];
  let html = `<p class="small">هذه الأقسام ليست مطلوبة كل خميس؛ استخدميها عند الحاجة.</p>`;
  html += `<details class="box"><summary><b>🏅 نقاط الفصول والشارات</b> ${hint("عند الرغبة في تحفيز الفصول")}</summary>
    <form data-form="points"><div class="row2">
      <label>الفصل<select name="cls">${classes.map(c=>`<option>${c}</option>`).join("")}</select></label>
      <label>السبب<select name="reason">${POINTS.map(p=>`<option value="${p.k}">${p.t} (+${p.p})</option>`).join("")}</select></label>
      <label>العدد<input type="number" name="count" min="1" value="1">${hint("مثال: ٥ طالبات شاركن ← اكتبي ٥.")}</label></div><button class="btn">رصد النقاط</button></form>
    <p class="small">الرصيد: ${Object.keys(S.board).length?Object.entries(S.board).sort((a,b)=>b[1]-a[1]).map(([c,p])=>`<span class="tag">${esc(c)}: ${AR(p)}</span>`).join(" "):"لا نقاط بعد."}</p>
    <form data-form="badge-give"><div class="row2">
      <label>رمز الطالبة<input name="code" required placeholder="٢م-٥-فا">${hint("تجدينه في ردودها أو تسألينها عنه.")}</label>
      <label>الشارة<select name="badge">${BADGES.map(b=>`<option>${b.k}</option>`).join("")}</select></label></div><button class="btn">منح الشارة</button></form></details>`;
  html += `<details class="box"><summary><b>🌍 آراء المجتمع</b> ${hint("من «معرض الخميسات»")}</summary>${RESP?(RESP.filter(r=>r.kind==="community").map(r=>`<div class="witem"><small>${esc((evById(r.event_id)||{}).title||"")} · ${esc(r.payload.role||"")} · ${["","😞","🙁","😐","🙂","😍"][+r.payload.sat]||""}${r.payload.who?" · "+esc(r.payload.who):""}</small><p>${esc(r.payload.note||"")}</p>${r.payload.note?`<div class="chips">${quoteBtn(r,"community")}</div>`:""}</div>`).join("")||'<p class="small">لا توجد آراء بعد.</p>'):'<p class="small">جارٍ التحميل…</p>'}</details>`;
  html += `<details class="box"><summary><b>📈 مؤشرات آخر الفصل</b> ${hint("تُعبّأ مرة واحدة في نهاية الفصل")}</summary><form data-form="impact">
    ${manual.map(([id,n,h])=>{const m=M[id]||{};return `<fieldset class="mi"><legend>${n}</legend>${hint(h)}<div class="row2">
      <label>خط الأساس (قبل)<input name="${id}_baseline" value="${esc(m.baseline||"")}"></label>
      <label>القيمة المحققة<input name="${id}_value" value="${esc(m.value||"")}"></label></div></fieldset>`}).join("")}
    <button class="btn">حفظ المؤشرات</button></form></details>`;
  html += `<details class="box"><summary><b>📋 استبانة المبادرة (Microsoft Forms)</b> ${hint("القبلية والبعدية للفصل — تظهر للطالبات في صفحتهن")}</summary>
    <form data-form="forms">${hint("انسخي رابط النموذج من Forms: زر «جمع الردود» ثم «نسخ الرابط». اتركي البعدية فارغة إلى نهاية الفصل.")}
    <label>رابط الاستبانة القبلية<input name="termPre" type="url" dir="ltr" value="${esc(S.general.termPre||"")}" placeholder="https://forms.office.com/..."></label>
    <label>رابط الاستبانة البعدية<input name="termPost" type="url" dir="ltr" value="${esc(S.general.termPost||"")}" placeholder="https://forms.office.com/..."></label>
    <button class="btn">حفظ</button></form></details>`;
  html += `<details class="box"><summary><b>📣 لوحة الطالبات: فكرة الشهر وموهبة الخميس</b> ${hint("تظهر للطالبات في «إنجازاتي وشاراتي ونقاط فصلي»")}</summary>
    <form data-form="hilite">${hint("اكتبي دون أسماء كاملة، مثل: «خميس الألعاب الذهنية — فكرة طالبة من ٢م».")}
    <label>فكرة الشهر<input name="idea" value="${esc((S.highlights||{}).idea||"")}" maxlength="120"></label>
    <label>موهبة الخميس<input name="talent" value="${esc((S.highlights||{}).talent||"")}" maxlength="120" placeholder="مثال: الإلقاء — طالبة من ٣م في خميس الثقافات"></label>
    <button class="btn">حفظ</button></form></details>`;
  html += `<details class="box"><summary><b>🔐 رموز دخول المعلمات وأولياء الأمور</b> ${hint("تمنع الطالبات من دخول صفحتي المعلمات وأولياء الأمور")}</summary>
    <form data-form="access">${hint("أرسلي رمز المعلمات في مجموعة المعلمات، ورمز أولياء الأمور في رسالة المدرسة لهم. إذا انتشر رمز بين الطالبات غيّريه هنا، فيُطلب الرمز الجديد من الجميع.")}
    <div class="row2"><label>رمز المعلمات الجديد<input name="t" inputmode="numeric" minlength="4" placeholder="اتركيه فارغًا إن لم تغيّريه"></label>
    <label>رمز أولياء الأمور الجديد<input name="p" inputmode="numeric" minlength="4" placeholder="اتركيه فارغًا إن لم تغيّريه"></label></div>
    <button class="btn">حفظ الرموز</button></form></details>`;
  html += `<details class="box"><summary><b>⬇️ التصدير والرقم السري</b></summary><div class="acts">
    <button class="btn" data-act="exp-csv">تصدير الردود إلى Excel</button><button class="btn ghost" data-act="print-report">تقرير للطباعة PDF</button></div>
    <form data-form="pin"><label>رقم سري جديد<input name="pin" type="password" minlength="4" required inputmode="numeric"></label><button class="btn">تغيير الرقم السري</button></form></details>`;
  return html;
}


/* ===== التصنيف التلقائي للإجابات الكتابية (يمكن للفريق تعديله) ===== */
function autoClass(t){
  const x=String(t||"").replace(/[ً-ْـ]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").trim();
  const w=x.split(/\s+/).filter(Boolean).length;
  if(!w) return null;
  if(/كنت\s*(اظن|اعتقد|احسب|افكر|اتوقع|اشوف)|ادركت|اصبحت\s*ادرك|اكتشفت|(غيرت|تغيرت)\s*(نظرتي|رايي|فكرتي)|فهمت\s*ان|صرت\s*اعرف|ما\s*كنت\s*اعرف/.test(x)) return "عميق";
  if(/(لان|بسبب|لذلك|حتي)\s/.test(x) && w>=8) return "عميق";
  if(w<=3 || /^(لا\s*شي|ما\s*تعلمت|لا\s*اعرف|لا\s*يوجد|لايوجد|ماادري|ما\s*ادري)/.test(x)) return "عام";
  if(w<=6 && /(استمتعت|ممتع|حلو|جميل|رائع|مفيد|كان\s*يوم|الفعاليه\s*حلوه)/.test(x)) return "عام";
  return "محدد";
}
function clsOf(r,k){ const c=(S.classify||{})[r.ts+"|"+k]; return c||autoClass(r.payload&&r.payload[k]); }
/* ===== إجابات الطالبات: كل خميس وحده ===== */
const EN=t=>String(t).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
function codeKey(c){ const m=String(c).split("-"); return [m[0]||"", +EN(m[1]||0)||0]; }
function tAnswers(){
  if(!RESP) return `<p class="small">جارٍ التحميل…</p>`;
  const cls=S.classify||{}; const FACE=["","😞","🙁","😐","🙂","😍"]; const FL=["","غير راضية جدًا","غير راضية","محايدة","راضية","راضية جدًا"];
  const evs=S.events.filter(e=>RESP.some(r=>r.event_id===e.id && ["pre","post","role","idea","teacher","practice"].includes(r.kind)));
  const PR=RESP.filter(r=>r.kind==="parent"&&r.payload);
  return hint("اضغطي على الخميس لتظهر إجاباته: الطالبات (القبلي والبعدي، والرضا، والإجابات الكتابية) ثم بطاقات ملاحظة المعلمات. ورأي أولياء الأمور في المبادرة كلها في آخر الصفحة.") + (evs.length?"":`<div class="empty">لا توجد إجابات للطالبات بعد.</div>`) + evs.map((e,i)=>{
    const R=RESP.filter(r=>r.event_id===e.id && r.payload && r.payload.code);
    const TR=RESP.filter(r=>r.event_id===e.id && r.kind==="teacher" && r.payload);
    const NQ=Math.max(1,(((QUESTIONS[e.id]||{}).pre)||[1,1,1,1,1]).length-(((QUESTIONS[e.id]||{}).drop)||[]).length); const OF=" من "+AR(NQ);
    const by={}; const g=c=>by[c]||(by[c]={});
    R.forEach(r=>{ const p=r.payload, x=g(p.code);
      if(r.kind==="pre"||r.kind==="post"){ const sc=p.score!=null?p.score:score(r.kind,e.id,p); if(sc!=null) x[r.kind]=Math.round(sc*NQ/100); }
      if(r.kind==="post"){ x.sat=+p.sat||0; }
      if(r.kind==="role"&&p.role) x.role=p.role; });
    const codes=Object.keys(by).sort((a,b)=>{const A=codeKey(a),B=codeKey(b);return A[0]<B[0]?-1:A[0]>B[0]?1:A[1]-B[1];});
    const nPre=codes.filter(c=>by[c].pre!=null).length, nPost=codes.filter(c=>by[c].post!=null).length;
    const both=codes.filter(c=>by[c].pre!=null&&by[c].post!=null);
    const avg=k=>both.length?(both.reduce((a,c)=>a+by[c][k],0)/both.length):null;
    const f1=v=>v==null?"—":AR((Math.round(v*10)/10).toString())+OF;
    const sats=codes.map(c=>by[c].sat).filter(Boolean); const dist=[1,2,3,4,5].map(k=>sats.filter(v=>v===k).length);
    const satPos=sats.length?Math.round(100*sats.filter(v=>v>=4).length/sats.length):null;
    const posts=R.filter(r=>r.kind==="post"); const ideas=R.filter(r=>r.kind==="idea"&&r.payload.idea);
    const written=posts.flatMap(r=>[["deep","ماذا تعلّمتِ"],["spec","مهارة أو معلومة"]].filter(([k])=>r.payload[k]).map(([k,l])=>{const key=r.ts+"|"+k;
      return `<div class="witem"><small><b>${esc(r.payload.code)}</b> · ${l}${cls[key]?"":` · <span class="autotag">تصنيف تلقائي</span>`}</small><p>${esc(r.payload[k])}</p><div class="chips">${["عميق","محدد","عام"].map(v=>`<button type="button" class="pill btnpill ${clsOf(r,k)===v?"on":""}" data-act="classify" data-key="${esc(key)}" data-v="${v}">${v}</button>`).join("")}${String(r.payload[k]).trim().length>=15?quoteBtn(r,"student",k):""}</div></div>`;}));
    const imp=posts.filter(r=>r.payload.improve).map(r=>`<p>• ${esc(r.payload.improve)} <small>(${esc(r.payload.code)})</small></p>`).join("");
    return `<details class="box" ${i===evs.length-1?"open":""}><summary>${track(e.track).ic} <b>${esc(e.title)}</b> <small>· قبلي ${AR(nPre)} · بعدي ${AR(nPost)} · بطاقات المعلمات ${AR(TR.length)}</small></summary>
      <h3>👧 الطالبات</h3>
      <h4>📝 الاختبار القبلي والبعدي</h4>
      <p class="small">متوسط القبلي: <b>${f1(avg("pre"))}</b> · متوسط البعدي: <b>${f1(avg("post"))}</b> <small>(للطالبات اللاتي حللن الاختبارين: ${AR(both.length)})</small></p>
      <div style="overflow-x:auto"><table class="tbl"><tr><th>الرمز</th><th>القبلي</th><th>البعدي</th><th>الدور</th><th>الرضا</th></tr>
      ${codes.map(c=>{const x=by[c];return `<tr><td><b>${esc(c)}</b></td><td>${x.pre!=null?AR(x.pre)+OF:"—"}</td><td>${x.post!=null?AR(x.post)+OF:"—"}</td><td>${esc(x.role||"—")}</td><td>${x.sat?FACE[x.sat]:"—"}</td></tr>`;}).join("")}</table></div>
      <h4>😊 مقياس الرضا</h4>
      ${sats.length?`<p class="small">عدد الردود: ${AR(sats.length)} · راضية أو راضية جدًا: <b>${AR(satPos)}٪</b></p>
      <table class="tbl">${[5,4,3,2,1].map(k=>`<tr><td>${FACE[k]} ${FL[k]}</td><td><b>${AR(dist[k-1])}</b></td></tr>`).join("")}</table>`:`<p class="small">لا توجد ردود رضا بعد.</p>`}
      <h4>✍️ الإجابات الكتابية</h4>${hint("الموقع يصنّفها تلقائيًا: عميق «كنت أظن… والآن…» أو فيها تعليل · محدد: معلومة أو مهارة واضحة · عام: مثل «استمتعت». إن خالفتِ التصنيف اضغطي الصحيح.")}
      ${written.length?`<div class="wlist">${written.join("")}</div>`:`<p class="small">لا توجد إجابات كتابية بعد.</p>`}
      ${imp?`<h4>🛠️ اقتراحات التحسين</h4>${imp}`:""}
      ${ideas.length?`<h4>💡 أفكار الطالبات</h4>${ideas.map(r=>`<p>• ${esc(r.payload.idea)} <small>(${esc(r.payload.code)})</small></p>`).join("")}`:""}
      ${nxAdmin(R.filter(r=>r.kind==="practice"), e.id)}
      <h3 style="margin-top:18px">👩‍🏫 بطاقات ملاحظة المعلمات</h3>
      ${TR.length?(()=>{ const IND=(QUESTIONS[e.id]||{}).teacherInd||["المشاركة","التعاون","التواصل","الاحترام"]; const VL={"واضح":"✅ واضح","جزئي":"🟡 جزئي","لم":"⬜ لم يظهر"};
        const ts=TR.map(r=>+r.payload.sat).filter(Boolean), td=[1,2,3,4,5].map(k=>ts.filter(v=>v===k).length);
        const cards=[...TR].sort((a,b)=>String(a.payload.cls).localeCompare(String(b.payload.cls),"ar")).map(r=>{const p=r.payload;
          return `<div class="witem"><small><b>فصل ${esc(p.cls||"—")}</b>${p.teacher?" · "+esc(p.teacher):""}${p.sat?" · "+FACE[+p.sat]:""}</small>
          <table class="tbl">${IND.map((x,i)=>`<tr><td>${esc(x)}</td><td>${VL[p["ind"+i]]||"—"}</td></tr>`).join("")}</table>
          ${p.example?`<p><b>مثال:</b> ${esc(p.example)}</p>`:""}
          ${(p.talents||[]).length?`<p><b>مواهب:</b> ${p.talents.map(esc).join("، ")}${+p.talentCount?` (${AR(+p.talentCount)} طالبة)`:""}</p>`:""}
          ${p.improve?`<p><b>تحسين:</b> ${esc(p.improve)}</p>`:""}</div>`;}).join("");
        return `${ts.length?`<p class="small">رضا المعلمات: راضية أو راضية جدًا <b>${AR(Math.round(100*ts.filter(v=>v>=4).length/ts.length))}٪</b> · ${[5,4,3,2,1].map(k=>`${FACE[k]} ${AR(td[k-1])}`).join(" · ")}</p>`:""}<div class="wlist">${cards}</div>`; })():`<p class="small">لا توجد بطاقات ملاحظة لهذا الخميس بعد.</p>`}
    </details>`;
  }).join("") + `<details class="box"><summary>👨‍👩‍👧 <b>أولياء الأمور</b> <small>· رأيهم في المبادرة عمومًا · ${AR(PR.length)} ردًا</small></summary>
      ${PR.length?(()=>{ const ps=PR.map(r=>+r.payload.sat).filter(Boolean), pd=[1,2,3,4,5].map(k=>ps.filter(v=>v===k).length);
        const oc={}; PR.forEach(r=>(r.payload.obs||[]).forEach(o=>oc[o]=(oc[o]||0)+1));
        const sc={}; PR.forEach(r=>{const v=r.payload.support; if(v) sc[v]=(sc[v]||0)+1;});
        const PL=["","غير راضٍ جدًا","غير راضٍ","محايد","راضٍ","راضٍ جدًا"];
        const notes=PR.filter(r=>r.payload.note).map(r=>`<div class="witem"><small>${r.payload.cls?"فصل "+esc(r.payload.cls):"دون فصل"}</small><p>${esc(r.payload.note)}</p><div class="chips">${quoteBtn(r,"parent")}</div></div>`).join("");
        return `<h4>👀 ماذا لاحظوا في المنزل؟</h4><table class="tbl">${Object.entries(oc).sort((a,b)=>b[1]-a[1]).map(([o,n])=>`<tr><td>${esc(o)}</td><td><b>${AR(n)}</b></td></tr>`).join("")||'<tr><td>لا توجد ملاحظات</td></tr>'}</table>
        <h4>🤝 دعم الأسرة</h4><p class="small">${["نعم","لا","لا ينطبق"].map(k=>`${k}: <b>${AR(sc[k]||0)}</b>`).join(" · ")}</p>
        <h4>😊 رضا أولياء الأمور</h4>${ps.length?`<p class="small">راضٍ أو راضٍ جدًا: <b>${AR(Math.round(100*ps.filter(v=>v>=4).length/ps.length))}٪</b></p><table class="tbl">${[5,4,3,2,1].map(k=>`<tr><td>${FACE[k]} ${PL[k]}</td><td><b>${AR(pd[k-1])}</b></td></tr>`).join("")}</table>`:'<p class="small">لا توجد ردود رضا.</p>'}
        ${notes?`<h4>💬 ملاحظاتهم واقتراحاتهم</h4>${hint("تظهر كل الملاحظات تلقائيًا للزوار في الرئيسية تحت «ماذا قالوا عن المبادرة؟» دون اسم. أخفي أي ملاحظة غير مناسبة بالزر تحتها.")}<div class="wlist">${notes}</div>`:""}`; })():`<p class="small">لا توجد ردود من أولياء الأمور بعد.</p>`}
    </details>`;
}
function nxAdmin(PX, eid){
  if(!window.NAFS_PRACTICE || NAFS_PRACTICE.event!==eid) return "";
  if(!PX.length) return `<h4>📝 الاختبار المحاكي لنافس (تدريب)</h4><p class="small">لم تُرسل نتائج تدريب بعد.</p>`;
  const P=NAFS_PRACTICE, K=["read","math","sci"], L="أبجد";
  const avg=k=>AR((Math.round(10*PX.reduce((a,r)=>a+(+r.payload[k]||0),0)/PX.length)/10).toString());
  const rows=P.sections.flatMap((sec,si)=>sec.qs.map((q,qi)=>{ const k=si+"-"+qi; const ans=PX.filter(r=>r.payload.ans&&r.payload.ans[k]!=null); const ok=ans.filter(r=>+r.payload.ans[k]===q.a).length;
    return {si,qi,n:ans.length,p:ans.length?Math.round(100*ok/ans.length):null}; }));
  const hard=rows.filter(r=>r.p!=null).sort((a,b)=>a.p-b.p).slice(0,5);
  return `<h4>📝 الاختبار المحاكي لنافس (تدريب)</h4>${hint("تدريب فقط: لا يدخل في القبلي والبعدي ولا في مؤشرات المبادرة.")}
    <p class="small">عدد المتدرّبات: <b>${AR(PX.length)}</b> · متوسط ${P.sections.map((x,i)=>`${x.ic} ${x.name}: <b>${avg(K[i])}</b> من ${AR(x.qs.length)}`).join(" · ")}</p>
    ${hard.length?`<p class="small"><b>أصعب الأسئلة:</b> ${hard.map(r=>`${P.sections[r.si].ic} س${AR(r.si*10+r.qi+1)} (${AR(r.p)}٪ صحيحة)`).join(" · ")}</p>`:""}
    <details><summary class="small">نسبة الإجابة الصحيحة لكل سؤال</summary><table class="tbl"><tr><th>السؤال</th><th>أجبن</th><th>صحيحة</th></tr>${rows.map(r=>`<tr><td>${P.sections[r.si].ic} ${AR(r.si*10+r.qi+1)}</td><td>${AR(r.n)}</td><td>${r.p==null?"—":AR(r.p)+"٪"}</td></tr>`).join("")}</table></details>`;
}
function respBlock(){
  if(!RESP) return `<p class="small">جارٍ التحميل…</p>`;
  const posts=RESP.filter(r=>r.kind==="post"); const cls=S.classify||{};
  const ideas=RESP.filter(r=>r.kind==="idea");
  return `${hint("عميق: «كنت أظن… والآن…» بتغيّر واضح · محدد: معلومة أو مهارة واضحة · عام: كلام عام مثل «استمتعت».")}
    ${posts.length?`<div class="wlist">${posts.flatMap(r=>["deep","spec"].filter(k=>r.payload[k]).map(k=>{const key=r.ts+"|"+k;return `<div class="witem"><small>${esc(r.payload.code)} · ${esc((evById(r.event_id)||{}).title||"")}</small><p>${esc(r.payload[k])}</p><div class="chips">${["عميق","محدد","عام"].map(v=>`<button type="button" class="pill btnpill ${clsOf(r,k)===v?"on":""}" data-act="classify" data-key="${esc(key)}" data-v="${v}">${v}</button>`).join("")}</div></div>`})).join("")}</div>`:`<div class="empty">لا توجد إجابات بعد.</div>`}
    <h4>💡 أفكار الطالبات</h4>${ideas.map(r=>`<p>• ${esc(r.payload.idea)} <small>(${esc(r.payload.code)})</small></p>`).join("")||'<p class="small">لا توجد أفكار بعد.</p>'}`;
}


/* ================= تقرير Excel ================= */
function loadXLSX(){ return window.XLSX ? Promise.resolve() : new Promise((ok,bad)=>{ const sc=document.createElement("script"); sc.src="https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"; sc.onload=ok; sc.onerror=()=>bad(new Error("تعذّر تحميل أداة Excel، تأكدي من الاتصال")); document.head.appendChild(sc); }); }
async function exportXlsx(){
  await loadXLSX();
  const resp = await STORE.responses();
  const A = analyze(resp), O = overall(A);
  const r1 = v => v==null ? "بانتظار البيانات" : Math.round(v*10)/10;
  const evName = id => (evById(id)||{}).title||id;
  // ١. نتائج الخميسات
  const evRows = S.events.filter(e=>e.status!=="مسودة").map(e=>{ const a=A[e.id], r=S.records[e.id]||{}; return {
    "الفعالية":e.title, "التاريخ":e.date, "المرحلة":e.stage, "الحالة":e.status,
    "عدد الحاضرات":r.attendance||"", "عدد المشاركات":r.participants||"", "الأدوار القيادية":r.leaders||"", "المواهب":r.talents||"", "مصدر الأرقام":r.source||"",
    "ردود القبلي":a.nPre, "ردود البعدي":a.nPost, "المتطابقة":a.nMatched,
    "متوسط القبلي ٪":r1(a.preMean), "متوسط البعدي ٪":r1(a.postMean), "مكسب التعلّم g":a.g==null?"بانتظار البيانات":Math.round(a.g*100)/100,
    "مستوى التعلّم التأمّلي ٪":r1(a.expressed), "مؤشرات المهارات (واضح) ٪":r1(a.skills), "مؤشرات القيم (واضح) ٪":r1(a.values),
    "رضا الطالبات ٪":r1(a.satS.pos), "رضا المعلمات ٪":r1(a.satT.pos), "رضا المجتمع ٪":r1(a.satC.pos), "آراء المجتمع":a.commN,
    "بطاقات المعلمات":a.teacherN,
    "ماذا حدث":e.summary||"", "إجراء التحسين":r.improvement||"" }; });
  // ٢. المؤشرات
  const recs=Object.values(S.records), sum=k=>recs.reduce((x,r)=>x+(+r[k]||0),0);
  const auto={gain:O.gain&&(O.gain.ceiling?"لا يُقاس (أثر السقف)":Math.round(O.gain.v*100)/100), expressed:O.expressed&&r1(O.expressed.v), skills:O.skills&&r1(O.skills.v), values:O.values&&r1(O.values.v), parents:O.parents&&r1(O.parents.v), skillvar:O.skillvar&&O.skillvar.v, talents:sum("talents")||(O.talents&&O.talents.v)||null,
    leaders: sum("participants")&&sum("leaders") ? r1(sum("leaders")/Math.min(sum("participants"),CONFIG.totalStudents||1e9)*100) : null,
    ideas: S.events.filter(e=>e.track==="ours"&&e.status==="منفّذة").length||null,
    satis: [O.satS,O.satT,O.satP].some(Boolean) ? ["الطالبات","المعلمات","أولياء الأمور"].map((k,i)=>{const x=[O.satS,O.satT,O.satP][i]; return k+": "+(x?r1(x.v)+"٪":"—");}).join(" · ") : null };
  const months={}; S.events.filter(e=>e.status==="منفّذة").forEach(e=>{const k=e.iso.slice(0,7);(months[k]=months[k]||new Set()).add(e.track);});
  if(Object.keys(months).length) auto.diversity=Object.entries(months).map(([k,v])=>k+": "+v.size+" نوع").join(" · ");
  const indRows = INDICATORS.map(i=>{ const m=S.impact[i.id]||{}; const v = m.value || (auto[i.id]!=null&&auto[i.id]!==false ? auto[i.id] : null); return {
    "المجال":i.dom, "المؤشر":i.n, "المستهدف":i.tgt, "طريقة الحساب":i.how, "المصدر":i.src,
    "خط الأساس":m.baseline||"", "القيمة المحققة": v==null||v===""?"بانتظار البيانات":v }; });
  // ٣. الإجابات الكتابية
  const cls=S.classify||{};
  const wRows = resp.filter(r=>r.kind==="post").flatMap(r=>[["deep","كنتُ أظن… والآن…"],["spec","معلومة أو مهارة"]].filter(([k])=>r.payload[k]).map(([k,t])=>({
    "الفعالية":evName(r.event_id), "رمز الطالبة":r.payload.code, "نوع السؤال":t, "الإجابة":r.payload[k], "التصنيف (عميق/محدد/عام)":clsOf(r,k)||"", "اقتراح التحسين":r.payload.improve||"" })));
  // ٤. بطاقات المعلمات
  const tRows = resp.filter(r=>r.kind==="teacher").map(r=>{ const Q=QUESTIONS[r.event_id]||{teacherInd:[]}; const o={"الفعالية":evName(r.event_id),"الفصل":r.payload.cls||""};
    Q.teacherInd.forEach((ind,i)=>o[ind]={"واضح":"ظهر بوضوح","جزئي":"ظهر جزئيًا","لم":"لم يظهر"}[r.payload["ind"+i]]||"");
    o["مثال"]=r.payload.example||""; o["مواهب ظهرت"]=(r.payload.talents||[]).join("، "); o["عدد المواهب"]=r.payload.talentCount||""; o["الرضا (١-٥)"]=r.payload.sat||""; o["إجراء التحسين"]=r.payload.improve||""; return o; });
  // ٥. النقاط
  const bRows = Object.entries(S.board).sort((a,b)=>b[1]-a[1]).map(([c,p],i)=>({"الترتيب":i+1,"الفصل":c,"النقاط":p}));
  // ٦. كل الردود
  const kindAr={pre:"اختبار قبلي",post:"اختبار بعدي",role:"دور",idea:"فكرة",teacher:"بطاقة معلمة",parent:"ولي أمر",community:"رأي المجتمع"};
  const aRows = resp.map(x=>{const p=x.payload; const sc=(x.kind==="pre"||x.kind==="post")?(p.score!=null?p.score:score(x.kind,x.event_id,p)):""; return {
    "التاريخ":x.ts?new Date(x.ts).toLocaleString("ar-SA"):"", "الفعالية":evName(x.event_id), "النوع":kindAr[x.kind]||x.kind, "الرمز":p.code||"", "الفصل":p.cls||(p.code?(String(p.code).includes("-")?String(p.code).split("-")[0]:String(p.code).slice(0,2)):""),
    "الدرجة ٪":sc===""||sc==null?"":Math.round(sc), "الرضا (١-٥)":p.sat||"", "الدور":p.role||"", "الفكرة":p.idea||"", "ملاحظة ولي الأمر":(p.obs||[]).join("، "), "دعم الأسرة":p.support||"", "تعليق":p.note||p.example||"" }; });
  const wb = XLSX.utils.book_new(); wb.Workbook={Views:[{RTL:true}]};
  const add=(rows,name,empty)=>{ const ws = XLSX.utils.json_to_sheet(rows.length?rows:[{"ملاحظة":empty}]); const keys=Object.keys((rows[0]||{"ملاحظة":empty})); ws["!cols"]=keys.map(k=>({wch:Math.min(45,Math.max(10,k.length+2,...rows.slice(0,50).map(r=>String(r[k]??"").length)))})); XLSX.utils.book_append_sheet(wb, ws, name); };
  add(evRows,"نتائج الخميسات","لا توجد فعاليات");
  add(indRows,"المؤشرات","—");
  add(wRows,"الإجابات الكتابية","لا توجد إجابات بعد");
  add(tRows,"بطاقات المعلمات","لا توجد بطاقات بعد");
  add(bRows,"نقاط الفصول","لم تُرصد نقاط بعد");
  const cRows = resp.filter(r=>r.kind==="community").map(r=>({"الفعالية":evName(r.event_id),"الصفة":r.payload.role||"","الرضا (١-٥)":r.payload.sat||"","الرأي":r.payload.note||"","الاسم أو الجهة":r.payload.who||""}));
  add(cRows,"آراء المجتمع","لا توجد آراء بعد");
  add(aRows,"كل الردود","لا توجد ردود بعد");
  XLSX.writeFile(wb, "تقرير خميسنا أحلى "+new Date().toISOString().slice(0,10)+".xlsx");
  toast("نُزّل تقرير Excel ✦");
}

/* ================= دليل الاستخدام ================= */
const HELP = [
  ["من أين أبدأ؟","اضغطي مربع «الطالبات»، سجّلي بياناتك مرة واحدة، ثم ادخلي الخميس واتبعي خطواته بالترتيب من الأعلى للأسفل."],
  ["ما رمزي في المبادرة؟","فصلك + رقمك في الكشف + أول حرفين من اسمك، مثل ٢م-٥-فا. تختارينه من القوائم، ونستخدمه بدل الاسم لحماية خصوصيتك."],
  ["هل الاختبار القبلي له درجة؟","لا. هو لمعرفة ما تعرفينه قبل الفعالية، ثم نقارنه بالبعدي لنعرف ما تعلّمتِه. لا يؤثر في تحصيلك."],
  ["لماذا أكتب الرمز نفسه في القبلي والبعدي؟","حتى نقارن إجابتيكِ ونحسب مقدار تعلّمك. اكتبيه بالطريقة نفسها في المرتين."],
  ["كيف أكتب «كنتُ أظن… والآن…»؟","اكتبي فكرة كانت عندك قبل الخميس، ثم ما عرفتِه بعده. يظهر مثال تحت السؤال."],
  ["كيف يحصل فصلي على نقاط؟","مشاركة = ١، دور قيادي أو موهبة = ٣، فكرة نُفّذت = ٥، فكرة لم تُختر = ١. يرصدها فريق المبادرة."],
  ["كيف أعرف شاراتي؟","من «لوحة النقاط والشارات» اختاري رمزك واضغطي «اعرضي شاراتي»."],
  ["أين أشاهد صور الفعاليات؟","في «معرض الشواهد» بعد أن يضيفها فريق المبادرة."],
  ["أين أقيّم رضاي؟","داخل الخميس، في الخطوة ٣ بعد الاختبار البعدي: اختاري وجهًا من الوجوه الخمسة."],
  ["لماذا يُطلب رمز في صفحة المعلمات أو أولياء الأمور؟","حتى لا يدخلها غير أصحابها. تجدينه في رسالة فريق المبادرة، ويُطلب مرة واحدة على الجهاز."],
  ["أنا معلمة: هل أعبّئ بطاقة لكل طالبة؟","لا، بطاقة واحدة لكل فصل، وتأخذ دقيقتين."],
  ["ماذا تعني «ظهر بوضوح»؟","أغلب طالبات الفصل أظهرن السلوك أكثر من مرة دون توجيه. «جزئيًا»: عند بعضهن أو بتوجيه."],
  ["أنا ولي أمر ولم ألاحظ شيئًا","اختاروا «لم أتمكن من الملاحظة»، فهذا خيار صحيح ولا يُحسب سلبيًا."],
  ["لماذا تظهر «بانتظار البيانات»؟","لأن نتائج هذه الخانة لم تصل بعد. لا تعني صفرًا."],
  ["هل يرى الآخرون إجاباتي؟","لا. الزوار يرون النتائج المجمّعة فقط، والردود الفردية لفريق المبادرة."],
  ["كيف أقترح فكرة لخميس؟","ادخلي أي خميس، وفي آخر الصفحة «قدّمي فكرة». قد تصبح فكرتك «فكرة الشهر» وتنفّذينها مع فريقك."]
];
function helpModal(){
  return `<div class="modal" data-modal><div class="mbox"><div class="mhead"><b>📘 دليل الاستخدام</b><button class="x" data-act="help-close" aria-label="إغلاق">✕</button></div>
    <input class="hsearch" placeholder="ابحثي عن سؤال…" data-act="help-search">
    <div class="hlist">${HELP.map(([q,a])=>`<details class="hq"><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></div></div>`;
}


/* ================= رمز دخول المعلمات وأولياء الأمور ================= */
const GROUPS={t:{name:"المعلمات",who:"المعلمة",msg:"أدخلي رمز المعلمات الذي أرسله فريق المبادرة."},p:{name:"أولياء الأمور",who:"ولي الأمر",msg:"أدخلوا الرمز المرسل إليكم في رسالة المدرسة."}};
function accessVer(g){ return String((S.accessVer||{})[g]||0)+"|"+((S.access||{})[g]||""); }
function locked(g){ return KV.get("kh2_unlock_"+g)!==accessVer(g); }
function vGate(g){
  const G=GROUPS[g];
  return `<section class="wrap page">${back("#/","الرئيسية")}${banner(G.name,"الدخول برمز خاص")}
    <form class="box login" data-form="gate" data-g="${g}"><h3>🔑 رمز الدخول</h3><p class="small">${G.msg}</p>
    <input name="code" type="password" inputmode="numeric" required placeholder="••••"><button class="btn hot">دخول</button>
    <p class="small">يُطلب مرة واحدة على هذا الجهاز.</p></form></section>`;
}
/* ================= الموجّه ================= */
const ROUTES = {
  "":vHome, "about":vAbout, "s":vStudents, "s/ev":vSEvent, "s/week":vSEvent, "s/join":vSEvent, "s/pre":vSEvent, "s/post":vSEvent, "s/after":vSEvent, "s/nafs":vNafs,
  "t":vTeachers, "t/guide":vTGuide, "t/card":vTCard, "t/results":vTResults,
  "p":vParents, "p/about":vPAbout, "p/support":vPSupport, "p/form":vPForm,
  "board":vBoard, "impact":vImpact, "evidence":vEvidence, "opinion":vOpinion, "team":vTeam
};
function path(){ return (location.hash.replace(/^#\/?/,"").split("?")[0]).replace(/\/$/,""); }
async function render(){
  const p = path();
  const g0 = p.split("/")[0];
  const v = (g0==="t"||g0==="p") && locked(g0) ? ()=>vGate(g0) : (ROUTES[p] || vHome);
  if(p==="team"){ const qt=new URLSearchParams(location.hash.split("?")[1]||"").get("tab"); if(qt) teamTab=qt; }
  if(p==="team" && STORE.isAdmin() && RESP===null && (teamTab==="extra"||teamTab==="after"||teamTab==="answers")) loadResp();
  app.classList.remove("in");
  app.innerHTML = v();
  requestAnimationFrame(()=>app.classList.add("in"));
  document.querySelectorAll(".menu a").forEach(a=>a.classList.toggle("on", (a.dataset.r||"")===p.split("/")[0]));
  window.scrollTo({top:0, behavior:"instant"});
  startCountdown(); nxStartTimer(); if(document.querySelector(".qwrap")) liveNotes();
  document.title = "خميسنا أحلى" + (p? " · " + (document.querySelector(".ptitle")||{textContent:""}).textContent : "");
}
async function loadResp(){ try{ RESP = await STORE.responses(); }catch(e){ RESP=[]; toast(e.message,false);} if(path()==="team") render(); }
let cdTimer=null; let zoom=1;
function startCountdown(){
  clearInterval(cdTimer); const box=document.querySelector(".count"); if(!box) return;
  const target = new Date(box.dataset.iso+"T07:00:00+03:00");
  const tick=()=>{ let d=Math.max(0,target-new Date()); const D=Math.floor(d/864e5), H=Math.floor(d%864e5/36e5), M=Math.floor(d%36e5/6e4);
    box.querySelector("[data-d]").textContent=AR(D); box.querySelector("[data-h]").textContent=AR(H); box.querySelector("[data-m]").textContent=AR(M);
    if(d===0) box.querySelector(".cdown").innerHTML='<div class="live">🎉 الفعالية اليوم!</div>'; };
  tick(); cdTimer=setInterval(tick,30000);
}

/* ================= الأحداث ================= */
document.addEventListener("click", async ev=>{
  if(ev.target.matches("[data-modal]")){ ev.target.remove(); return; }
  const el = ev.target.closest("[data-act]"); if(!el) return;
  const act = el.dataset.act;
  if(act==="pick-ev"){ setEvent(el.dataset.id); render(); }
  else if(act==="pick-ev-go"){ setEvent(el.dataset.id); }
  else if(act==="nx-ans"){ const x=nxGet(), k=el.dataset.k; if(x.a[k]!=null) return; x.a[k]=+el.dataset.j; nxSet(x);
    const [si,qi]=k.split("-").map(Number), q=NAFS_PRACTICE.sections[si].qs[qi], box=document.querySelector(`[data-nq="${k}"]`);
    if(box){ box.outerHTML=nxQ(si,qi,q,x); }
    const tab=document.querySelectorAll(".ntab small")[si]; if(tab) tab.textContent=AR(nxAnswered(x,si))+"/"+AR(q?NAFS_PRACTICE.sections[si].qs.length:0); }
  else if(act==="nx-sec"){ const x=nxGet(); x.sec=+el.dataset.i; x.view=""; nxSet(x); render(); }
  else if(act==="nx-review"){ ev.preventDefault(); const x=nxGet(); x.view=""; x.sec=0; nxSet(x); render(); }
  else if(act==="nx-reset"){ const x=nxGet(); nxSet({a:{},sec:0,sent:x.sent}); render(); }
  else if(act==="nx-finish"){ const x=nxGet(), n=Object.keys(x.a).length; if(n===0){ toast("أجيبي عن سؤال واحد على الأقل",false); return; }
    x.view="result";
    if(!x.sent){ try{ const sc=nxScore(x), code=savedCode(); const ans={}; Object.entries(x.a).forEach(([k,v])=>ans[k]=v);
        await STORE.submit("practice",NAFS_PRACTICE.event,{code, cls:code.includes("-")?code.split("-")[0]:code.slice(0,2), read:sc[0], math:sc[1], sci:sc[2], n, ans}); x.sent=1; }catch(e){ console.warn(e); } }
    nxSet(x); render(); confetti(); }
  else if(act==="code-change"){ KV.del("kh2_code"); if(path()!=="s") location.hash="#/s"; else render(); }
  else if(act==="open-report"){ let w=null; try{ w=window.open("","_blank"); if(w){ try{ w.document.write('<html dir="rtl"><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>جارٍ فتح التقرير…</title></head><body style="font-family:system-ui;display:grid;place-items:center;height:90vh;color:#33227f;font-size:20px">📄 جارٍ فتح التقرير…</body></html>'); }catch(e){} }
      el.disabled=true; toast("جارٍ فتح التقرير…"); const d=await STORE.getReport(el.dataset.id); if(!d) throw new Error("لم يُرفع التقرير بعد");
      const bin=atob(d.data); const u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i);
      const url=URL.createObjectURL(new Blob([u],{type:"application/pdf"}));
      if(w && !w.closed){ w.location.href=url; } else { const a=document.createElement("a"); a.href=url; a.download=d.name||"تقرير.pdf"; document.body.appendChild(a); a.click(); a.remove(); }
    }catch(e){ if(w&&!w.closed) w.close(); toast(e.message,false);} finally{ el.disabled=false; } }
  else if(act==="del-report"){ try{ await STORE.deleteReport(el.dataset.id); S.reports=S.reports||{}; delete S.reports[el.dataset.id]; await persist("حُذف التقرير"); }catch(e){ toast(e.message,false);} }
  else if(act==="menu"){ document.body.classList.toggle("menu-open"); }
  else if(act==="dark"){ document.body.classList.toggle("dark"); try{KV.set("kh2_dark",document.body.classList.contains("dark")?"1":"")}catch(e){} }
  else if(act==="hc"){ document.body.classList.toggle("hc"); }
  else if(act==="zin"||act==="zout"){ zoom=Math.min(1.4,Math.max(.85,zoom+(act==="zin"?.1:-.1))); document.documentElement.style.fontSize=(16*zoom)+"px"; document.getElementById("app").style.zoom=zoom; }
  else if(act==="help-open"){ document.body.insertAdjacentHTML("beforeend", helpModal()); }
  else if(act==="help-close" || (act==="help-bg")){ document.querySelector("[data-modal]")?.remove(); }
  else if(act==="qtab"){ quoteTab=el.dataset.v; document.querySelectorAll(".qtabs .tab").forEach(b=>b.classList.toggle("on",b.dataset.v===quoteTab)); document.querySelectorAll(".quotes").forEach(d=>d.hidden=d.dataset.q!==quoteTab); }
  else if(act==="spick"){ const id=el.dataset.id; S.studentPick=S.studentPick||[]; const i=S.studentPick.indexOf(id);
    if(i>=0) S.studentPick.splice(i,1); else S.studentPick.push(id);
    if(RESP) S.quotes=buildQuotes(RESP); await persist(i>=0?"أُخفيت من «ماذا قالوا»":"ستظهر في «ماذا قالوا» ✦"); }
  else if(act==="qmore"){ const box=el.closest(".quotes"); box.classList.remove("clip"); el.remove(); }
  else if(act==="quote"){ const id=el.dataset.id; S.hiddenQ=S.hiddenQ||[]; const i=S.hiddenQ.indexOf(id);
    if(i>=0) S.hiddenQ.splice(i,1); else S.hiddenQ.push(id);
    if(RESP) S.quotes=buildQuotes(RESP); else S.quotes=(S.quotes||[]).filter(q=>q.id!==id);
    await persist(i>=0?"سيظهر في «ماذا قالوا» ✦":"أُخفي من «ماذا قالوا»"); }
  else if(act==="tab"){ teamTab=el.dataset.tab; history.replaceState(null,"","#/team?tab="+teamTab); if(teamTab==="extra"||teamTab==="after"||teamTab==="answers"){ RESP=null; loadResp(); } render(); }
  else if(act==="logout"){ STORE.logout(); RESP=null; render(); }
  else if(act==="add-ev"){ const id="ev-"+Date.now(); S.events.push({id,track:"skills",title:"فعالية جديدة",date:"",iso:new Date().toISOString().slice(0,10),stage:"المتوسطة والثانوية",status:"مسودة",goal:"",summary:"",tasks:{students:"",teachers:"",parents:""},talents:[]}); S.links[id]={}; await persist("أُضيفت مسودة فعالية"); }
  else if(act==="classify"){ S.classify=S.classify||{}; S.classify[el.dataset.key]=el.dataset.v; await persist(null); }
  else if(act==="publish"){ const resp=await STORE.responses(); const A=analyze(resp); S.published={at:new Date().toISOString(), events:A, overall:overall(A)};
    Object.values(S.published.events).forEach(x=>delete x.improve); S.quotes=buildQuotes(resp); await persist("نُشرت النتائج المجمّعة والآراء"); }
  else if(act==="csv-template"){ ev.preventDefault(); download("khamisna-template.csv","event_id,kind,code,score\nculture-1448,pre,٢م-٥-فا,60\nculture-1448,post,٢م-٥-فا,80\n"); }
  else if(act==="exp-xlsx"){ try{ el.disabled=true; await exportXlsx(); }catch(e){ toast(e.message,false); } finally{ el.disabled=false; } }
  else if(act==="exp-csv"){ const r=await STORE.responses(); const rows=[["event_id","kind","ts","code","class","score","sat","deep","spec","improve","role","idea","obs","support"]];
    r.forEach(x=>{const p=x.payload; const sc=p.score!=null?p.score:(x.kind==="pre"||x.kind==="post"?score(x.kind,x.event_id,p):""); rows.push([x.event_id,x.kind,x.ts,p.code||"",p.cls||"",sc==null?"":sc,p.sat||"",p.deep||"",p.spec||"",p.improve||"",p.role||"",p.idea||"",(p.obs||[]).join("؛"),p.support||""]);});
    download("khamisna-responses.csv","﻿"+rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(",")).join("\n")); }
  else if(act==="exp-json"){ const r=await STORE.responses(); download("khamisna-backup.json", JSON.stringify({state:S,responses:r},null,1)); }
  else if(act==="print-report"){ printReport(); }
});
document.addEventListener("input", ev=>{
  const el=ev.target;
  if(el.dataset.act==="help-search"){ const q=el.value.trim(); document.querySelectorAll(".hq").forEach(d=>{ const m=!q||d.textContent.includes(q); d.style.display=m?"":"none"; if(q&&m) d.open=true; }); }
  const f=el.closest("form"); if(f && f.querySelector("[data-codeprev]")) f.querySelector("[data-codeprev]").textContent = readCode(f)||"—";
  if(f && f.classList.contains("test")){ const n=[...f.querySelectorAll(".q")].filter(q=>q.querySelector("input:checked")||(q.querySelector("textarea")&&q.querySelector("textarea").value)).length; const tot=f.querySelectorAll(".q").length; f.querySelector("[data-bar]").style.width=(n/tot*100)+"%"; }
});
document.addEventListener("change", ev=>{
  const el=ev.target;
  if(el.dataset.act==="stage-change"){ const sel=el.closest("form").querySelector("[name=cls]"); sel.innerHTML='<option value="">اختاري</option>'+(CONFIG.classes[el.value]||[]).map(c=>`<option>${c}</option>`).join(""); }
  if(el.dataset.act==="up-report"){ const file=el.files[0]; if(!file) return; if(file.type!=="application/pdf") return toast("ارفعي ملف PDF",false); if(file.size>8*1024*1024) return toast("حجم الملف أكبر من ٨ ميجابايت",false);
    const id=el.dataset.id; toast("جارٍ رفع التقرير…"); const fr=new FileReader(); fr.onload=async()=>{ try{ const b64=String(fr.result).split(",")[1]; await STORE.uploadReport(id,file.name,b64); S.reports=S.reports||{}; S.reports[id]={name:file.name,at:new Date().toISOString()}; await persist("رُفع التقرير ✦"); }catch(e){ toast(e.message,false);} }; fr.readAsDataURL(file); return; }
  if(el.dataset.act==="csv"){ const file=el.files[0]; if(!file) return; file.text().then(async txt=>{
    const lines=txt.replace(/^﻿/,"").split(/\r?\n/).filter(Boolean); const head=lines.shift().split(",").map(s=>s.trim());
    const ix=k=>head.indexOf(k); if(ix("event_id")<0||ix("kind")<0||ix("code")<0||ix("score")<0) return toast("الأعمدة المطلوبة: event_id, kind, code, score",false);
    const rows=lines.map(l=>l.split(",")).filter(c=>c.length>=4).map(c=>({kind:c[ix("kind")].trim(),event_id:c[ix("event_id")].trim(),payload:{code:c[ix("code")].trim(),score:+c[ix("score")],imported:true},ts:new Date().toISOString()})).filter(r=>(r.kind==="pre"||r.kind==="post")&&!isNaN(r.payload.score));
    await STORE.addImported(rows); toast("استُورد "+AR(rows.length)+" صفًا"); RESP=null; loadResp(); }); }
});
document.addEventListener("submit", async ev=>{
  const f=ev.target; const kind=f.dataset.form; if(!kind) return; ev.preventDefault();
  const fd=new FormData(f); const eid=currentEventId();
  if(kind!=="setcode" && f.querySelector(".codebox") && readCode(f)) rememberCode(readCode(f));
  const btn=f.querySelector("button:not([type=button])"); if(btn) btn.disabled=true;
  try{
    if(kind==="gate"){ const g=f.dataset.g; const ok=await STORE.checkAccess(g,(fd.get("code")||"").trim(),(S.access||{})[g]); if(!ok) throw new Error("الرمز غير صحيح"); KV.set("kh2_unlock_"+g,accessVer(g)); toast("أهلًا بكِ ✦"); render(); return; }
    if(kind==="setcode"){ const c=readCode(f); if(!c) throw new Error("أكملي بياناتك"); rememberCode(c); toast("حُفظت بياناتك ✦ اختاري الخميس"); render(); setTimeout(()=>document.querySelector(".evlist")?.scrollIntoView({behavior:"smooth"}),300); return; }
    if(kind==="pre"||kind==="post"){
      const code=readCode(f); if(!code) throw new Error("سجّلي بياناتك أولًا");
      if(KV.get(doneKey(kind,eid))) throw new Error("أرسلتِ هذا الاختبار من قبل");
      const p={code}; QUESTIONS[eid][kind].forEach((q,i)=>p["q"+i]=fd.get("q"+i));
      if(kind==="post"){ p.deep=fd.get("deep"); p.spec=fd.get("spec"); p.improve=fd.get("improve"); p.sat=fd.get("sat"); }
      const sc=score(kind,eid,p); await STORE.submit(kind,eid,p);
      KV.set(doneKey(kind,eid), kind==="post" ? AR(Math.round(sc/20))+" من ٥" : "1");
      toast(kind==="pre"?"وصلت إجاباتك 🎉 الخطوة التالية: سجّلي دورك":"أحسنتِ! وصل رأيك 🎉"); confetti(); render(); return;
    }
    if(kind==="role"||kind==="idea"){ const code=readCode(f); if(!code) throw new Error("سجّلي بياناتك أولًا"); if(kind==="role") KV.set(doneKey("role",eid), fd.get("role"));
      await STORE.submit(kind,eid,{code, role:fd.get("role"), idea:fd.get("idea")}); toast(kind==="role"?"سُجّل دورك 👑":"وصلت فكرتك 💡"); confetti(); render(); }
    else if(kind==="teacher"){ const Q=QUESTIONS[eid]||{teacherInd:["المشاركة","التعاون","التواصل","الاحترام"]}; const p={cls:fd.get("cls"),teacher:fd.get("teacher"),example:fd.get("example"),improve:fd.get("improve"),sat:fd.get("sat"),talents:fd.getAll("talents"),talentCount:fd.get("talentCount")}; Q.teacherInd.forEach((x,i)=>p["ind"+i]=fd.get("ind"+i));
      const w=await STORE.submit("teacher",eid,p); toast("شكرًا لكِ! وصلت بطاقة "+p.cls+(w==="local"?" (على هذا الجهاز)":"")); f.reset(); }
    else if(kind==="community"){ await STORE.submit("community",eid,{role:fd.get("role"),sat:fd.get("sat"),note:fd.get("note"),who:[String(fd.get("who")||"").trim(),String(fd.get("org")||"").trim()].filter(Boolean).join(" – "),pub:"1"}); KV.set("kh2_done_community_"+eid,"1"); toast("شكرًا لكم 🌷 وصل رأيكم"); confetti(); render(); return; }
    else if(kind==="parent"){ if(KV.get("kh2_done_parent")) throw new Error("أرسلتم رأيكم من قبل"); const w=await STORE.submit("parent","initiative",{cls:fd.get("cls"),obs:fd.getAll("obs"),support:fd.get("support"),sat:fd.get("sat"),note:fd.get("note")}); KV.set("kh2_done_parent","1"); toast("شكرًا لمشاركتكم 🌷"+(w==="local"?" (على هذا الجهاز)":"")); confetti(); render(); return; }
    else if(kind==="badges"){ const code=readCode(f); if(!code) throw new Error("أكملي رمزك"); const b=S.badges[code]||[]; const box=document.querySelector("[data-badges]");
      box.innerHTML = b.length? `<div class="mybadges">${b.map(k=>{const x=BADGES.find(y=>y.k===k)||{e:"🏅"};return `<div class="mb"><span>${x.e}</span><b>${k}</b></div>`}).join("")}</div>` : `<p class="pending">لا شارات بعد لهذا الرمز — شاركي في الخميس القادم لتحصلي على أولى شاراتك ✨</p>`; if(b.length) confetti(); }
    else if(kind==="login"){ const ok=await STORE.login(fd.get("pin")); if(!ok) throw new Error("الرقم السري غير صحيح"); teamTab="events"; render(); }
    else if(kind==="forms"){ S.general=S.general||{}; S.general.termPre=(fd.get("termPre")||"").trim(); S.general.termPost=(fd.get("termPost")||"").trim(); await persist("حُفظت روابط الاستبانة"); }
    else if(kind==="hilite"){ S.highlights={idea:(fd.get("idea")||"").trim(),talent:(fd.get("talent")||"").trim()}; await persist("حُفظت لوحة الطالبات"); }
    else if(kind==="access"){ S.access=S.access||{}; S.accessVer=S.accessVer||{}; let n=0; for(const g of ["t","p"]){ const v=(fd.get(g)||"").trim(); if(v){ if(v.length<4) throw new Error("الرمز ٤ أرقام على الأقل"); const r=await STORE.setAccess(g,v); S.access[g]= r==="server" ? "" : r; S.accessVer[g]=(S.accessVer[g]||0)+1; KV.set("kh2_unlock_"+g,accessVer(g)); n++; } } if(!n) throw new Error("اكتبي رمزًا جديدًا"); await persist("حُفظت الرموز"); }
    else if(kind==="pin"){ await STORE.changePin(fd.get("pin")); toast("تغيّر الرقم السري"); f.reset(); }
    else if(kind==="ev"){ const e=S.events[+f.dataset.i]; ["title","track","status","date","iso","stage","goal"].forEach(k=>e[k]=fd.get(k)); S.links[e.id]=Object.assign(S.links[e.id]||{},{padlet:(fd.get("padlet")||"").trim()}); e.tasks={students:fd.get("t_students"),teachers:fd.get("t_teachers"),parents:fd.get("t_parents")}; await persist("حُفظت الفعالية"); }
    else if(kind==="rec"){ const o={}; for(const [k,v] of fd) o[k]=v.trim(); const ev=evById(f.dataset.id); if(ev) ev.summary=o.summary; delete o.summary; S.records[f.dataset.id]=o; await persist("حُفظت نتائج التنفيذ"); }
    else if(kind==="points"){ const P=POINTS.find(p=>p.k===fd.get("reason")); const pts=P.p*(+fd.get("count")||1); const c=fd.get("cls"); S.board[c]=(S.board[c]||0)+pts; S.boardLog.push({cls:c,pts,t:P.t,at:new Date().toISOString()}); await persist("رُصدت "+AR(pts)+" نقاط لـ "+c); }
    else if(kind==="badge-give"){ const c=fd.get("code").trim().replace(/\s/g,""), b=fd.get("badge"); S.badges[c]=S.badges[c]||[]; if(!S.badges[c].includes(b)) S.badges[c].push(b); await persist("مُنحت شارة "+b); }
    else if(kind==="impact"){ INDICATORS.forEach(i=>{ if(fd.has(i.id+"_value")){ S.impact[i.id]={value:fd.get(i.id+"_value").trim(),baseline:(fd.get(i.id+"_baseline")||"").trim(),n:"",period:""}; } }); await persist("حُفظت المؤشرات"); }
  }catch(e){ toast(e.message,false); }
  finally{ if(btn) btn.disabled=false; }
});
async function persist(msg){ try{ const open=[...document.querySelectorAll("details[open]")].map(d=>[...document.querySelectorAll("details")].indexOf(d)); const y=window.scrollY; await STORE.saveState(S); if(msg) toast(msg); render(); const ds=document.querySelectorAll("details"); open.forEach(i=>ds[i]&&(ds[i].open=true)); window.scrollTo(0,y); }catch(e){ toast(e.message,false); } }
function download(name, text){ const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([text],{type:"text/plain;charset=utf-8"})); a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),2000); }
function printReport(){
  const w=window.open("","_blank"); if(!w) return toast("اسمحي بالنوافذ المنبثقة",false);
  const html = `<html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>تقرير خميسنا أحلى</title><style>body{font-family:'IBM Plex Sans Arabic',Tahoma,sans-serif;padding:24px;color:#1e1b4b}h1{color:#6d28d9}.box{border:1px solid #ddd;border-radius:10px;padding:12px;margin:10px 0;break-inside:avoid}.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.kpis div{border:1px solid #eee;padding:6px;border-radius:8px}.pending{color:#92400e}small{display:block;color:#666}a{display:none}.ind{border:1px solid #eee;border-radius:8px;padding:8px;margin:6px 0;break-inside:avoid}</style></head><body><h1>تقرير مبادرة خميسنا أحلى</h1><p>${esc(CONFIG.school)} · ${esc(CONFIG.term)}</p>${S.events.filter(e=>e.status==="منفّذة").map(e=>eventResultsBlock(e.id)).join("")}${vImpact()}</body></html>`;
  w.document.write(html); w.document.close(); setTimeout(()=>w.print(),600);
}
function confetti(){
  const box=document.createElement("div"); box.className="confetti";
  const cs=["#f97316","#ec4899","#7c3aed","#14b8a6","#facc15"];
  for(let i=0;i<40;i++){ const s=document.createElement("i"); s.style.left=Math.random()*100+"%"; s.style.background=cs[i%5]; s.style.animationDelay=(Math.random()*.4)+"s"; s.style.transform=`rotate(${Math.random()*360}deg)`; box.appendChild(s); }
  document.body.appendChild(box); setTimeout(()=>box.remove(),2200);
}

/* ================= التشغيل ================= */
(async function init(){
  S = await STORE.loadState();
  const m=$("#mode"); if(m){ m.textContent = STORE.shared ? "🟢 الحفظ المشترك مفعّل" : "🟡 وضع المعاينة: الحفظ على هذا الجهاز"; }
  window.addEventListener("hashchange", ()=>{ document.body.classList.remove("menu-open"); render(); });
  try{ if(KV.get("kh2_dark")) document.body.classList.add("dark"); }catch(e){}
  render();
})();
})();
