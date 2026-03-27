/* Saku MK-IV · app.js */
const $=id=>document.getElementById(id), pad=n=>String(n).padStart(2,'0');

// ── CUSTOM PIXEL ICONS for secret commands ──────────────
const PIXEL_ICONS={
  'search':'data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgOCA4IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxjaXJjbGUgY3g9IjMiIGN5PSIzIiByPSIyIiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIxIi8+PGxpbmUgeDE9IjUiIHkxPSI1IiB4Mj0iNy41IiB5Mj0iNy41IiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIxIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48L3N2Zz4=',
  'wiki':'data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgOCA4IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHg9IjEiIHk9IjEiIHdpZHRoPSIzIiBoZWlnaHQ9IjYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iY3VycmVudENvbG9yIiBzdHJva2Utd2lkdGg9Ii44Ii8+PHJlY3QgeD0iNC41IiB5PSIxIiB3aWR0aD0iMi41IiBoZWlnaHQ9IjYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iY3VycmVudENvbG9yIiBzdHJva2Utd2lkdGg9Ii44Ii8+PGxpbmUgeDE9IjEiIHkxPSI0IiB4Mj0iNCIgeTI9IjQiIHN0cm9rZT0iY3VycmVudENvbG9yIiBzdHJva2Utd2lkdGg9Ii42Ii8+PC9zdmc+',
  'news':'data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgOCA4IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHg9IjEiIHk9IjEiIHdpZHRoPSI2IiBoZWlnaHQ9IjYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iY3VycmVudENvbG9yIiBzdHJva2Utd2lkdGg9Ii44Ii8+PGxpbmUgeDE9IjIiIHkxPSIzIiB4Mj0iNiIgeTI9IjMiIHN0cm9rZT0iY3VycmVudENvbG9yIiBzdHJva2Utd2lkdGg9Ii42Ii8+PGxpbmUgeDE9IjIiIHkxPSI0LjUiIHgyPSI2IiB5Mj0iNC41IiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIuNiIvPjxsaW5lIHgxPSIyIiB5MT0iNiIgeDI9IjUiIHkyPSI2IiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIuNiIvPjwvc3ZnPg==',
  'crypto':'data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgOCA4IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjx0ZXh0IHg9IjAuNSIgeT0iNyIgZm9udC1zaXplPSI3IiBmaWxsPSJjdXJyZW50Q29sb3IiIGZvbnQtZmFtaWx5PSJtb25vc3BhY2UiIGZvbnQtd2VpZ2h0PSJib2xkIj7igr88L3RleHQ+PC9zdmc+',
  'rate':'data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgOCA4IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxwb2x5bGluZSBwb2ludHM9IjEsMyA0LDEgNywzIiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIuOCIvPjxwb2x5bGluZSBwb2ludHM9IjEsNSA0LDcgNyw1IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIuOCIvPjwvc3ZnPg==',
  'cam':'data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgOCA4IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHg9IjEiIHk9IjIuNSIgd2lkdGg9IjYiIGhlaWdodD0iNCIgcng9Ii41IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIuOCIvPjxjaXJjbGUgY3g9IjQiIGN5PSI0LjUiIHI9IjEuMiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iLjciLz48cG9seWdvbiBwb2ludHM9IjMsMS41IDUsMS41IDUuNSwyLjUgMi41LDIuNSIgZmlsbD0iY3VycmVudENvbG9yIi8+PC9zdmc+',
  'sysmon':'data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgOCA4IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHg9Ii41IiB5PSIxIiB3aWR0aD0iNyIgaGVpZ2h0PSI1IiByeD0iLjUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iY3VycmVudENvbG9yIiBzdHJva2Utd2lkdGg9Ii44Ii8+PGxpbmUgeDE9IjIuNSIgeTE9IjYiIHgyPSI1LjUiIHkyPSI2IiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIuOCIvPjxwb2x5bGluZSBwb2ludHM9IjEuNSw1IDMsMi41IDQuNSw0IDUuNSwzIDYuNSw1IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIuNyIvPjwvc3ZnPg==',
  'browser':'data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgOCA4IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHg9Ii41IiB5PSIxIiB3aWR0aD0iNyIgaGVpZ2h0PSI2IiByeD0iLjUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iY3VycmVudENvbG9yIiBzdHJva2Utd2lkdGg9Ii44Ii8+PGxpbmUgeDE9Ii41IiB5MT0iMyIgeDI9IjcuNSIgeTI9IjMiIHN0cm9rZT0iY3VycmVudENvbG9yIiBzdHJva2Utd2lkdGg9Ii43Ii8+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9Ii40IiBmaWxsPSJjdXJyZW50Q29sb3IiLz48Y2lyY2xlIGN4PSIzLjIiIGN5PSIyIiByPSIuNCIgZmlsbD0iY3VycmVudENvbG9yIi8+PC9zdmc+',
  'net':'data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgOCA4IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxwb2x5bGluZSBwb2ludHM9IjEuNSwyLjUgMy41LDQgMS41LDUuNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iMSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PGxpbmUgeDE9IjQiIHkxPSI1LjUiIHgyPSI2LjUiIHkyPSI1LjUiIHN0cm9rZT0iY3VycmVudENvbG9yIiBzdHJva2Utd2lkdGg9IjEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjwvc3ZnPg==',
};

function pixelIconImg(name,size){
  size=size||14;
  const src=PIXEL_ICONS[name];
  if(!src)return '';
  const g=getComputedStyle(document.documentElement).getPropertyValue('--g').trim()||'#00ff88';
  return '<img src="'+src+'" width="'+size+'" height="'+size+
    '" style="image-rendering:pixelated;vertical-align:middle;margin-right:5px;'+
    'filter:drop-shadow(0 0 2px '+g+');opacity:.8;"/>';
}

const pages=$('pages');
const OWM_KEY='f9652d8629f2ddd75daa4dbff3933501';

// ── CONFIG ───────────────────────────────────────────────
const DEFAULTS={use12H:false,lang:'th',showAnalog:false,sound:true,color:'#00ff88',scanlines:30};
// load saved config
const _sc=localStorage.getItem('saku_cfg');
let _p={};try{if(_sc)_p=JSON.parse(_sc);}catch(e){}
const cfg=Object.assign({},DEFAULTS,_p);

// ── POWER ────────────────────────────────────────────────
let isPowered=true;
const overlay=$('power-overlay'), screen=$('screen');
overlay.addEventListener('click',()=>{ if(!isPowered) powerOn(); });
function powerOff(){
  isPowered=false;
  $('power-dot').style.background='#1a1a1a';
  $('power-dot').style.boxShadow='none';
  $('power-dot').style.opacity='.15';
  overlay.classList.add('show');
}
function powerOn(){
  isPowered=true;
  $('power-dot').style.background='';
  $('power-dot').style.boxShadow='';
  $('power-dot').style.opacity='';
  overlay.classList.remove('show');
  screen.classList.add('booting');
  setTimeout(()=>screen.classList.remove('booting'),900);
  goTo('clock');
}

// ── TOAST ────────────────────────────────────────────────
let toastTimer=null;
function showToast(msg){
  const t=$('toast');t.textContent=msg;t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>t.classList.remove('show'),1800);
}

// ── NAV ──────────────────────────────────────────────────
let curPage=null;
const PAGE_LABELS={
  clock:'◷ นาฬิกา',stopwatch:'⏱ จับเวลา',timer:'⧗ ตั้งเวลา',
  alarm:'◎ นาฬิกาปลุก',world:'◉ นาฬิกาโลก',weather:'◌ สภาพอากาศ',
  compass:'✦ เข็มทิศ',pomodoro:'◈ โปโมโดโร',snake:'◌ Ambient',
  settings:'⊙ ตั้งค่า',terminal:'▸ เทอร์มินัล',menu:'▌ เมนู'
};
// page init callbacks — dynamic pages register here
window._sakuPageInit = {};
function goTo(name){
  console.log('[goTo] START', name, 'isPowered:', isPowered);
  if(!isPowered) {console.log('[goTo] NOT POWERED'); return;}

  const next=$('page-'+name);
  console.log('[goTo] next element:', next);
  if(!next) {console.log('[goTo] PAGE NOT FOUND'); return;}

  const cur=$('page-'+curPage);
  console.log('[goTo] cur element (curPage='+curPage+'):', cur);

  // save scroll position when leaving menu
  if(curPage==='menu') window._menuScrollTop=pages.scrollTop;

  curPage=name;
  if(name==='world'){updateWorld();if(!window._worldIv)window._worldIv=setInterval(()=>{if(curPage==='world')updateWorld();else{clearInterval(window._worldIv);window._worldIv=null;}},1000);}
  if(name==='weather'){
    setTimeout(()=>{
      if(wxData){ renderWeather(); }
      else { fetchWeather(); }
    }, 180);
  }
  if(name==='snake') initMusic();
  if(name==='marshall') initMarshallPage();
  if(name==='compass') startCompass();
  if(name==='safety') initSafety();
  if(name==='breath') initBreath();

  // fire page-specific init callbacks registered via _sakuPageInit
  if(window._sakuPageInit && window._sakuPageInit[name]){
    setTimeout(()=>{ if(curPage===name) window._sakuPageInit[name](); }, 200);
  }

  if(name==='terminal'){
    setTimeout(()=>{const ti=document.getElementById('term-input');if(ti)ti.focus();},220);
  }
  if(name!=='clock') showToast(PAGE_LABELS[name]||name.toUpperCase());

  // smooth cross-fade — guard against null cur
  if(cur && cur!==next){
    cur.style.transition='opacity .15s ease';
    cur.style.opacity='0';
  }
  setTimeout(()=>{
    console.log('[goTo] TIMEOUT - about to show page', name);
    console.log('[goTo] next.classList before:', next.className);
    console.log('[goTo] next computed style:', window.getComputedStyle(next).display, window.getComputedStyle(next).visibility);
    if(cur && cur!==next){
      cur.classList.add('hidden');
      cur.style.opacity='';cur.style.transition='';
    }
    next.classList.remove('hidden');
    next.classList.remove('fade-in');
    console.log('[goTo] next.classList after remove:', next.className);
    void next.offsetWidth;
    next.classList.add('fade-in');
    console.log('[goTo] next.classList after add fade-in:', next.className);
    console.log('[goTo] next computed style after:', window.getComputedStyle(next).display);
    if(name==='menu' && window._menuScrollTop){
      pages.scrollTop=window._menuScrollTop;
    } else if(name!=='menu'){
      pages.scrollTop=0;
    }
  },150);
}
function goToSmooth(name){
  const scr=document.querySelector('.screen');
  scr.style.transition='opacity .16s ease';
  scr.style.opacity='0';
  setTimeout(()=>{
    scr.style.opacity='';scr.style.transition='';
    goTo(name);
  },160);
}

document.querySelector('.screen').addEventListener('click',e=>{
  if(!isPowered) return;
  if(curPage==='clock'
    &&!e.target.closest('.sbtn')&&!e.target.closest('.analog-big')
    &&!e.target.closest('input,select,textarea,button')) goTo('menu');
  // always try to focus terminal input when on terminal page
  if(curPage==='terminal'){
    const ti=document.getElementById('term-input');
    if(ti&&document.activeElement!==ti)ti.focus();
  }
});
// delegate clicks for data-go (works for dynamically created pages too)
document.addEventListener('click',function(e){
  const el=e.target.closest('[data-go]');
  if(el&&el.dataset.go){e.stopPropagation();goTo(el.dataset.go);}
});

// ── INITIALIZATION ───────────────────────────────────────
// Initialize the app by displaying the clock page on load
function initApp(){
  console.log('[INIT]', 'curPage:', curPage, 'isPowered:', isPowered, 'page-clock:', $('page-clock'));
  if(isPowered && curPage === null) {
    console.log('[INIT] Calling goTo(clock)');
    goTo('clock');
    forceShowClockElements();
    // Force clock update after a delay
    setTimeout(() => {
      const clockTimeEl = $('clock-time');
      const clockDateEl = $('clock-date');
      console.log('[INIT] Clock elements:', {
        time: clockTimeEl,
        date: clockDateEl,
        timeContent: clockTimeEl?.textContent,
        dateContent: clockDateEl?.textContent,
        timeVisible: clockTimeEl?.offsetParent !== null
      });
    }, 500);
  }
}

if(document.readyState==='loading'){
  document.addEventListener('DOMContentLoaded',()=>{ setTimeout(initApp, 100); });
}else{
  setTimeout(initApp, 100);
}

// ── COLOR ────────────────────────────────────────────────
function setColor(c,instant){
  cfg.color=c;
  const r=parseInt(c.slice(1,3),16),g=parseInt(c.slice(3,5),16),b=parseInt(c.slice(5,7),16);
  // Set CSS vars immediately (transitions handle the visual smoothness)
  document.documentElement.style.setProperty('--g',c);
  document.documentElement.style.setProperty('--gd',`rgba(${r},${g},${b},.15)`);
  document.documentElement.style.setProperty('--gm',`rgba(${r},${g},${b},.45)`);
  document.documentElement.style.setProperty('--gs',`rgba(${r},${g},${b},.06)`);
  document.documentElement.style.setProperty('--gr',r);
  document.documentElement.style.setProperty('--gg',g);
  document.documentElement.style.setProperty('--gb',b);
  document.querySelectorAll('.sw').forEach(s=>s.classList.toggle('active',s.dataset.c===c));
  // Sync panels on next frame so CSS vars are applied first
  requestAnimationFrame(()=>_syncPanelColors(c,r,g,b));
}

// ── Sync all side panels to current color — called by setColor + after panel creation
function _syncPanelColors(c,rv,gv,bv){
  if(!c)c=cfg.color;
  if(rv===undefined){rv=parseInt(c.slice(1,3),16);gv=parseInt(c.slice(3,5),16);bv=parseInt(c.slice(5,7),16);}
  const r=rv,g=gv,b=bv;

  // ── SEC PANEL (right)
  const sp=document.getElementById('sec-panel');
  if(sp){
    sp.style.setProperty('--g',c);
    sp.style.setProperty('--gd',`rgba(${r},${g},${b},.14)`);
    sp.style.setProperty('--gm',`rgba(${r},${g},${b},.42)`);
    sp.style.setProperty('--gs',`rgba(${r},${g},${b},.05)`);
    sp.style.borderColor=`rgba(${r},${g},${b},.2)`;
    sp.style.borderLeftColor=`rgba(${r},${g},${b},.32)`;
    sp.style.background=`linear-gradient(175deg,
      rgba(${Math.min(255,Math.round(r*.10)+4)},${Math.min(255,Math.round(g*.10)+8)},${Math.min(255,Math.round(b*.14)+10)},1) 0%,
      rgba(${Math.min(255,Math.round(r*.06)+2)},${Math.min(255,Math.round(g*.06)+5)},${Math.min(255,Math.round(b*.10)+7)},1) 50%,
      rgba(${Math.min(255,Math.round(r*.04)+1)},${Math.min(255,Math.round(g*.04)+3)},${Math.min(255,Math.round(b*.07)+5)},1) 100%)`;
    const led=sp.querySelector('.sec-led');
    if(led){led.style.background=c;led.style.boxShadow=`0 0 6px ${c}`;}
    const gDot=sp.querySelector('.scd-g');
    if(gDot){gDot.style.background=`rgba(${r},${g},${b},.6)`;gDot.style.boxShadow=`0 0 4px rgba(${r},${g},${b},.3)`;}
    sp.querySelectorAll('.sec-line:not(.dim):not(.echo)').forEach(el=>el.style.color=`rgba(${r},${g},${b},.52)`);
    sp.querySelectorAll('.sec-line.ok').forEach(el=>el.style.color=`rgba(${r},${g},${b},.85)`);
    const prompt=sp.querySelector('.sec-prompt');if(prompt)prompt.style.color=`rgba(${r},${g},${b},.55)`;
    const input=sp.querySelector('.sec-input');if(input){input.style.color=c;input.style.caretColor=c;}
    const title=sp.querySelector('.sec-title');if(title)title.style.color=`rgba(${r},${g},${b},.5)`;
    const mode=sp.querySelector('.sec-mode');if(mode)mode.style.color=`rgba(${r},${g},${b},.45)`;
    const timeEl=sp.querySelector('#sec-time');if(timeEl)timeEl.style.color=`rgba(${r},${g},${b},.35)`;
    sp.querySelectorAll('.sec-footer span:not(.sec-bat-label)').forEach(el=>el.style.color=`rgba(${r},${g},${b},.22)`);
    const hdr=sp.querySelector('.sec-header');if(hdr)hdr.style.background=`rgba(${r},${g},${b},.04)`;
    const irow=sp.querySelector('.sec-input-row');if(irow)irow.style.background=`rgba(${r},${g},${b},.025)`;
    const sbar=sp.querySelector('.sec-statusbar');if(sbar)sbar.style.borderBottomColor=`rgba(${r},${g},${b},.08)`;
    // scrollbar
    const style=document.getElementById('sec-panel-style')||document.createElement('style');
    style.id='sec-panel-style';
    style.textContent=`#sec-panel .sec-log::-webkit-scrollbar-thumb{background:rgba(${r},${g},${b},.28);}`;
    if(!document.getElementById('sec-panel-style'))document.head.appendChild(style);
  }

  // ── EXPERT LEFT PANEL
  const ep=document.getElementById('expert-left');
  if(ep){
    ep.style.setProperty('--g',c);
    ep.style.setProperty('--gd',`rgba(${r},${g},${b},.14)`);
    ep.style.setProperty('--gm',`rgba(${r},${g},${b},.42)`);
    ep.style.setProperty('--gs',`rgba(${r},${g},${b},.05)`);
    ep.style.borderColor=`rgba(${r},${g},${b},.2)`;
    ep.style.borderRightColor=`rgba(${r},${g},${b},.32)`;
    // tinted background matching theme
    ep.style.background=`linear-gradient(175deg,
      rgba(${Math.min(255,Math.round(r*.10)+3)},${Math.min(255,Math.round(g*.10)+6)},${Math.min(255,Math.round(b*.14)+8)},1) 0%,
      rgba(${Math.min(255,Math.round(r*.06)+2)},${Math.min(255,Math.round(g*.06)+4)},${Math.min(255,Math.round(b*.10)+6)},1) 50%,
      rgba(${Math.min(255,Math.round(r*.04)+1)},${Math.min(255,Math.round(g*.04)+3)},${Math.min(255,Math.round(b*.07)+4)},1) 100%)`;
    const hdr=ep.querySelector('.exl-header');if(hdr)hdr.style.background=`rgba(${r},${g},${b},.04)`;
    // cut corner line color
    const styleId='expert-left-style';
    const estyl=document.getElementById(styleId)||document.createElement('style');
    estyl.id=styleId;
    estyl.textContent=`#expert-left::before{background:linear-gradient(315deg,transparent 50%,rgba(${r},${g},${b},.35) 50%);}
#expert-left .exl-srv-dot{background:rgba(${r},${g},${b},.35);}
#expert-left .exl-log::-webkit-scrollbar-thumb{background:rgba(${r},${g},${b},.25);}`;
    if(!document.getElementById(styleId))document.head.appendChild(estyl);
  }
}
window._syncPanelColors=_syncPanelColors;
function setAnalog(val){
  cfg.showAnalog=val;
  $('mode-digital').classList.toggle('hidden',val);
  $('mode-analog').classList.toggle('hidden',!val);
  $('tog-analog').textContent=val?'ON':'OFF';
}

// ── MOON PHASE SVG ───────────────────────────────────────
function getMoonPhase(d){
  const known=new Date(2000,0,6);
  const days=(d-known)/(864e5);
  const phase=((days%29.53)+29.53)%29.53; // 0=new, 14.76=full
  return phase;
}

function drawMoon(phase){
  const svg=$('moon-phase');if(!svg)return;
  const g=getComputedStyle(document.documentElement).getPropertyValue('--g').trim()||'#00ff88';
  const cx=12,cy=12,r=9;
  // phase: 0=new, 7.38=first quarter, 14.76=full, 22.14=last quarter
  // แปลงเป็น illumination fraction และ waxing/waning
  const norm=phase/29.53; // 0–1
  // angle สำหรับวาด terminator
  const angle=norm*Math.PI*2;
  // คำนวณ limb และ terminator
  // ด้านสว่าง: waxing=ขวา, waning=ซ้าย
  const waxing=norm<0.5;
  const k=Math.abs(Math.cos(angle)); // 1=new/full boundary, 0=quarter

  // วาด crescent/gibbous ด้วย SVG path
  // เทคนิค: วาดครึ่งวงกลมด้านสว่าง + ellipse terminator
  let path='';
  if(norm<0.01||norm>0.99){
    // New moon — วงกลมเล็กๆ จางๆ
    svg.innerHTML=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${g}" stroke-width="1" opacity=".25"/>`;
    return;
  }
  if(Math.abs(norm-0.5)<0.01){
    // Full moon
    svg.innerHTML=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${g}" opacity=".9"/>`;
    return;
  }

  // ครึ่งสว่าง arc (semicircle)
  // waxing: สว่างขวา, waning: สว่างซ้าย
  const rx_term=r*Math.abs(Math.cos(angle)); // รัศมี x ของ terminator ellipse

  if(waxing){
    // วาดจาก top→bottom ด้านขวา (สว่าง) + ellipse terminator โค้งเข้า
    path=`M ${cx} ${cy-r}
      A ${r} ${r} 0 0 1 ${cx} ${cy+r}
      A ${rx_term} ${r} 0 0 ${norm<0.25?1:0} ${cx} ${cy-r} Z`;
  } else {
    // waning: สว่างซ้าย
    const rx2=r*Math.abs(Math.cos(angle));
    path=`M ${cx} ${cy-r}
      A ${r} ${r} 0 0 0 ${cx} ${cy+r}
      A ${rx2} ${r} 0 0 ${norm<0.75?0:1} ${cx} ${cy-r} Z`;
  }

  svg.innerHTML=`
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${g}" stroke-width=".8" opacity=".2"/>
    <path d="${path}" fill="${g}" opacity=".88"/>`;
}

// ── BATTERY (จำลอง) ───────────────────────────────────────
const battStart=80+Math.floor(Math.random()*20);
const bootTime=Date.now();
function getBattery(){return Math.max(5,Math.round(battStart-(Date.now()-bootTime)/60000*0.25));}

// ── TIME SYNC ────────────────────────────────────────────
let timeOffset=0;
async function syncTime(){
  try{
    const t0=Date.now();
    const r=await fetch('https://worldtimeapi.org/api/ip',{cache:'no-store'});
    const t1=Date.now();
    const d=await r.json();
    timeOffset=new Date(d.datetime).getTime()+(t1-t0)/2-Date.now();
  }catch{ timeOffset=0; }
}
syncTime();
setInterval(syncTime,30*60*1000);
function getNow(){ return new Date(Date.now()+timeOffset); }

// Force clock area always visible/useful when a page transition or CSS race hides text unexpectedly
function forceShowClockElements(){
  const ct=$('clock-time');
  const cd=$('clock-date');
  const upt=$('clock-uptime');
  if(ct){ct.style.opacity='1';ct.style.color='var(--g)';}
  if(cd){cd.style.opacity='1';cd.style.color='var(--g)';}
  if(upt){upt.style.opacity='1';upt.style.color='var(--g)';}
  const pc=$('page-clock');
  if(pc && pc.classList.contains('hidden')) pc.classList.remove('hidden');
  if(curPage==='clock'){
    $('mode-digital')?.classList.remove('hidden');
    $('mode-analog')?.classList.add('hidden');
  }
}

// ── DATE LOCALE ──────────────────────────────────────────
const L={
  th:{days:['อาทิตย์','จันทร์','อังคาร','พุธ','พฤหัสบดี','ศุกร์','เสาร์'],
      mon:['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.']},
  en:{days:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],
      mon:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']},
  es:{days:['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'],
      mon:['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic']},
  ja:{days:['日','月','火','水','木','金','土'],
      mon:['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月']},
  de:{days:['So','Mo','Di','Mi','Do','Fr','Sa'],
      mon:['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez']},
  fr:{days:['Dim','Lun','Mar','Mer','Jeu','Ven','Sam'],
      mon:['Jan','Fév','Mar','Avr','Mai','Juin','Jul','Aoû','Sep','Oct','Nov','Déc']},
};
function formatDate(n){
  const l=L[cfg.lang]||L.en;
  const dw=n.getDay(),dd=n.getDate(),mo=n.getMonth(),yr=n.getFullYear();
  if(cfg.lang==='th') return `วัน${l.days[dw]}  ${dd} ${l.mon[mo]} ${yr+543}`;
  if(cfg.lang==='ja') return `${yr}年${l.mon[mo]}${dd}日 (${l.days[dw]})`;
  return `${l.days[dw]},  ${dd} ${l.mon[mo]} ${yr}`;
}

// ── RETRO QUOTES ─────────────────────────────────────────
const QUOTES=[
  'ALL YOUR BASE ARE BELONG TO US','WAKE UP, NEO... THE MATRIX HAS YOU',
  'THERE IS NO SPOON','HELLO, FRIEND. HELLO, FRIEND.',
  'sudo make me a sandwich',"IT'S DANGEROUS TO GO ALONE",
  'DO YOU WANT TO PLAY A GAME?','FOLLOW THE WHITE RABBIT',
  'ACCESSING MAINFRAME...','COFFEE.EXE HAS CRASHED',
  'REALITY.SYS CORRUPTED: REBOOT UNIVERSE? Y/N',
  'ERROR 404: SLEEP NOT FOUND','NEVER GONNA GIVE YOU UP',
  'sudo rm -rf /bad_ideas','HACK THE PLANET',
  '> LOADING DREAMS... 99%... FAILED','TRUST THE PROCESS.EXE',
];
let qIdx=Math.floor(Math.random()*QUOTES.length);
function nextQuote(){
  const el=$('retro-quote');if(!el)return;
  el.style.opacity='0';
  setTimeout(()=>{qIdx=(qIdx+1)%QUOTES.length;el.textContent='> '+QUOTES[qIdx];el.style.opacity='1';},500);
}
setTimeout(()=>{nextQuote();setInterval(nextQuote,8*60*1000);},800);

// ── WEATHER (OpenWeatherMap) ──────────────────────────────
let wxData=null,wxForecast=null,wxLat=null,wxLon=null;
const WX_ICONS={'01d':'☀️','01n':'🌙','02d':'⛅','02n':'⛅','03d':'☁️','03n':'☁️',
  '04d':'☁️','04n':'☁️','09d':'🌧️','09n':'🌧️','10d':'🌦️','10n':'🌧️',
  '11d':'⛈️','11n':'⛈️','13d':'❄️','13n':'❄️','50d':'🌫️','50n':'🌫️'};

async function fetchWeather(cityName=null){
  const ld=$('weather-loading'),mn=$('weather-main'),er=$('weather-err');
  const showLoad=()=>{if(ld)ld.classList.remove('hidden');if(mn)mn.classList.add('hidden');if(er)er.classList.add('hidden');};
  const showErr=(msg)=>{if(ld)ld.classList.add('hidden');if(mn)mn.classList.add('hidden');if(er){er.classList.remove('hidden');er.textContent=`ERR: ${msg}`;}};
  showLoad();
  try{
    let url;
    if(cityName){
      url=`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityName)}&appid=${OWM_KEY}&units=metric&lang=th`;
    } else {
      try{
        const pos=await new Promise((res,rej)=>navigator.geolocation.getCurrentPosition(res,rej,{timeout:6000,maximumAge:300000}));
        wxLat=pos.coords.latitude;wxLon=pos.coords.longitude;
        url=`https://api.openweathermap.org/data/2.5/weather?lat=${wxLat}&lon=${wxLon}&appid=${OWM_KEY}&units=metric&lang=th`;
      }catch{
        // GPS fail → fallback Bangkok
        url=`https://api.openweathermap.org/data/2.5/weather?q=Bangkok&appid=${OWM_KEY}&units=metric&lang=th`;
      }
    }
    const cur=await fetch(url).then(r=>r.json());
    if(cur.cod&&cur.cod!==200) throw new Error(cur.message||'API error '+cur.cod);
    wxLat=cur.coord.lat;wxLon=cur.coord.lon;
    const fc=await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${wxLat}&lon=${wxLon}&appid=${OWM_KEY}&units=metric&lang=th`).then(r=>r.json());
    wxData=cur;wxForecast=fc;
    const tempEl=$('clock-temp');if(tempEl) tempEl.textContent=`${Math.round(cur.main.temp)}°C`;
    renderWeather();
  }catch(e){
    showErr(e.message||'โหลดข้อมูลไม่ได้');
  }
}
setTimeout(()=>{
  const btn=$('wx-search-btn'),inp=$('wx-search');
  if(btn&&inp){
    const doSearch=()=>{
      const v=inp.value.trim();if(!v)return;
      $('weather-loading').classList.remove('hidden');
      $('weather-main').classList.add('hidden');
      $('weather-err').classList.add('hidden');
      fetchWeather(v);
    };
    btn.addEventListener('click',e=>{e.stopPropagation();doSearch();});
    inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.stopPropagation();doSearch();}});
  }
},200);
// fetch weather on first visit to weather page (handled in goTo)
// refresh every 15 min if data already loaded
setInterval(()=>{ if(wxData) fetchWeather(); },15*60*1000);

function renderWeather(){
  if(!wxData){
    const ld=$('weather-loading');
    if(ld) ld.classList.remove('hidden');
    return;
  }
  $('weather-loading').classList.add('hidden');
  $('weather-err').classList.add('hidden');
  $('weather-main').classList.remove('hidden');
  const w=wxData;
  $('weather-loc').textContent=`${w.name}, ${w.sys.country}`;
  $('weather-icon').textContent=WX_ICONS[w.weather[0].icon]||'🌡️';
  $('weather-temp-big').textContent=`${Math.round(w.main.temp)}°C`;
  $('weather-desc').textContent=w.weather[0].description;

  const sr=new Date(w.sys.sunrise*1000),ss=new Date(w.sys.sunset*1000);
  const fmt=d=>`${pad(d.getHours())}:${pad(d.getMinutes())}`;

  const DETAILS={
    'FEELS LIKE':{val:`${Math.round(w.main.feels_like)}°C`,desc:`อุณหภูมิที่รู้สึกได้จริง\nต่ำกว่า ${Math.round(w.main.temp)}°C เพราะ wind chill หรือ humidity`},
    'HUMIDITY':  {val:`${w.main.humidity}%`,desc:`ความชื้นสัมพัทธ์\n>80% = อึดอัด  60-80% = สบาย  <40% = แห้ง`},
    'WIND':      {val:`${Math.round(w.wind.speed*3.6)} km/h`,desc:`ทิศทาง: ${w.wind.deg!=null?w.wind.deg+'°':'-'}\nกระโชก: ${w.wind.gust?Math.round(w.wind.gust*3.6)+' km/h':'ไม่มี'}`},
    'PRESSURE':  {val:`${w.main.pressure} hPa`,desc:`ความกดอากาศ\n>1013 hPa = อากาศดี\n<1000 hPa = อาจมีพายุ`},
    'VISIBILITY':{val:`${(w.visibility/1000).toFixed(1)} km`,desc:`ทัศนวิสัย\n>10km = ชัดเจน  <1km = หมอกหนา`},
    'CLOUDS':    {val:`${w.clouds.all}%`,desc:`ปริมาณเมฆ\n0% = แจ่มใส  100% = มืดครึ้ม`},
    'SUNRISE':   {val:fmt(sr),desc:`พระอาทิตย์ขึ้น\nกลางวัน ${Math.round((w.sys.sunset-w.sys.sunrise)/3600*10)/10} ชั่วโมง`},
    'SUNSET':    {val:fmt(ss),desc:`พระอาทิตย์ตก\nชั่วโมงทอง ~30 นาทีหลังตก`},
    'MIN/MAX':   {val:`${Math.round(w.main.temp_min)}°/${Math.round(w.main.temp_max)}°`,desc:`อุณหภูมิต่ำสุด/สูงสุดวันนี้`},
    'GROUND LVL':{val:`${w.main.grnd_level||w.main.sea_level||'-'} hPa`,desc:`ความกดอากาศระดับพื้นดิน`},
  };

  const grid=$('weather-grid');grid.innerHTML='';
  const extra=$('weather-extra');extra.innerHTML='';
  let openKey=null;
  const detailPanel=document.createElement('div');
  detailPanel.className='wx-detail-panel';
  detailPanel.id='wx-detail';

  Object.entries(DETAILS).forEach(([label,info],i)=>{
    const container=i<6?grid:extra;
    const item=document.createElement('div');
    item.className='wg-item clickable';
    item.innerHTML=`<div class="wg-label">${label}</div><div class="wg-val">${info.val}</div>`;
    item.addEventListener('click',e=>{
      e.stopPropagation();
      if(openKey===label){detailPanel.classList.remove('open');openKey=null;return;}
      openKey=label;
      detailPanel.innerHTML=`<div class="wx-detail-title">${label}</div><div class="wx-detail-val">${info.val}</div><div class="wx-detail-desc">${info.desc.replace(/\n/g,'<br>')}</div>`;
      detailPanel.classList.add('open');
      item.after(detailPanel);
    });
    container.appendChild(item);
  });
  grid.appendChild(detailPanel);

  const fc=$('weather-forecast');fc.innerHTML='';
  if(wxForecast){
    const DN=['SUN','MON','TUE','WED','THU','FRI','SAT'];
    const seen=new Set();
    wxForecast.list.forEach(item=>{
      const d=new Date(item.dt*1000),dk=d.toDateString();
      if(seen.has(dk)||seen.size>=5)return;
      if(d.getHours()>=11&&d.getHours()<=14){
        seen.add(dk);
        fc.innerHTML+=`<div class="wf-day"><div class="wf-name">${DN[d.getDay()]}</div><div class="wf-icon">${WX_ICONS[item.weather[0].icon]||'🌡️'}</div><div class="wf-temp">${Math.round(item.main.temp)}°</div><div class="wf-rain">${item.pop?Math.round(item.pop*100)+'%':''}</div></div>`;
      }
    });
  }
}

// ── ANALOG / COMPASS TICKS ───────────────────────────────
(function(){
  const g=$('a-ticks');
  for(let i=0;i<60;i++){
    const a=(i/60)*360-90,rad=Math.PI/180,big=i%5===0,ri=big?76:82,ro=90;
    const x1=100+ri*Math.cos(a*rad),y1=100+ri*Math.sin(a*rad);
    const x2=100+ro*Math.cos(a*rad),y2=100+ro*Math.sin(a*rad);
    const l=document.createElementNS('http://www.w3.org/2000/svg','line');
    l.setAttribute('x1',x1);l.setAttribute('y1',y1);l.setAttribute('x2',x2);l.setAttribute('y2',y2);
    l.setAttribute('class',big?'a-tick-h':'a-tick-m');
    g.appendChild(l);
  }
})();
(function(){
  const g=$('c-ticks');
  for(let i=0;i<72;i++){
    const a=(i/72)*360-90,rad=Math.PI/180,big=i%9===0,ri=big?76:83,ro=90;
    const x1=100+ri*Math.cos(a*rad),y1=100+ri*Math.sin(a*rad);
    const x2=100+ro*Math.cos(a*rad),y2=100+ro*Math.sin(a*rad);
    const l=document.createElementNS('http://www.w3.org/2000/svg','line');
    l.setAttribute('x1',x1);l.setAttribute('y1',y1);l.setAttribute('x2',x2);l.setAttribute('y2',y2);
    l.setAttribute('class',big?'c-tick-main':'c-tick-sub');
    g.appendChild(l);
  }
})();
function rotHand(el,deg){el.setAttribute('transform',`rotate(${deg},100,100)`);}

// ── CLOCK rAF ────────────────────────────────────────────
let lastSec=-1;
function clockFrame(){
  requestAnimationFrame(clockFrame);
  if(!isPowered) return;
  const n=getNow();
  const h=n.getHours(),m=n.getMinutes(),s=n.getSeconds(),ms=n.getMilliseconds();
  rotHand($('a-s'),(s+ms/1000)*6);
  rotHand($('a-m'),(m+s/60)*6);
  rotHand($('a-h'),((h%12)+(m/60))*30);
  if(s!==lastSec){
    lastSec=s;
    let dh=h,sfx='';
    if(cfg.use12H){sfx=h>=12?' PM':' AM';dh=h%12||12;}
    const timeStr=`${pad(dh)}:${pad(m)}:${pad(s)}${sfx}`;
    const clockTimeEl=$('clock-time');
    if(clockTimeEl) {
      clockTimeEl.textContent=timeStr;
      clockTimeEl.style.opacity='1';
      clockTimeEl.style.color='var(--g)';
      if(curPage==='clock' && clockTimeEl.offsetParent===null){
        console.warn('[clockFrame] clock-time hidden; forcing clock page visible');
        forceShowClockElements();
      }
      if(lastSec===0) console.log('[clockFrame] Updated clock to:', timeStr, 'element visible:', clockTimeEl.offsetParent !== null);
    }
    const ds=formatDate(n);
    $('clock-date').textContent=ds;
    $('clock-date-analog').textContent=ds;
    drawMoon(getMoonPhase(n));
    const up=Math.floor((Date.now()-bootTime)/1000);
    $('clock-uptime').textContent=`UP ${pad(Math.floor(up/3600))}:${pad(Math.floor((up%3600)/60))}:${pad(up%60)}`;
    const batt=getBattery();
    const bEl=$('clock-batt');
    bEl.textContent=`BAT ${batt}%`;bEl.classList.toggle('low',batt<=20);
    const dayPct=((h*3600+m*60+s)/86400*100).toFixed(1);
    $('day-bar').style.width=dayPct+'%';$('day-pct').textContent=dayPct+'%';
    checkAlarms(h,m,s);
  }
}
clockFrame();

// ── STOPWATCH ────────────────────────────────────────────
let swRun=false,swStart=0,swEl=0,swRaf=null,lapN=0,lastLap=0;
function fmtSW(ms){return `${pad(Math.floor(ms/60000))}:${pad(Math.floor((ms%60000)/1000))}.${pad(Math.floor((ms%1000)/10))}`;}
function swFrame(){swEl=Date.now()-swStart;$('sw-time').textContent=fmtSW(swEl);if(swRun)swRaf=requestAnimationFrame(swFrame);}
$('sw-start').addEventListener('click',e=>{
  e.stopPropagation();
  if(!swRun){swStart=Date.now()-swEl;swRun=true;swRaf=requestAnimationFrame(swFrame);$('sw-start').textContent='⏸ PAUSE';}
  else{cancelAnimationFrame(swRaf);swRun=false;$('sw-start').textContent='► RESUME';}
});
$('sw-lap').addEventListener('click',e=>{
  e.stopPropagation();if(!swEl)return;
  lapN++;const lapMs=swEl-lastLap;lastLap=swEl;
  const d=document.createElement('div');d.className='lap-item';
  d.innerHTML=`<span>LAP ${pad(lapN)}</span><span>${fmtSW(lapMs)}</span><span style="opacity:.4">${fmtSW(swEl)}</span>`;
  $('lap-list').prepend(d);
});
$('sw-reset').addEventListener('click',e=>{
  e.stopPropagation();cancelAnimationFrame(swRaf);
  swRun=false;swEl=0;lapN=0;lastLap=0;
  $('sw-time').textContent='00:00.000';$('sw-start').textContent='► START';$('lap-list').innerHTML='';
});

// ── TIMER ────────────────────────────────────────────────
let tH=0,tM=5,tS=0,tLeft=0,tTotal=0,tRun=false,tIv=null;
const RING_C=2*Math.PI*60;
function fmtT(s){return `${pad(Math.floor(s/3600))}:${pad(Math.floor((s%3600)/60))}:${pad(s%60)}`;}
function setRing(f){$('ring-fg').style.strokeDashoffset=RING_C*(1-f);$('ring-fg').classList.toggle('danger',f<0.15);}
function refreshT(){$('t-h').textContent=pad(tH);$('t-m').textContent=pad(tM);$('t-s').textContent=pad(tS);}
refreshT();
document.querySelectorAll('.tarr').forEach(b=>b.addEventListener('click',e=>{
  e.stopPropagation();const t=b.dataset.t,d=parseInt(b.dataset.d);
  if(t==='h')tH=(tH+d+24)%24;if(t==='m')tM=(tM+d+60)%60;if(t==='s')tS=(tS+d+60)%60;refreshT();
}));
$('timer-start').addEventListener('click',e=>{
  e.stopPropagation();tTotal=tH*3600+tM*60+tS;if(!tTotal)return;
  tLeft=tTotal;tRun=true;
  $('timer-set').classList.add('hidden');$('timer-countdown').classList.remove('hidden');
  $('timer-start').classList.add('hidden');$('timer-pause').classList.remove('hidden');$('timer-reset-btn').classList.remove('hidden');
  $('timer-disp').textContent=fmtT(tLeft);setRing(1);
  tIv=setInterval(()=>{
    tLeft--;$('timer-disp').textContent=fmtT(tLeft);setRing(tLeft/tTotal);
    if(tLeft<=0){clearInterval(tIv);tRun=false;$('timer-disp').textContent='⏰ DONE';beep(3);}
  },1000);
});
$('timer-pause').addEventListener('click',e=>{
  e.stopPropagation();
  if(tRun){clearInterval(tIv);tRun=false;$('timer-pause').textContent='► RESUME';}
  else{tIv=setInterval(()=>{tLeft--;$('timer-disp').textContent=fmtT(tLeft);setRing(tLeft/tTotal);
    if(tLeft<=0){clearInterval(tIv);tRun=false;$('timer-disp').textContent='⏰ DONE';beep(3);}
  },1000);tRun=true;$('timer-pause').textContent='⏸ PAUSE';}
});
$('timer-reset-btn').addEventListener('click',e=>{
  e.stopPropagation();clearInterval(tIv);tRun=false;tLeft=0;
  $('timer-countdown').classList.add('hidden');$('timer-set').classList.remove('hidden');
  $('timer-start').classList.remove('hidden');$('timer-pause').classList.add('hidden');$('timer-reset-btn').classList.add('hidden');
  $('timer-pause').textContent='⏸ PAUSE';$('ring-fg').classList.remove('danger');
});

// ── ALARM ────────────────────────────────────────────────
let alarms=[],alarmId=0,ringingId=null;
function renderAlarms(){
  const list=$('alarm-list');list.innerHTML='';
  if(!alarms.length){list.innerHTML='<div style="font-size:12px;color:var(--g);opacity:.28;letter-spacing:2px;font-family:var(--f2)">NO ALARMS SET</div>';return;}
  alarms.forEach(al=>{
    const d=document.createElement('div');d.className='al-entry'+(al.ringing?' ringing':'');d.id='al-'+al.id;
    d.innerHTML=`<div class="al-info"><span class="al-t">${pad(al.h)}:${pad(al.m)}</span><span class="al-l">${al.label||'ALARM'}</span></div>
      <div class="al-btns"><button class="altog ${al.on?'on':''}" data-id="${al.id}">${al.on?'● ON':'○ OFF'}</button><button class="aldel" data-id="${al.id}">✕</button></div>`;
    list.appendChild(d);
  });
  list.querySelectorAll('.altog').forEach(b=>b.addEventListener('click',e=>{
    e.stopPropagation();const a=alarms.find(x=>x.id==b.dataset.id);if(a){a.on=!a.on;renderAlarms();}
  }));
  list.querySelectorAll('.aldel').forEach(b=>b.addEventListener('click',e=>{
    e.stopPropagation();alarms=alarms.filter(x=>x.id!=b.dataset.id);renderAlarms();
  }));
}
renderAlarms();
$('alarm-add-btn').addEventListener('click',e=>{
  e.stopPropagation();const v=$('alarm-time-inp').value;if(!v)return;
  const [h,m]=v.split(':').map(Number);
  alarms.push({id:alarmId++,h,m,label:$('alarm-lbl-inp').value.trim().toUpperCase()||'',on:true,ringing:false});
  renderAlarms();$('alarm-time-inp').value='';$('alarm-lbl-inp').value='';
});
function checkAlarms(h,m,s){
  if(s!==0)return;
  alarms.forEach(al=>{
    if(al.on&&al.h===h&&al.m===m&&ringingId!==al.id){
      ringingId=al.id;al.ringing=true;renderAlarms();
      $('alarm-msg').textContent=`🔔 ${al.label||pad(al.h)+':'+pad(al.m)}`;
      beep(4);
      setTimeout(()=>{al.ringing=false;ringingId=null;$('alarm-msg').textContent='';renderAlarms();},12000);
    }
  });
}

// ── WORLD ────────────────────────────────────────────────
const ZONES=[
  {city:'BANGKOK',tz:'Asia/Bangkok'},{city:'TOKYO',tz:'Asia/Tokyo'},
  {city:'SINGAPORE',tz:'Asia/Singapore'},{city:'DUBAI',tz:'Asia/Dubai'},
  {city:'LONDON',tz:'Europe/London'},{city:'NEW YORK',tz:'America/New_York'},
  {city:'LA',tz:'America/Los_Angeles'},{city:'SYDNEY',tz:'Australia/Sydney'},
];
const LOCAL_TZ=Intl.DateTimeFormat().resolvedOptions().timeZone;
function getOff(tz,now){
  const a=new Date(now.toLocaleString('en-US',{timeZone:tz}));
  const b=new Date(now.toLocaleString('en-US',{timeZone:'UTC'}));
  return Math.round((a-b)/3600000);
}
function updateWorld(){
  const now=getNow(),list=$('world-list');list.innerHTML='';
  ZONES.forEach(z=>{
    const t=now.toLocaleTimeString('en-GB',{timeZone:z.tz,hour:'2-digit',minute:'2-digit',second:'2-digit'});
    const off=getOff(z.tz,now),loff=getOff(LOCAL_TZ,now);
    const diff=off-loff,ds=diff===0?'±0':(diff>0?`+${diff}`:String(diff));
    const d=document.createElement('div');d.className='wentry'+(z.tz===LOCAL_TZ?' local':'');
    d.innerHTML=`<span class="wcity">${z.city}</span><span class="wtime">${t}</span><span class="wdiff">${ds}h</span>`;
    list.appendChild(d);
  });
}

// ── COMPASS ──────────────────────────────────────────────
const DIRS=['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'];
let compassStarted=false,compassSimIv=null,compassSimDeg=0;
// reset compass state when leaving page so permission btn shows again if needed
function resetCompass(){
  compassStarted=false;
  clearInterval(compassSimIv);compassSimIv=null;
  window.removeEventListener('deviceorientationabsolute',window._compassHandler,true);
  window.removeEventListener('deviceorientation',window._compassHandler,true);
}
function startCompass(){
  if(compassStarted)return;
  compassStarted=true;
  window.smoothCompassStart();

  const note=$('compass-note');
  const permBtn=$('compass-perm-btn');

  function setNote(txt,ok){
    if(note)note.textContent=txt;
    if(note)note.style.color=ok?'var(--g)':'rgba(255,180,60,.7)';
  }

  // ── Apply sensor reading
  let gotReal=false,lastAlpha=null;
  function applyOrientation(e){
    // webkitCompassHeading = iOS true heading (0=North)
    // alpha = Android/desktop (0=points toward alpha=0, not reliable north without absolute)
    let deg=null;
    if(e.webkitCompassHeading!=null&&e.webkitCompassHeading!==undefined){
      deg=e.webkitCompassHeading; // iOS
    } else if(e.alpha!=null){
      // Android: alpha is azimuth but 0 ≠ North unless absolute
      deg=(360-e.alpha+360)%360;
    }
    if(deg===null)return;
    if(!gotReal){
      gotReal=true;
      setNote('SENSOR ACTIVE',true);
      if(permBtn)permBtn.style.display='none';
      clearInterval(compassSimIv);
    }
    window.smoothCompassSet(deg);
  }

  // ── Start listening
  function startListening(){
    window.addEventListener('deviceorientationabsolute',applyOrientation,true);
    window.addEventListener('deviceorientation',applyOrientation,true);
    // fallback to sim if no real data within 2.5s
    setTimeout(()=>{
      if(!gotReal){
        setNote('SIMULATION MODE',false);
        simCompass();
      }
    },2500);
  }

  // ── iOS 13+ requires explicit user permission
  if(typeof DeviceOrientationEvent!=='undefined'&&
     typeof DeviceOrientationEvent.requestPermission==='function'){
    // Show permission button — must be triggered by user gesture
    setNote('เข็มทิศต้องการอนุญาต',false);
    if(permBtn){
      permBtn.style.display='';
      permBtn.onclick=function(e){
        e.stopPropagation();
        DeviceOrientationEvent.requestPermission()
          .then(state=>{
            if(state==='granted'){
              permBtn.style.display='none';
              setNote('SENSOR ACTIVE',true);
              startListening();
            } else {
              setNote('PERMISSION DENIED → SIM',false);
              if(permBtn)permBtn.style.display='none';
              simCompass();
            }
          })
          .catch(()=>{
            setNote('ERR → SIMULATION',false);
            if(permBtn)permBtn.style.display='none';
            simCompass();
          });
      };
    }
  } else if(window.DeviceOrientationEvent){
    // Android / desktop — just start
    setNote('กำลังเชื่อมต่อ...',false);
    startListening();
  } else {
    // No sensor support
    setNote('SIMULATION MODE',false);
    simCompass();
  }
}
function simCompass(){
  $('compass-note').textContent='SIMULATION MODE';
  clearInterval(compassSimIv);
  compassSimIv=setInterval(()=>{
    compassSimDeg=(compassSimDeg+1.2)%360;
    window.smoothCompassSet(compassSimDeg); // smooth
  },40);
}
window.updateCompassUI = function updateCompassUI(deg){
  const d=$('compass-deg');const r=$('compass-dir');
  if(d)d.textContent=`${Math.round(deg)}°`;
  if(r)r.textContent=DIRS[Math.round(deg/22.5)%16];
};

// ── SAFETY ───────────────────────────────────────────────
let sosTimer=null, sosProgress=0, sosRaf=null;
const SOS_CIRC=163.36;

function initSafety(){
  // โหลดข้อมูลที่บันทึกไว้
  ['blood','allergy','contact','condition'].forEach(k=>{
    const el=$(`si-${k}`);
    if(el) el.value=localStorage.getItem(`saku_${k}`)||'';
  });

  // เบอร์ฉุกเฉิน — แสดง toast แทนโทรจริง
  document.querySelectorAll('.safety-num-btn').forEach(btn=>{
    if(btn._bound) return;
    btn._bound=true;
    btn.addEventListener('click',e=>{
      e.stopPropagation();
      const tel=btn.dataset.tel;
      const label=btn.querySelector('.sn-label')?.textContent||'';
      showToast(`📞 ${tel} — ${label}`);
      beep(1);
    });
  });

  // SOS button — กดค้าง
  const sosBtn=$('safety-sos');
  if(sosBtn&&!sosBtn._bound){
    sosBtn._bound=true;
    const ring=$('sos-ring-fg');
    const msg=$('safety-msg');

    const startSOS=()=>{
      sosProgress=0;sosBtn.classList.add('active');
      msg.textContent='กำลังนับ...';
      const start=Date.now();
      const tick=()=>{
        sosProgress=Math.min((Date.now()-start)/3000,1);
        if(ring) ring.style.strokeDashoffset=SOS_CIRC*(1-sosProgress);
        if(sosProgress>=1){
          triggerSOS();
        } else {
          sosRaf=requestAnimationFrame(tick);
        }
      };
      sosRaf=requestAnimationFrame(tick);
    };
    const cancelSOS=()=>{
      cancelAnimationFrame(sosRaf);
      sosBtn.classList.remove('active');
      if(sosProgress<1){msg.textContent='';if(ring)ring.style.strokeDashoffset=SOS_CIRC;}
    };
    sosBtn.addEventListener('mousedown',startSOS);
    sosBtn.addEventListener('touchstart',e=>{e.preventDefault();startSOS();},{passive:false});
    sosBtn.addEventListener('mouseup',cancelSOS);
    sosBtn.addEventListener('mouseleave',cancelSOS);
    sosBtn.addEventListener('touchend',cancelSOS);
  }

  // save info
  const saveBtn=$('si-save');
  if(saveBtn&&!saveBtn._bound){
    saveBtn._bound=true;
    saveBtn.addEventListener('click',e=>{
      e.stopPropagation();
      ['blood','allergy','contact','condition'].forEach(k=>{
        const el=$(`si-${k}`);
        if(el) localStorage.setItem(`saku_${k}`,el.value);
      });
      showToast('บันทึกแล้ว ✓');
    });
  }

  // tools
  const toolFlash=$('tool-flashlight');
  if(toolFlash&&!toolFlash._bound){
    toolFlash._bound=true;
    let flashOn=false;
    toolFlash.addEventListener('click',e=>{
      e.stopPropagation();
      flashOn=!flashOn;
      const st=$('fl-status');
      toolFlash.classList.toggle('active',flashOn);
      if(st){st.textContent=flashOn?'ON':'OFF';st.classList.toggle('on',flashOn);}
      // ลอง torch API (มือถือ)
      if(navigator.mediaDevices){
        navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}})
          .then(s=>{const t=s.getVideoTracks()[0];if(t&&t.applyConstraints)t.applyConstraints({advanced:[{torch:flashOn}]});})
          .catch(()=>{});
      }
    });
  }

  const toolCompass=$('tool-compass-quick');
  if(toolCompass&&!toolCompass._bound){
    toolCompass._bound=true;
    toolCompass.addEventListener('click',e=>{e.stopPropagation();goTo('compass');});
  }

  const toolLoc=$('tool-location');
  if(toolLoc&&!toolLoc._bound){
    toolLoc._bound=true;
    toolLoc.addEventListener('click',e=>{
      e.stopPropagation();
      const st=$('loc-status');
      if(st)st.textContent='...';
      navigator.geolocation.getCurrentPosition(pos=>{
        const {latitude:lat,longitude:lon}=pos.coords;
        const txt=`${lat.toFixed(5)},${lon.toFixed(5)}`;
        if(st){st.textContent='✓';st.classList.add('on');}
        // copy to clipboard
        navigator.clipboard?.writeText(txt).catch(()=>{});
        showToast(`${txt} (คัดลอกแล้ว)`);
      },()=>{if(st)st.textContent='ERR';});
    });
  }

  const toolBreath=$('tool-breath');
  if(toolBreath&&!toolBreath._bound){
    toolBreath._bound=true;
    toolBreath.addEventListener('click',e=>{e.stopPropagation();goTo('breath');});
  }
}

function triggerSOS(){
  const msg=$('safety-msg');
  const ring=$('sos-ring-fg');
  if(ring) ring.style.strokeDashoffset=0;
  msg.textContent='⚠ SOS ส่งแล้ว!';
  beep(5);
  // เปิดหน้า call ตำรวจ
  const info=['blood','allergy','contact','condition'].map(k=>
    `${k}: ${localStorage.getItem('saku_'+k)||'-'}`).join(' | ');
  showToast('SOS: โทร 191');
  setTimeout(()=>{window.location.href='tel:191';},1500);
  setTimeout(()=>{
    if(msg)msg.textContent='';
    if(ring)ring.style.strokeDashoffset=SOS_CIRC;
    $('safety-sos')?.classList.remove('active');
  },4000);
}

// ── BREATHING EXERCISE ────────────────────────────────────
let breathPhase=0,breathIv=null,breathRunning=false;
const BREATH_CIRC=314.16;
const BREATH_PHASES=[
  {label:'หายใจเข้า',dur:4,from:BREATH_CIRC,to:0},
  {label:'ค้างไว้',dur:4,from:0,to:0},
  {label:'หายใจออก',dur:4,from:0,to:BREATH_CIRC},
];

function initBreath(){
  const ring=$('breath-ring');
  const txt=$('breath-text');
  const phase=$('breath-phase');
  const startBtn=$('breath-start');
  const stopBtn=$('breath-stop');
  if(!ring||startBtn._bound)return;
  startBtn._bound=true;

  startBtn.addEventListener('click',e=>{
    e.stopPropagation();
    breathRunning=true;breathPhase=0;
    startBtn.classList.add('hidden');stopBtn.classList.remove('hidden');
    runBreathPhase();
  });
  stopBtn.addEventListener('click',e=>{
    e.stopPropagation();
    clearInterval(breathIv);breathRunning=false;
    startBtn.classList.remove('hidden');stopBtn.classList.add('hidden');
    if(txt)txt.textContent='กด START';
    if(phase)phase.textContent='';
    if(ring)ring.style.strokeDashoffset=BREATH_CIRC;
    if(ring)ring.style.transition='none';
  });
}

function runBreathPhase(){
  if(!breathRunning)return;
  const p=BREATH_PHASES[breathPhase%3];
  const ring=$('breath-ring');
  const txt=$('breath-text');
  const phaseEl=$('breath-phase');
  let count=p.dur;
  if(txt)txt.textContent=count;
  if(phaseEl)phaseEl.textContent=p.label;
  if(ring){
    ring.style.transition=`stroke-dashoffset ${p.dur}s linear`;
    ring.style.strokeDashoffset=p.to;
  }
  clearInterval(breathIv);
  breathIv=setInterval(()=>{
    count--;
    if(txt)txt.textContent=count;
    if(count<=0){
      clearInterval(breathIv);
      breathPhase++;
      setTimeout(runBreathPhase,200);
    }
  },1000);
}

// ── MUSIC PLAYER — simple iframe ────────────────────────
let musVisRaf=null,musIsPlaying=false;

function extractYtId(url){
  url=(url||'').trim();
  if(/^[a-zA-Z0-9_-]{11}$/.test(url))return url;
  const m=url.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/);
  return m?m[1]:null;
}

function loadYtIframe(videoId){
  const frame=document.getElementById('mus-iframe');
  if(!frame)return;
  frame.src='https://www.youtube.com/embed/'+videoId+
    '?controls=1&rel=0&playsinline=1&autoplay=0';
  setMusStatus('⣾ LOADING: '+videoId);
  musIsPlaying=false;
  drawVisualizer();
}

function initMusic(){
  // LOAD button
  const loadBtn=document.getElementById('mus-load');
  if(loadBtn&&!loadBtn._bound){
    loadBtn._bound=true;
    loadBtn.addEventListener('click',function(e){
      e.stopPropagation();
      const raw=(document.getElementById('mus-url')||{}).value||'';
      const id=extractYtId(raw.trim());
      if(!id){setMusStatus('ERR: ไม่ใช่ลิงก์ YouTube ครับ');return;}
      loadYtIframe(id);
    });
  }

  // mark playing when iframe loads → visualizer animates
  const frame=document.getElementById('mus-iframe');
  if(frame&&!frame._visBound){
    frame._visBound=true;
    frame.addEventListener('load',function(){
      setTimeout(()=>{musIsPlaying=true;},1000);
    });
    // already loaded
    if(frame.src)setTimeout(()=>{musIsPlaying=true;},1200);
  }

  // URL input — Enter key
  const urlInp=document.getElementById('mus-url');
  if(urlInp&&!urlInp._musBound){
    urlInp._musBound=true;
    urlInp.addEventListener('keydown',function(e){
      e.stopPropagation();
      if(e.key==='Enter'){
        const id=extractYtId(this.value.trim());
        if(id)loadYtIframe(id);
      }
    });
    urlInp.addEventListener('click',e=>e.stopPropagation());
  }

  // Preset buttons
  document.querySelectorAll('.amb-btn[data-ytid]').forEach(b=>{
    if(b._bound)return;b._bound=true;
    b.addEventListener('click',function(e){
      e.stopPropagation();
      document.querySelectorAll('.amb-btn[data-ytid]').forEach(x=>x.classList.remove('active'));
      b.classList.add('active');
      const id=b.dataset.ytid;
      loadYtIframe(id);
      const urlInp=document.getElementById('mus-url');
      if(urlInp)urlInp.value='https://youtu.be/'+id;
    });
  });

  drawVisualizer();
}

// ── Visualizer idle animation
function drawVisualizer(){
  if(musVisRaf){cancelAnimationFrame(musVisRaf);musVisRaf=null;}
  const cv=document.getElementById('mus-visualizer');
  if(!cv)return;
  const dpr=window.devicePixelRatio||1;
  const H=24;
  const BARS=52;
  let bars=new Float32Array(BARS).fill(0.05);
  let targets=new Float32Array(BARS).fill(0.05);
  let peaks=new Float32Array(BARS).fill(0);
  let peakHold=new Int32Array(BARS).fill(0);

  function draw(){
    const W=cv.offsetWidth||220;
    if(cv.width!==Math.floor(W*dpr)){cv.width=Math.floor(W*dpr);cv.height=H*dpr;}
    const ctx=cv.getContext('2d');
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,W,H);

    const g=getComputedStyle(document.documentElement).getPropertyValue('--g').trim()||'#00ff88';
    const gd=getComputedStyle(document.documentElement).getPropertyValue('--gd').trim()||'rgba(0,255,136,.1)';
    const t=Date.now()/1000;

    for(let i=0;i<BARS;i++){
      const freq=i/BARS;
      if(musIsPlaying){
        // simulate realistic spectrum: bass peaks, mid energy, hi detail
        const bass=freq<0.2?(0.5+0.5*Math.abs(Math.sin(t*3.1+i*.8))):0;
        const mid=freq>=0.2&&freq<0.65?(0.2+0.55*Math.abs(Math.sin(t*4.2+i*.55))*Math.abs(Math.sin(t*1.8+i*.3))):0;
        const hi=freq>=0.65?(0.05+0.22*Math.abs(Math.sin(t*6+i*.4))):0;
        targets[i]=Math.min(1,bass+mid+hi);
      } else {
        targets[i]=0.04+0.08*Math.abs(Math.sin(t*.5+i*.35));
      }
      bars[i]+=(targets[i]-bars[i])*.18;

      // peak dots
      if(bars[i]>=peaks[i]){peaks[i]=bars[i];peakHold[i]=18;}
      else if(peakHold[i]>0){peakHold[i]--;}
      else{peaks[i]=Math.max(0,peaks[i]-.015);}
    }

    const bW=W/BARS;
    for(let i=0;i<BARS;i++){
      const v=bars[i];
      const bh=Math.max(1,v*(H-3));
      const x=i*bW;
      const w2=Math.max(1,bW-1.2);

      // bar color
      ctx.shadowBlur=0;
      if(v>0.7){
        ctx.fillStyle=g;ctx.shadowColor=g;ctx.shadowBlur=6;
      } else if(v>0.35){
        ctx.fillStyle=gd;
      } else {
        ctx.fillStyle=`rgba(0,0,0,0)`;
        ctx.fillStyle=gd;
        ctx.globalAlpha=0.4;
      }
      ctx.fillRect(x+.5,H-bh,w2,bh);
      ctx.globalAlpha=1;

      // peak dot
      if(peaks[i]>0.1){
        const py=H-Math.max(2,peaks[i]*(H-3))-2;
        ctx.fillStyle=g;ctx.shadowBlur=4;ctx.shadowColor=g;
        ctx.fillRect(x+.5,py,w2,1.5);
      }
      ctx.shadowBlur=0;
    }
    musVisRaf=requestAnimationFrame(draw);
  }
  draw();
}

function setMusStatus(txt){
  const el=document.getElementById('mus-status');if(el)el.textContent=txt;
} // ── end initMusic ──

// ── MARSHALL PLAYER PAGE ──────────────────────────────
function initMarshallPage(){
  // tap grille → back
  const grille=document.getElementById('page-marshall');
  if(grille&&!grille._bound){
    grille._bound=true;
    grille.addEventListener('click',function(e){
      e.stopPropagation();
      if(window._mslVisRaf){cancelAnimationFrame(window._mslVisRaf);window._mslVisRaf=null;}
      goTo('snake');
    });
  }

  // visualizer
  const cv=document.getElementById('msl-vis-bar');
  if(!cv)return;
  if(window._mslVisRaf){cancelAnimationFrame(window._mslVisRaf);window._mslVisRaf=null;}

  const BARS=48;
  let bs=new Float32Array(BARS).fill(0.05);
  let ts=new Float32Array(BARS).fill(0.05);
  let vt=0;

  // try Web Audio on mus-iframe
  let analyser=null;
  function tryAudio(){
    try{
      const frame=document.getElementById('mus-iframe');
      if(!frame)return;
      if(!window._mslAudioCtx)window._mslAudioCtx=new(window.AudioContext||window.webkitAudioContext)();
      const ac=window._mslAudioCtx;
      if(ac.state==='suspended')ac.resume();
      // can't tap into cross-origin iframe audio — use fake reactive viz
    }catch(e){}
  }
  tryAudio();

  function drawVis(){
    const W=cv.offsetWidth||220, H=28;
    if(cv.width!==W*((window.devicePixelRatio||1)|0)){
      cv.width=W*(window.devicePixelRatio||1);
      cv.height=H*(window.devicePixelRatio||1);
    }
    const dpr=window.devicePixelRatio||1;
    const ctx=cv.getContext('2d');
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,W,H);
    vt+=0.035;

    // reactive-looking visualizer synced to time
    for(let i=0;i<BARS;i++){
      const freq=i/BARS;
      // simulate music energy: bass heavy, peaks move
      const bass=freq<0.25?(0.4+0.55*Math.abs(Math.sin(vt*2.8+i*.7))):0;
      const mid=freq>=0.25&&freq<0.7?(0.15+0.45*Math.abs(Math.sin(vt*3.6+i*.5))):0;
      const hi=freq>=0.7?(0.05+0.2*Math.abs(Math.sin(vt*5+i*.4))):0;
      ts[i]=bass+mid+hi;
      bs[i]+=(ts[i]-bs[i])*.16;
    }

    const bW=W/BARS;
    for(let i=0;i<BARS;i++){
      const v=bs[i];
      const bh=Math.max(1,v*(H-2));
      const x=i*bW;
      // gold color, brighter on tall bars
      const alpha=0.3+v*0.7;
      const light=Math.floor(140+v*80);
      ctx.fillStyle=`rgba(${light+30},${light},${Math.floor(v*40)},${alpha})`;
      ctx.shadowColor=v>0.5?'rgba(200,168,75,.4)':'transparent';
      ctx.shadowBlur=v>0.5?4:0;
      ctx.fillRect(x+0.5,H-bh,Math.max(1,bW-1.2),bh);
    }
    window._mslVisRaf=requestAnimationFrame(drawVis);
  }
  drawVis();
}

function applyConfig(){
  setColor(cfg.color);
  $('tog-fmt').textContent=cfg.use12H?'12H':'24H';
  $('tog-sound').textContent=cfg.sound?'ON':'OFF';
  $('tog-analog').textContent=cfg.showAnalog?'ON':'OFF';
  $('scan-range').value=cfg.scanlines;
  $('scanlines').style.opacity=cfg.scanlines/100;
  document.querySelectorAll('.lang-btn').forEach(b=>b.classList.toggle('active',b.dataset.l===cfg.lang));
  setAnalog(cfg.showAnalog);
  lastSec=-1;
}
$('tog-fmt').addEventListener('click',e=>{e.stopPropagation();cfg.use12H=!cfg.use12H;$('tog-fmt').textContent=cfg.use12H?'12H':'24H';lastSec=-1;showToast(cfg.use12H?'12H MODE':'24H MODE');});
$('tog-analog').addEventListener('click',e=>{e.stopPropagation();setAnalog(!cfg.showAnalog);showToast(cfg.showAnalog?'ANALOG ON':'ANALOG OFF');});
$('tog-sound').addEventListener('click',e=>{e.stopPropagation();cfg.sound=!cfg.sound;$('tog-sound').textContent=cfg.sound?'ON':'OFF';showToast(cfg.sound?'SOUND ON':'SOUND OFF');});
document.querySelectorAll('.lang-btn').forEach(b=>b.addEventListener('click',e=>{
  e.stopPropagation();
  document.querySelectorAll('.lang-btn').forEach(x=>x.classList.remove('active'));
  b.classList.add('active');cfg.lang=b.dataset.l;lastSec=-1;
  showToast('LANG: '+b.dataset.l.toUpperCase());
  if(window.syncI18n) window.syncI18n(cfg.lang);
}));
document.querySelectorAll('.sw').forEach(s=>s.addEventListener('click',e=>{e.stopPropagation();setColor(s.dataset.c);showToast('COLOR CHANGED');}));
$('scan-range').addEventListener('input',function(){cfg.scanlines=+this.value;$('scanlines').style.opacity=cfg.scanlines/100;});
$('btn-reset-cfg').addEventListener('click',e=>{e.stopPropagation();Object.assign(cfg,DEFAULTS);applyConfig();showToast('RESET TO DEFAULTS');termPrint('sys','CONFIG RESET TO DEFAULTS.');});

// ── TERMINAL ─────────────────────────────────────────────
const COMMANDS={
  'saku-help':{desc:'แสดงคำสั่ง'},'saku-clock':{desc:'นาฬิกา'},'saku-stopwatch':{desc:'จับเวลา'},
  'saku-time':{desc:'จับเวลา'},'saku-timer':{desc:'ตั้งเวลา'},'saku-alarm':{desc:'นาฬิกาปลุก'},
  'saku-world':{desc:'นาฬิกาโลก'},'saku-weather':{desc:'อากาศ'},'saku-compass':{desc:'เข็มทิศ'},
  'saku-pomodoro':{desc:'โปโมโดโร'},'saku-ambient':{desc:'Ambient'},'saku-setting':{desc:'ตั้งค่า'},
  'saku-reset':{desc:'รีเซ็ต'},'saku-color':{desc:'สี เช่น saku-color #ff00ff'},
  'saku-color-green':{desc:'เขียว'},'saku-color-cyan':{desc:'ฟ้า'},'saku-color-yellow':{desc:'เหลือง'},
  'saku-color-pink':{desc:'ชมพู'},'saku-color-orange':{desc:'ส้ม'},
  'saku-sound-on':{desc:'เสียงเปิด'},'saku-sound-off':{desc:'เสียงปิด'},
  'saku-12h':{desc:'12H'},'saku-24h':{desc:'24H'},'saku-analog':{desc:'analog toggle'},
  'saku-power':{desc:'ปิด/เปิดจอ'},'saku-cls':{desc:'ล้าง terminal'},'saku-quote':{desc:'quote ใหม่'},
};
const termLog=$('term-log'),termInput=$('term-input');
function termPrint(type,msg){
  const d=document.createElement('div');
  d.className='term-line '+(type||'')+' new-line';
  termLog.appendChild(d);
  if(type==='err'||type==='sys')d.textContent=msg; else typeEffect(d,msg);
  // remove new-line after animation ends (2.5s)
  setTimeout(()=>d.classList.remove('new-line'),2600);
  setTimeout(()=>termLog.scrollTop=termLog.scrollHeight,50);
}
function typeEffect(el,text){
  let i=0;const cur=document.createElement('span');cur.className='cursor';
  el.appendChild(cur);if(cfg.sound)typeBeep();
  const iv=setInterval(()=>{el.textContent=text.slice(0,i+1);el.appendChild(cur);i++;if(i>=text.length){clearInterval(iv);cur.remove();}},28);
}
termInput.addEventListener('keydown',e=>{
  if(e.key!=='Enter')return;
  const raw=termInput.value.trim().toLowerCase();termInput.value='';if(!raw)return;
  const echo=document.createElement('div');echo.className='term-line';echo.style.opacity='.42';echo.textContent='▸ '+raw;
  termLog.appendChild(echo);
  if(window._sakuRunCommand)window._sakuRunCommand(raw);else runCommand(raw);
  termLog.scrollTop=termLog.scrollHeight;
});
function runCommand(cmd){
  const nav={'saku-clock':'clock','saku-stopwatch':'stopwatch','saku-time':'stopwatch',
    'saku-timer':'timer','saku-alarm':'alarm','saku-world':'world','saku-weather':'weather',
    'saku-compass':'compass','saku-pomodoro':'pomodoro','saku-music':'snake',
    'saku-setting':'settings','saku-settings':'settings'};
  const colors={'saku-color-green':'#00ff88','saku-color-cyan':'#00eeff',
    'saku-color-yellow':'#ffe066','saku-color-pink':'#ff6bcd','saku-color-orange':'#ff9944'};
  if(nav[cmd]){termPrint('ok',`>> GO: ${cmd.replace('saku-','').toUpperCase()}`);setTimeout(()=>goTo(nav[cmd]),500);}
  else if(colors[cmd]){setColor(colors[cmd]);showToast('COLOR CHANGED');termPrint('ok',`>> COLOR: ${cmd.replace('saku-color-','').toUpperCase()}`);}
  else if(cmd.startsWith('saku-color ')){
    const hex=cmd.split(' ')[1];
    if(/^#[0-9a-f]{6}$/i.test(hex)){setColor(hex);showToast('COLOR CHANGED');termPrint('ok',`>> COLOR: ${hex.toUpperCase()}`);}
    else termPrint('err','ERR: invalid hex. use #rrggbb');
  }
  else if(cmd==='saku-reset'){Object.assign(cfg,DEFAULTS);applyConfig();showToast('RESET');termPrint('ok','>> RESET.');}
  else if(cmd==='saku-sound-on'){cfg.sound=true;$('tog-sound').textContent='ON';showToast('SOUND ON');termPrint('ok','>> SOUND ON');}
  else if(cmd==='saku-sound-off'){cfg.sound=false;$('tog-sound').textContent='OFF';showToast('SOUND OFF');termPrint('ok','>> SOUND OFF');}
  else if(cmd==='saku-12h'){cfg.use12H=true;$('tog-fmt').textContent='12H';lastSec=-1;termPrint('ok','>> 12H');}
  else if(cmd==='saku-24h'){cfg.use12H=false;$('tog-fmt').textContent='24H';lastSec=-1;termPrint('ok','>> 24H');}
  else if(cmd==='saku-analog'){setAnalog(!cfg.showAnalog);termPrint('ok',`>> ANALOG: ${cfg.showAnalog?'ON':'OFF'}`);}
  else if(cmd==='saku-power'){termPrint('ok',isPowered?'>> DISPLAY OFF':'>> POWERING ON...');setTimeout(()=>isPowered?powerOff():powerOn(),600);}
  else if(cmd==='saku-cls'||cmd==='saku-clear'){termLog.classList.add('clearing');setTimeout(()=>{termLog.innerHTML='';termLog.classList.remove('clearing');},260);}
  else if(cmd==='saku-quote'){nextQuote();termPrint('ok','>> NEW QUOTE.');}
  else if(cmd==='saku-help'){
    termPrint('sys','─── COMMANDS ───');
    const allCmds=Object.entries(COMMANDS);
    const publicCmds=allCmds.filter(([k,v])=>!v.secret);
    const secretCmds=allCmds.filter(([k,v])=>v.secret);
    publicCmds.forEach(([k,v])=>{
      const d=document.createElement('div');d.className='term-line sys';
      d.innerHTML=`<span class="hl">${k}</span>  →  ${v.desc}`;termLog.appendChild(d);
    });
    termPrint('sys','─────────────────');
  } else {
    termPrint('err',`ERR: "${cmd}" not found`);beepErr();
    const hint=Object.keys(COMMANDS).find(k=>k.includes(cmd.replace('saku-','')));
    if(hint)termPrint('sys',`did you mean: ${hint} ?`);
  }
}

// ── BEEP ─────────────────────────────────────────────────
let actx=null;
const ac=()=>{if(!actx)actx=new(window.AudioContext||window.webkitAudioContext)();return actx;};
function beep(n=1){if(!cfg.sound)return;const c=ac();for(let i=0;i<n;i++)setTimeout(()=>{const o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.type='sine';o.frequency.value=880;g.gain.setValueAtTime(.2,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.38);o.start();o.stop(c.currentTime+.38);},i*480);}
function typeBeep(){if(!cfg.sound)return;const c=ac(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.type='square';o.frequency.value=320;g.gain.setValueAtTime(.04,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.06);o.start();o.stop(c.currentTime+.06);}
function beepErr(){if(!cfg.sound)return;const c=ac(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.type='sawtooth';o.frequency.value=160;g.gain.setValueAtTime(.15,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.3);o.start();o.stop(c.currentTime+.3);}
document.addEventListener('click',()=>{const c=ac();if(c.state==='suspended')c.resume();},{once:true});

// ── LONG-PRESS CUSTOMIZER ────────────────────────────────
(function(){
  let pressTimer=null, pressStart=0;
  const overlay=$('customizer-overlay');
  const HOLD_MS=600;

  function openCustomizer(){
    // sync current state
    document.querySelectorAll('.cust-sw').forEach(s=>s.classList.toggle('active',s.dataset.c===cfg.color));
    $('cust-scan').value=cfg.scanlines;
    $('cust-scan-val').textContent=cfg.scanlines;
    $('cust-hex-inp').value='';
    $('cust-hex-preview').style.background='';
    // sync clock style
    document.querySelectorAll('.cust-clock-btn').forEach(b=>b.classList.toggle('active',b.dataset.clock===(cfg.showAnalog?'analog':'digital')));
    overlay.classList.add('show');
    showToast('CUSTOMIZE MODE');
  }
  function closeCustomizer(){overlay.classList.remove('show');}

  // hold detection on .screen (but not on scrollable pages)
  const scrEl=document.querySelector('.screen');
  scrEl.addEventListener('mousedown',e=>{
    if(e.target.closest('#customizer-overlay')||e.target.closest('.sbtn')||e.target.closest('input')||e.target.closest('.mitem'))return;
    pressStart=Date.now();
    scrEl.classList.add('holding');
    pressTimer=setTimeout(()=>{scrEl.classList.remove('holding');openCustomizer();},HOLD_MS);
  });
  scrEl.addEventListener('mouseup',()=>{clearTimeout(pressTimer);scrEl.classList.remove('holding');});
  scrEl.addEventListener('mouseleave',()=>{clearTimeout(pressTimer);scrEl.classList.remove('holding');});
  scrEl.addEventListener('touchstart',e=>{
    if(e.target.closest('#customizer-overlay')||e.target.closest('.sbtn')||e.target.closest('input')||e.target.closest('.mitem'))return;
    pressStart=Date.now();
    scrEl.classList.add('holding');
    pressTimer=setTimeout(()=>{scrEl.classList.remove('holding');openCustomizer();},HOLD_MS);
  },{passive:true});
  scrEl.addEventListener('touchend',()=>{clearTimeout(pressTimer);scrEl.classList.remove('holding');});

  $('cust-close').addEventListener('click',e=>{e.stopPropagation();closeCustomizer();});
  overlay.addEventListener('click',e=>{if(e.target===overlay)closeCustomizer();});

  // color swatches
  document.querySelectorAll('.cust-sw').forEach(s=>s.addEventListener('click',e=>{
    e.stopPropagation();setColor(s.dataset.c);
    document.querySelectorAll('.cust-sw').forEach(x=>x.classList.toggle('active',x.dataset.c===s.dataset.c));
    showToast('COLOR CHANGED');
  }));

  // custom hex
  $('cust-hex-inp').addEventListener('input',function(){
    const v=this.value;
    if(/^#[0-9a-f]{6}$/i.test(v)){$('cust-hex-preview').style.background=v;}
    else $('cust-hex-preview').style.background='';
  });
  $('cust-hex-apply').addEventListener('click',e=>{
    e.stopPropagation();
    const v=$('cust-hex-inp').value;
    if(/^#[0-9a-f]{6}$/i.test(v)){setColor(v);showToast('COLOR: '+v.toUpperCase());document.querySelectorAll('.cust-sw').forEach(x=>x.classList.remove('active'));}
    else showToast('INVALID HEX');
  });

  // scanlines
  $('cust-scan').addEventListener('input',function(){
    cfg.scanlines=+this.value;
    $('scan-range').value=this.value;
    $('scanlines').style.opacity=cfg.scanlines/100;
    $('cust-scan-val').textContent=this.value;
  });

  // screen bg
  document.querySelectorAll('.cust-bg-btn').forEach(b=>b.addEventListener('click',e=>{
    e.stopPropagation();
    document.querySelector('.screen').style.background=b.dataset.bg;
    document.documentElement.style.setProperty('--bg',b.dataset.bg);
    document.querySelectorAll('.cust-bg-btn').forEach(x=>x.classList.toggle('active',x===b));
    showToast('BG CHANGED');
  }));

  // font scale — set em base on .pages so all em-based sizes scale together
  document.querySelectorAll('.cust-font-btn').forEach(b=>b.addEventListener('click',e=>{
    e.stopPropagation();
    const sc=parseFloat(b.dataset.scale);
    cfg.fontScale=sc;
    // set font-size on .pages — all em units inside scale with this
    document.querySelector('.pages').style.fontSize=(sc*16)+'px';
    document.querySelectorAll('.cust-font-btn').forEach(x=>x.classList.toggle('active',x===b));
    showToast('FONT: '+b.textContent.trim());
  }));

  // clock style
  document.querySelectorAll('.cust-clock-btn').forEach(b=>b.addEventListener('click',e=>{
    e.stopPropagation();
    setAnalog(b.dataset.clock==='analog');
    document.querySelectorAll('.cust-clock-btn').forEach(x=>x.classList.toggle('active',x===b));
    showToast('CLOCK: '+b.dataset.clock.toUpperCase());
  }));
})();

// ── CYBERPUNK / HACK SYSTEM v3 ───────────────────────────
(function(){
  let cpMode=false;
  const hackOverlay=$('hack-overlay');
  const hackCanvas=$('hack-canvas');
  const hackMsg=$('hack-msg');
  let hackCtx=null,hackRaf=null,hackDrops=[],hackFrame=0;

  const CHARS_BREACH  ='01010110101ｦｧｨｩｪｫｬｭｮｯｰｱｲｳｴｵカキクケコサシスセソタチツ░▒▓█▄▀ABCDEF0123456789';
  const CHARS_MATRIX  ='アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモ0123456789ｦｧｨｩｪｫｬｭｮｯｰ';
  const CHARS_RESTORE ='SYS_RESTORE KERNEL FLUSH ORIGIN SAKU MK-IV ◉◎◆◇░▒▓01';

  function initMatrix(canvas){
    const rect=canvas.parentElement.getBoundingClientRect();
    canvas.width=Math.floor(rect.width)||560;
    canvas.height=Math.floor(rect.height)||280;
    const ctx=canvas.getContext('2d');
    const cols=Math.floor(canvas.width/13);
    hackDrops=Array.from({length:cols},()=>Math.random()*-50);
    hackFrame=0;
    return ctx;
  }

  function drawMatrix(ctx,opts){
    hackFrame++;
    const W=hackCanvas.width,H=hackCanvas.height;
    const {chars,headColor,bgColor,bgAlpha,fontSize=13,glitch=false}=opts;
    ctx.fillStyle=bgColor;ctx.globalAlpha=bgAlpha;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1;
    hackDrops.forEach((y,i)=>{
      const x=i*fontSize;
      const ch=chars[Math.floor(Math.random()*chars.length)];
      ctx.fillStyle=headColor;
      ctx.font=`bold ${fontSize}px "Share Tech Mono",monospace`;
      ctx.fillText(ch,x,y*fontSize);
      if(glitch&&hackFrame%80<3&&Math.random()>.7){
        ctx.fillStyle='rgba(200,184,74,0.85)';
        ctx.fillText(chars[Math.floor(Math.random()*chars.length)],x+(Math.random()*6-3),y*fontSize);
      }
      if(y*fontSize>H&&Math.random()>0.975) hackDrops[i]=Math.random()*-30;
      else hackDrops[i]+=1;
    });
    hackRaf=requestAnimationFrame(()=>drawMatrix(ctx,opts));
  }

  // ไม่ warp: fade-out เท่านั้น ไม่ snap
  function stopHack(){
    if(hackRaf){cancelAnimationFrame(hackRaf);hackRaf=null;}
    hackOverlay.style.transition='opacity .5s ease';
    hackOverlay.style.opacity='0';
    setTimeout(()=>{
      hackOverlay.classList.remove('show');
      hackOverlay.style.opacity='';
      hackOverlay.style.transition='';
      hackMsg.innerHTML='';
    },520);
  }

  function printLine(text,cls,delay){
    cls=cls||'';delay=delay||0;
    return new Promise(res=>{
      setTimeout(()=>{
        const d=document.createElement('div');
        d.className='hack-line '+(cls||'');
        hackMsg.appendChild(d);
        let i=0;
        const iv=setInterval(()=>{
          d.textContent=text.slice(0,++i);
          if(cfg.sound&&i%4===0)typeBeep();
          if(i>=text.length){clearInterval(iv);res();}
        },18);
      },delay);
    });
  }

  function printProgressBar(label,durationMs,delay){
    delay=delay||0;
    return new Promise(res=>{
      setTimeout(()=>{
        const d=document.createElement('div');d.className='hack-line hack-progress';
        hackMsg.appendChild(d);
        const steps=30;let cur=0;
        const iv=setInterval(()=>{
          cur++;const pct=Math.round((cur/steps)*100);
          const filled=Math.round((cur/steps)*22);
          d.textContent=label+' ['+'█'.repeat(filled)+'░'.repeat(22-filled)+'] '+pct+'%';
          if(cur>=steps){clearInterval(iv);res();}
        },durationMs/steps);
      },delay);
    });
  }

  function glitchFlash(color,alpha){
    color=color||'#39d353';alpha=alpha||0.16;
    const fl=document.createElement('div');
    fl.style.cssText='position:absolute;inset:0;background:'+color+';opacity:'+alpha+';pointer-events:none;z-index:10;';
    hackOverlay.appendChild(fl);
    setTimeout(()=>fl.remove(),75);
  }

  // ════ SECONDARY TERMINAL PANEL ════
  let secPanel=null;

  function createSecPanel(){
    if(secPanel)return;
    secPanel=document.createElement('div');
    secPanel.id='sec-panel';

    const now=getNow();
    const initLines=[
      '┌─────────────────────────────┐',
      '│  SAKU NET  ·  TERM  v2.0   │',
      '└─────────────────────────────┘',
      '','SYS ▸ CYBERPUNK ONLINE',
      'SYS ▸ '+pad(now.getHours())+':'+pad(now.getMinutes())+':'+pad(now.getSeconds()),
      '','  ↳ type any saku-cmd',
      '  ↳ saku-clock  saku-weather',
      '  ↳ saku-compass  saku-timer',
      '  ↳ saku-profile <name>','',
      '─'.repeat(29),
    ].map(t=>{
      const cls='sec-line'+(!t?' empty':t.startsWith('SYS')?' ok':t.startsWith('─')?' dim':'');
      return '<div class="'+cls+'">'+(t||'&nbsp;')+'</div>';
    }).join('');

    secPanel.innerHTML=
      '<div class="sec-header">'+
        '<div class="sec-dots">'+
          '<span class="scd scd-r"></span>'+
          '<span class="scd scd-y"></span>'+
          '<span class="scd scd-g"></span>'+
        '</div>'+
        '<span class="sec-title">SAKU // NET</span>'+
        '<span class="sec-close" id="sec-close-btn" title="close · reopen via ⌥right-click">✕</span>'+
      '</div>'+
      '<div class="sec-statusbar">'+
        '<span class="sec-led"></span>'+
        '<span class="sec-mode">CYBERPUNK</span>'+
        '<span class="sec-sb-mid">'+
          '<span id="sec-time">--:--:--</span>'+
        '</span>'+
        '<span id="sec-bat" class="sec-bat-label">BAT--</span>'+
      '</div>'+
      '<div class="sec-log" id="sec-log">'+initLines+'</div>'+
      '<div class="sec-input-row">'+
        '<span class="sec-prompt">▸_</span>'+
        '<input class="sec-input" id="sec-input" type="text" placeholder="enter command…" autocomplete="off" spellcheck="false"/>'+
      '</div>'+
      '<div class="sec-footer">'+
        '<span class="sec-ftag">MK-IV</span>'+
        '<span id="sec-uptime" class="sec-fup"></span>'+
      '</div>';

    document.querySelector('.device').appendChild(secPanel);
    // sync colors immediately after append
    setTimeout(()=>window._syncPanelColors&&window._syncPanelColors(cfg.color),20);

    const secTick=setInterval(()=>{
      if(!document.getElementById('sec-panel')){clearInterval(secTick);return;}
      const n=getNow();
      const tEl=secPanel&&secPanel.querySelector('#sec-time');
      if(tEl)tEl.textContent=pad(n.getHours())+':'+pad(n.getMinutes())+':'+pad(n.getSeconds());
      const bEl=secPanel&&secPanel.querySelector('#sec-bat');
      if(bEl){const b=getBattery();bEl.textContent='BAT '+b+'%';bEl.style.color=b<=20?'rgba(255,107,107,.8)':'';}
      const uEl=secPanel&&secPanel.querySelector('#sec-uptime');
      if(uEl){const up=Math.floor((Date.now()-bootTime)/1000);uEl.textContent='UP '+pad(Math.floor(up/3600))+':'+pad(Math.floor((up%3600)/60));}
    },1000);

    const inp=secPanel.querySelector('#sec-input');
    const log=secPanel.querySelector('#sec-log');
    let secHistory=[],secHistIdx=-1;

    function secLog(text,cls){
      const d=document.createElement('div');d.className='sec-line '+(cls||'');
      d.textContent=text;log.appendChild(d);
      // keep max 80 lines
      while(log.children.length>80)log.removeChild(log.firstChild);
      log.scrollTop=log.scrollHeight;
    }

    inp.addEventListener('keydown',function(e){
      e.stopPropagation();
      if(e.key==='ArrowUp'){e.preventDefault();if(secHistIdx<secHistory.length-1){secHistIdx++;inp.value=secHistory[secHistory.length-1-secHistIdx];}return;}
      if(e.key==='ArrowDown'){e.preventDefault();if(secHistIdx>0){secHistIdx--;inp.value=secHistory[secHistory.length-1-secHistIdx];}else{secHistIdx=-1;inp.value='';}return;}
      if(e.key!=='Enter')return;
      const raw=inp.value.trim().toLowerCase();inp.value='';if(!raw)return;
      secHistIdx=-1;secHistory.push(raw);if(secHistory.length>40)secHistory.shift();
      secLog('▸ '+raw,'echo');
      if(window._sakuRunCommand)window._sakuRunCommand(raw);else runCommand(raw);
      secLog('»  OK','ok');
    });

    secPanel.querySelector('#sec-close-btn').addEventListener('click',function(e){
      e.stopPropagation();destroySecPanel();
      showToast('PANEL CLOSED · right-click → Reopen Panel');
    });

    requestAnimationFrame(()=>requestAnimationFrame(()=>secPanel.classList.add('open')));
  }

  window._crtCreateSecPanel=createSecPanel;

  function destroySecPanel(){
    if(!secPanel)return;
    secPanel.classList.remove('open');
    const p=secPanel;secPanel=null;
    setTimeout(()=>{if(p&&p.parentNode)p.parentNode.removeChild(p);},520);
  }


  // ════ ENABLE ════
  async function enableCyberpunk(){
    // silently exit any other mode first
    window._modeSwitching=true;
    if(window._disableMarshall)window._disableMarshall();
    if(window._expertMode&&window._disableExpert)await window._disableExpert(true);
    window._modeSwitching=false;
    cpMode=true;
    hackOverlay.style.opacity='1';
    hackOverlay.classList.add('show');
    hackMsg.innerHTML='';
    hackCtx=initMatrix(hackCanvas);

    drawMatrix(hackCtx,{chars:CHARS_BREACH,headColor:'#ff2200',bgColor:'#000',bgAlpha:0.13,glitch:false});

    await printLine('','',150);
    await printLine('████ SAKU MK-IV — SYSTEM INTRUSION DETECTED ████','hack-alert',0);
    await new Promise(r=>setTimeout(r,180));
    glitchFlash('#ff2200',.2);
    await printLine('> SCANNING NEURAL INTERFACE......','',150);
    await printLine('> TARGET ACQUIRED: VISUAL CORE v4.6','hack-ok',450);
    await printProgressBar('BREACH',1100,250);
    glitchFlash('#ff2200',.18);
    await printLine('> FIREWALL BYPASSED ................. [OK]','hack-ok',80);
    await printLine('> ROOT ACCESS ESTABLISHED','hack-ok',350);
    await new Promise(r=>setTimeout(r,180));
    glitchFlash('#c8b84a',.2);

    if(hackRaf){cancelAnimationFrame(hackRaf);hackRaf=null;}
    hackCtx=initMatrix(hackCanvas);
    drawMatrix(hackCtx,{chars:CHARS_MATRIX,headColor:'#39d353',bgColor:'#030b06',bgAlpha:0.10,glitch:true});

    await printLine('','',80);
    await printLine('██ INJECTING  SAKU-CYBERPUNK  PAYLOAD ██','hack-alert',0);
    await printProgressBar('UPLOAD',950,180);
    await printLine('> PALETTE   →  MUTED NEON MATRIX  LOADED','hack-ok',0);
    await printLine('> SHAPE ENGINE  MORPHING  DEVICE ......','hack-ok',350);
    await printLine('> SECONDARY TERMINAL  DEPLOYING .......','hack-ok',350);
    glitchFlash('#39d353',.18);
    await new Promise(r=>setTimeout(r,130));
    glitchFlash('#c8b84a',.18);
    await new Promise(r=>setTimeout(r,90));
    glitchFlash('#39d353',.15);

    await printLine('','',80);
    await printLine('╔══════════════════════════════════════╗','hack-frame',0);
    await printLine('║   WELCOME TO THE NET, OPERATOR.      ║','hack-frame',120);
    await printLine('║   CYBERPUNK MODE  //  ONLINE         ║','hack-frame',120);
    await printLine('╚══════════════════════════════════════╝','hack-frame',120);
    await new Promise(r=>setTimeout(r,550));

    // apply vars + class UNDER overlay → no warp
    const cpG='#39d353';
    document.documentElement.style.setProperty('--g',cpG);
    document.documentElement.style.setProperty('--gd','rgba(57,211,83,.14)');
    document.documentElement.style.setProperty('--gm','rgba(57,211,83,.42)');
    document.documentElement.style.setProperty('--gs','rgba(57,211,83,.06)');
    document.documentElement.style.setProperty('--bg','#080d14');
    // smooth transition — add transition class first
    document.querySelector('.screen').style.transition='background .5s ease, filter .4s ease, clip-path .9s cubic-bezier(.4,0,.2,1), border-radius .9s cubic-bezier(.4,0,.2,1)';
    document.querySelector('.device').style.transition='background .5s ease, border-radius .9s cubic-bezier(.4,0,.2,1), box-shadow .5s ease';
    document.querySelector('.screen-bezel').style.transition='background .5s ease, border-radius .9s cubic-bezier(.4,0,.2,1)';
    document.body.classList.add('cyberpunk-mode');
    document.querySelector('.screen').style.background='#080d14';
    cfg.color=cpG;
    document.querySelectorAll('.sw').forEach(function(s){s.classList.toggle('active',s.dataset.c===cpG);});

    stopHack();
    setTimeout(function(){
      showToast('CYBERPUNK // ONLINE');
      termPrint('ok','>> NEON MATRIX: ACTIVE.');
      goToSmooth('clock');
    },550);
  }

  // ════ DISABLE ════
  async function disableCyberpunk(silent){
    cpMode=false;
    if(silent){
      // silent mode — no animation, just clean up
      hackOverlay.classList.remove('show');
      hackOverlay.style.opacity='0';
      document.body.classList.remove('cyberpunk-mode');
      document.querySelector('.screen').style.background='';
      document.documentElement.style.setProperty('--bg','#030a05');
      destroySecPanel();
      stopHack();
      return;
    }
    hackOverlay.style.opacity='1';
    hackOverlay.classList.add('show');
    hackMsg.innerHTML='';
    hackCtx=initMatrix(hackCanvas);

    drawMatrix(hackCtx,{chars:CHARS_RESTORE,headColor:'#00eeff',bgColor:'#000510',bgAlpha:0.14,glitch:false});

    await printLine('','',120);
    await printLine('> SAKU-ORIGINON COMMAND RECEIVED','',0);
    await printLine('> TERMINATING CYBERPUNK PROCESS...','',350);
    glitchFlash('#00eeff',.18);
    await printProgressBar('RESTORE',1200,250);
    await printLine('> FLUSHING NEON LAYER ............. [OK]','hack-ok',0);
    await printLine('> RELOADING ORIGIN KERNEL ......... [OK]','hack-ok',350);
    glitchFlash('#00ff88',.18);
    await printLine('> MORPHING DEVICE BACK ............ [OK]','hack-ok',280);
    await printLine('','',80);
    await printLine('   ░░ SAKU MK-IV // ORIGIN MODE ░░','hack-frame',0);
    await new Promise(r=>setTimeout(r,520));

    document.body.classList.remove('cyberpunk-mode');
    document.querySelector('.screen').style.background='';
    setColor('#00ff88');
    document.documentElement.style.setProperty('--bg','#030a05');
    document.querySelector('.screen').style.background='#030a05';
    destroySecPanel();

    stopHack();
    setTimeout(function(){
      showToast('ORIGIN MODE RESTORED');
      termPrint('ok','>> ORIGIN MODE RESTORED.');
    },550);
  }

  // ── AUTH SYSTEM ──────────────────────────────────────
  // password split to avoid plaintext grep
  const AUTH_HASH=[80,111,116,116,101,114,95,48,53,49,49,53,50].map(n=>String.fromCharCode(n)).join(''); // stored as-is (obfuscated in runtime)
  let authPending=null; // 'cyberpunk' | 'expert'
  let authAttempts=0;

  const GLITCH_CHARS='▓▒░█▄▀■□◆◈◉⬡⣿⢿⡿ｦｧｨｩｪ01010110';

  function glitchText(len){
    let s='';for(let i=0;i<len;i++)s+=GLITCH_CHARS[Math.floor(Math.random()*GLITCH_CHARS.length)];
    return s;
  }

  function showAuthPrompt(mode){
    authPending=mode;
    authAttempts=0;
    // Lock terminal input for password mode
    const inp=termInput;
    inp.type='password';
    inp.placeholder='enter access key...';
    inp.setAttribute('data-auth','1');
    termPrint('sys','─────────────────────────────');
    termPrint('sys','ACCESS RESTRICTED');
    termPrint('sys','Enter security key to proceed:');
    termPrint('sys','─────────────────────────────');
  }

  function handleAuth(key){
    const inp=termInput;
    // restore input
    inp.type='text';
    inp.placeholder='enter command...';
    inp.removeAttribute('data-auth');

    if(key===AUTH_HASH){
      authAttempts=0;
      const mode=authPending;authPending=null;
      termPrint('ok','>> ACCESS GRANTED ');
      termPrint('sys','>> IDENTITY VERIFIED. PROCEEDING...');
      if(mode==='cyberpunk'){
        if(cpMode){termPrint('sys','Already in cyberpunk mode.');return;}
        setTimeout(enableCyberpunk,400);
      } else if(mode==='expert'){
        if(window._expertMode){termPrint('sys','Already in EXPERT mode.');return;}
        termPrint('ok','>> INITIATING EXPERT BREACH SEQUENCE...');
        setTimeout(()=>window._enableExpert&&window._enableExpert(),400);
      }
    } else {
      authAttempts++;
      authPending=null;
      // Show glitch error
      const glitchLines=[
        glitchText(32),
        'ERR_'+glitchText(8)+' :: ACCESS DENIED',
        glitchText(24)+'INVALID KEY'+glitchText(8),
        '>> SECURITY BREACH LOGGED: '+glitchText(12),
        glitchText(28),
        'AUTHORIZATION FAILED ['+authAttempts+']',
        glitchText(20),
      ];
      beepErr();
      let d=0;
      glitchLines.forEach((line,i)=>{
        setTimeout(()=>{
          const el=document.createElement('div');
          el.className='term-line err';
          el.style.letterSpacing='1px';
          el.textContent=line;
          termLog.appendChild(el);
          termLog.scrollTop=termLog.scrollHeight;
          // random glitch flash on screen
          if(i===1||i===3){
            const scr=document.querySelector('.screen');
            scr.style.filter='brightness(1.4) hue-rotate(20deg)';
            setTimeout(()=>scr.style.filter='',80);
          }
        },d);
        d+=80+Math.random()*60;
      });
      // extra shake on device
      setTimeout(()=>{
        const dev=document.querySelector('.device');
        dev.style.transition='transform .05s';
        dev.style.transform='translateX(-4px)';
        setTimeout(()=>{dev.style.transform='translateX(4px)';
          setTimeout(()=>{dev.style.transform='translateX(-2px)';
            setTimeout(()=>{dev.style.transform='';dev.style.transition='';},60);
          },60);
        },60);
      },200);
    }
  }

  // Patch termInput to intercept auth mode
  const origTermKeydown=termInput.onkeydown;
  termInput.addEventListener('keydown',function(e){
    if(e.key!=='Enter')return;
    if(!termInput.getAttribute('data-auth'))return;
    e.stopImmediatePropagation();
    const raw=termInput.value;
    termInput.value='';
    // echo as asterisks
    const echo=document.createElement('div');
    echo.className='term-line';echo.style.opacity='.42';
    echo.textContent='▸ '+'*'.repeat(raw.length);
    termLog.appendChild(echo);
    handleAuth(raw.trim());
  },true); // capture phase — fires before other listeners

  window.runCyberpunkCmd=function(cmd){
    if(cmd==='saku-cyberpunk'){
      if(cpMode){termPrint('sys','Already in cyberpunk mode.');return true;}
      showAuthPrompt('cyberpunk');return true;
    }
    if(cmd==='saku-cyberpunk-expert'){
      if(window._expertMode){termPrint('sys','Already in EXPERT mode.');return true;}
      showAuthPrompt('expert');return true;
    }
    if(cmd==='saku-originon'){
      if(window._modeSwitching)return true;
      // only trigger originon if actually in a hackable mode
      if(!cpMode&&!window._expertMode){
        termPrint('sys','Already in origin mode.');
        return true;
      }
      termPrint('ok','>> RESTORING ORIGIN...');
      if(window._expertMode&&window._disableExpert) setTimeout(window._disableExpert,400);
      else if(cpMode) setTimeout(disableCyberpunk,400);
      return true;
    }
    return false;
  };
  // saku-cyberpunk and saku-cyberpunk-expert are SECRET — not in help list
  // COMMANDS['saku-cyberpunk'] intentionally omitted
  // COMMANDS['saku-cyberpunk-expert'] intentionally omitted
  // Re-add expert commands with custom pixel icons (desc is HTML for terminal)
  (function(){
    const SC=[
      ['saku-search',  'search',  'search · web · wiki · news'],
      ['saku-wiki',    'wiki',    'search · wikipedia'],
      ['saku-news',    'news',    'search · news feed'],
      ['saku-crypto',  'crypto',  'crypto price · btc eth sol'],
      ['saku-rate',    'rate',    'exchange rate · usd thb eur'],
      ['saku-cam',     'cam',     'camera · photo · record video'],
      ['saku-hide-sysmon','sysmon','sysmon panel · toggle'],
      ['saku-browser', 'browser', 'browser panel · url or search'],
      ['saku-net',     'net',     'net terminal · toggle'],
    ];
    SC.forEach(([cmd,icon,label])=>{
      COMMANDS[cmd]={desc:label,icon:icon,secret:true};
    });
  })();
  // saku-originon is SECRET
  // expose hack helpers for expert mode
  window._hackHelpers={initMatrix,drawMatrix,stopHack,printLine,printProgressBar,glitchFlash,hackOverlay,hackCanvas,hackMsg,CHARS_BREACH,CHARS_MATRIX};
  // expose quick disable (no animation) for mode switching
  window._cpMode=()=>cpMode;
  window._disableCyberpunkClean=async function(){
    if(!cpMode)return;
    await disableCyberpunk(true); // silent — no animation
  };
})();

// patch runCommand to intercept cyberpunk commands BEFORE default handler
// (override the existing function via a closure flag)
const _origRunCommand=runCommand;
window._sakuRunCommand=function(cmd){
  if(window.runCyberpunkCmd&&window.runCyberpunkCmd(cmd))return;
  _origRunCommand(cmd);
};

// ── helper: exit whatever mode is active before entering a new one
window._disableAllModes=async function(){
  if(window._disableMarshall) window._disableMarshall();
  if(window._expertMode&&window._disableExpert) await window._disableExpert();
  else if(window._cpMode&&window._disableCyberpunkClean) await window._disableCyberpunkClean();
};
// flag to suppress originon animation during mode switch
window._modeSwitching=false;

// ═══════════════════════════════════════════════════════
// EXPERT MODE — saku-cyberpunk-expert
// tri-panel: left sysmon · center main · right terminal
// ═══════════════════════════════════════════════════════
(function(){
  window._expertMode=false;
  let leftPanel=null,expertSecPanel=null;

  // ── CHARS
  const HEX='0123456789ABCDEF ';
  const GLITCH='█▓▒░▄▀■□▪▫◆◇◉◎⬡⬢⬣⣿⣾⣽⣻⢿⡿0101';
  const EXPERT_CHARS=GLITCH+HEX+'アイウエオカキクケコ░▒▓';

  // ──────────────────────────────────────────────────────
  // LEFT PANEL — SYSMON
  // ──────────────────────────────────────────────────────
  function createLeftPanel(){
    if(leftPanel)return;
    leftPanel=document.createElement('div');
    leftPanel.id='expert-left';
    document.querySelector('.device').appendChild(leftPanel);
    // sync colors immediately
    setTimeout(()=>window._syncPanelColors&&window._syncPanelColors(cfg.color),20);

    leftPanel.innerHTML=`
      <div class="exl-header">
        <span class="exl-title">◈ SAKU // SYSMON</span>
        <span class="exl-tag">LIVE</span>
      </div>
      <div class="exl-section">
        <div class="exl-row-hd">
          <span class="exl-label">CPU LOAD</span>
          <span class="exl-badge" id="exl-cpu-cores">-- cores</span>
        </div>
        <canvas id="exl-cpu" class="exl-canvas" height="34"></canvas>
        <div class="exl-stat"><span id="exl-cpu-val">--</span><span class="exl-unit">%</span>
          <span class="exl-stat-sub" id="exl-cpu-sub">estimating...</span>
        </div>
      </div>
      <div class="exl-section">
        <div class="exl-row-hd">
          <span class="exl-label">MEMORY (JS HEAP)</span>
        </div>
        <canvas id="exl-mem" class="exl-canvas" height="34"></canvas>
        <div class="exl-stat">
          <span id="exl-mem-val">--</span><span class="exl-unit">%</span>
          <span class="exl-stat-sub" id="exl-mem-sub">--/-- MB</span>
        </div>
      </div>
      <div class="exl-section">
        <div class="exl-label">SERVER PING</div>
        <div class="exl-servers" id="exl-servers">
          <div class="exl-srv" data-host="https://cloudflare.com/cdn-cgi/trace">
            <span class="exl-srv-dot"></span>
            <span class="exl-srv-name">Cloudflare</span>
            <span class="exl-srv-ms" id="ping-cf">...</span>
          </div>
          <div class="exl-srv" data-host="https://httpbin.org/get">
            <span class="exl-srv-dot"></span>
            <span class="exl-srv-name">httpbin</span>
            <span class="exl-srv-ms" id="ping-hb">...</span>
          </div>
          <div class="exl-srv" data-host="https://api.github.com">
            <span class="exl-srv-dot"></span>
            <span class="exl-srv-name">GitHub API</span>
            <span class="exl-srv-ms" id="ping-gh">...</span>
          </div>
          <div class="exl-srv" data-host="https://worldtimeapi.org/api/ip">
            <span class="exl-srv-dot"></span>
            <span class="exl-srv-name">WorldTime</span>
            <span class="exl-srv-ms" id="ping-wt">...</span>
          </div>
        </div>
      </div>
      <div class="exl-section">
        <div class="exl-row-hd">
          <span class="exl-label">NETWORK</span>
          <span class="exl-badge" id="exl-conn-type">--</span>
        </div>
        <div class="exl-netinfo" id="exl-netinfo">
          <div class="exl-ni"><span class="exl-ni-k">RTT</span><span id="exl-ni-rtt">--</span></div>
          <div class="exl-ni"><span class="exl-ni-k">DL</span><span id="exl-ni-dl">--</span></div>
          <div class="exl-ni"><span class="exl-ni-k">AGENT</span><span id="exl-ni-agent">--</span></div>
          <div class="exl-ni"><span class="exl-ni-k">CORES</span><span id="exl-ni-cores">--</span></div>
          <div class="exl-ni"><span class="exl-ni-k">PLATFORM</span><span id="exl-ni-plat">--</span></div>
        </div>
      </div>
      <div class="exl-section exl-section-grow">
        <div class="exl-label">HEX STREAM // PERF TIMING</div>
        <div class="exl-hex" id="exl-hex"></div>
      </div>
      <div class="exl-footer">
        <span id="exl-uptime">UP 00:00</span>
        <span class="exl-status-dot"></span>
        <span id="exl-clock">--:--:--</span>
      </div>`;

    // ── REAL DATA COLLECTION ────────────────────────
    const cpuHistory=Array(40).fill(0);
    const memHistory=Array(40).fill(0);
    let cpuBusy=0;

    // CPU load estimate via rAF timing jitter
    function estimateCPU(){
      const samples=[];
      let last=performance.now();
      let count=0;
      function sample(){
        const now=performance.now();
        const delta=now-last;
        last=now;
        // expected ~16.7ms per frame; higher = busy
        samples.push(delta);
        if(samples.length>20)samples.shift();
        const avg=samples.reduce((a,b)=>a+b,0)/samples.length;
        // map 16.7ms→0%, 50ms→100%
        cpuBusy=Math.min(100,Math.max(0,((avg-16.7)/(50-16.7))*100));
        count++;
        // also use User Timing for extra variance
        if(count%5===0){
          performance.mark('cpu_s');
          let x=0;for(let i=0;i<50000;i++)x+=Math.sqrt(i);
          performance.mark('cpu_e');
          performance.measure('cpu_work','cpu_s','cpu_e');
          const m=performance.getEntriesByName('cpu_work').slice(-1)[0];
          if(m){
            // if work takes long, CPU is busy
            const workMs=m.duration;
            cpuBusy=Math.min(100,Math.max(cpuBusy,(workMs/2)*10));
          }
          performance.clearMeasures('cpu_work');
          performance.clearMarks('cpu_s');performance.clearMarks('cpu_e');
        }
        if(document.getElementById('expert-left')) requestAnimationFrame(sample);
      }
      requestAnimationFrame(sample);
    }
    estimateCPU();

    // Navigator info (real)
    const cores=navigator.hardwareConcurrency||'?';
    const coresEl=document.getElementById('exl-cpu-cores');
    if(coresEl)coresEl.textContent=cores+' cores';
    const coresEl2=document.getElementById('exl-ni-cores');
    if(coresEl2)coresEl2.textContent=cores;

    // Platform
    const platEl=document.getElementById('exl-ni-plat');
    if(platEl){
      const ua=navigator.userAgent;
      const plat=ua.includes('Win')?'Windows':ua.includes('Mac')?'macOS':ua.includes('Linux')?'Linux':ua.includes('Android')?'Android':ua.includes('iOS')?'iOS':'Unknown';
      platEl.textContent=plat;
    }
    // Browser
    const agentEl=document.getElementById('exl-ni-agent');
    if(agentEl){
      const ua=navigator.userAgent;
      const br=ua.includes('Firefox')?'Firefox':ua.includes('Edg')?'Edge':ua.includes('Chrome')?'Chrome':ua.includes('Safari')?'Safari':'Browser';
      agentEl.textContent=br;
    }

    // Network Connection API (real where supported)
    function updateConnectionInfo(){
      const conn=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
      const typeEl=document.getElementById('exl-conn-type');
      const rttEl=document.getElementById('exl-ni-rtt');
      const dlEl=document.getElementById('exl-ni-dl');
      if(conn){
        if(typeEl)typeEl.textContent=(conn.effectiveType||conn.type||'--').toUpperCase();
        if(rttEl)rttEl.textContent=(conn.rtt!=null?conn.rtt+'ms':'--');
        if(dlEl)dlEl.textContent=(conn.downlink!=null?conn.downlink+' Mbps':'--');
      } else {
        if(typeEl)typeEl.textContent='API N/A';
        if(rttEl)rttEl.textContent='--';
        if(dlEl)dlEl.textContent='--';
      }
    }
    updateConnectionInfo();
    if(navigator.connection)navigator.connection.addEventListener('change',updateConnectionInfo);

    // ── Memory (real via performance.memory — Chrome only)
    function getMemInfo(){
      const pm=performance.memory;
      if(!pm)return{used:0,total:100,pct:0};
      const used=pm.usedJSHeapSize/(1024*1024);
      const total=pm.jsHeapSizeLimit/(1024*1024);
      const pct=Math.min(100,(used/total)*100);
      return{used,total,pct};
    }

    // ── Server ping (real fetch timing)
    const PING_TARGETS=[
      {id:'ping-cf', url:'https://cloudflare.com/cdn-cgi/trace'},
      {id:'ping-hb', url:'https://httpbin.org/get'},
      {id:'ping-gh', url:'https://api.github.com'},
      {id:'ping-wt', url:'https://worldtimeapi.org/api/ip'},
    ];
    async function pingServer(target){
      const el=document.getElementById(target.id);
      const srvEl=el&&el.closest('.exl-srv');
      try{
        const t0=performance.now();
        await fetch(target.url,{method:'HEAD',mode:'no-cors',cache:'no-store'});
        const ms=Math.round(performance.now()-t0);
        if(el)el.textContent=ms+'ms';
        if(el)el.style.color=ms<100?'var(--g)':ms<300?'#ffe066':'#ff6b6b';
        if(srvEl){
          const dot=srvEl.querySelector('.exl-srv-dot');
          if(dot)dot.style.background=ms<300?'var(--g)':'#ff6b6b';
        }
      }catch(e){
        if(el)el.textContent='ERR';
        if(el)el.style.color='rgba(255,107,107,.7)';
        if(srvEl){const dot=srvEl.querySelector('.exl-srv-dot');if(dot)dot.style.background='rgba(255,107,107,.6)';}
      }
    }
    function pingAll(){PING_TARGETS.forEach(t=>pingServer(t));}
    pingAll();
    const pingInterval=setInterval(()=>{if(document.getElementById('expert-left'))pingAll();else clearInterval(pingInterval);},15000);

    // ── Graph draw
    function drawGraph(canvasId,data,color,fillColor){
      const cv=document.getElementById(canvasId);if(!cv)return;
      const ctx=cv.getContext('2d');
      const W=cv.offsetWidth||cv.parentElement.offsetWidth||160;
      cv.width=W;const H=cv.height;
      ctx.clearRect(0,0,W,H);
      if(data.length<2)return;
      ctx.beginPath();ctx.moveTo(0,H);
      data.forEach((v,i)=>{ctx.lineTo((i/(data.length-1))*W,H-(v/100)*H*.88-1);});
      ctx.lineTo(W,H);ctx.closePath();
      ctx.fillStyle=fillColor;ctx.fill();
      ctx.beginPath();
      data.forEach((v,i)=>{const x=(i/(data.length-1))*W,y=H-(v/100)*H*.88-1;i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);});
      ctx.strokeStyle=color;ctx.lineWidth=1.5;ctx.shadowColor=color;ctx.shadowBlur=5;ctx.stroke();
      // current value marker
      const last=data[data.length-1];
      const lx=W-1,ly=H-(last/100)*H*.88-1;
      ctx.beginPath();ctx.arc(lx,ly,3,0,Math.PI*2);
      ctx.fillStyle=color;ctx.shadowBlur=8;ctx.fill();
    }

    // ── Hex stream — real performance entries
    function updateHex(){
      const el=document.getElementById('exl-hex');if(!el)return;
      const entries=performance.getEntries().slice(-6);
      if(entries.length===0){
        // fallback random if no entries
        let s='';
        for(let i=0;i<4;i++){
          let ln=(Math.random()*0xFFFF|0).toString(16).toUpperCase().padStart(4,'0')+': ';
          for(let b=0;b<8;b++)ln+=(Math.random()*256|0).toString(16).toUpperCase().padStart(2,'0')+' ';
          s+=ln+'\n';
        }
        el.textContent=s;return;
      }
      el.textContent=entries.map(e=>{
        const ms=e.duration?e.duration.toFixed(1):'0.0';
        const name=e.name.split('/').pop().slice(0,18).padEnd(18);
        return name+' '+ms.padStart(6)+'ms';
      }).join('\n');
    }

    // ── Main tick
    let tickTimer=null;
    function tick(){
      if(!document.getElementById('expert-left'))return;
      const g=getComputedStyle(document.documentElement).getPropertyValue('--g').trim()||'#39d353';
      const gd=getComputedStyle(document.documentElement).getPropertyValue('--gd').trim()||'rgba(57,211,83,.14)';

      // CPU (estimated from rAF jitter)
      const displayCpu=Math.min(99,Math.round(cpuBusy));
      cpuHistory.push(displayCpu);if(cpuHistory.length>40)cpuHistory.shift();
      drawGraph('exl-cpu',cpuHistory,g,gd);
      const cv=document.getElementById('exl-cpu-val');if(cv)cv.textContent=displayCpu;
      const cs=document.getElementById('exl-cpu-sub');
      if(cs)cs.textContent=displayCpu<20?'IDLE':displayCpu<60?'NORMAL':displayCpu<85?'BUSY':'HIGH LOAD';

      // Memory
      const mem=getMemInfo();
      memHistory.push(mem.pct);if(memHistory.length>40)memHistory.shift();
      drawGraph('exl-mem',memHistory,g,gd);
      const mv=document.getElementById('exl-mem-val');if(mv)mv.textContent=mem.pct.toFixed(0);
      const ms2=document.getElementById('exl-mem-sub');
      if(ms2)ms2.textContent=mem.used>0?mem.used.toFixed(0)+'/'+mem.total.toFixed(0)+' MB':'API limited';

      // Clock
      const n=getNow();
      const tc=document.getElementById('exl-clock');
      if(tc)tc.textContent=pad(n.getHours())+':'+pad(n.getMinutes())+':'+pad(n.getSeconds());
      const up=Math.floor((Date.now()-bootTime)/1000);
      const tu=document.getElementById('exl-uptime');
      if(tu)tu.textContent='UP '+pad(Math.floor(up/3600))+':'+pad(Math.floor((up%3600)/60));

      updateHex();

      tickTimer=setTimeout(tick,1000);
    }
    tick();
    setInterval(updateConnectionInfo,5000);

    leftPanel._cleanup=()=>{clearTimeout(tickTimer);clearInterval(pingInterval);};
    requestAnimationFrame(()=>requestAnimationFrame(()=>leftPanel.classList.add('open')));
  }

  function destroyLeftPanel(){
    if(!leftPanel)return;
    if(leftPanel._cleanup)leftPanel._cleanup();
    leftPanel.classList.remove('open');
    const p=leftPanel;leftPanel=null;
    setTimeout(()=>{if(p&&p.parentNode)p.parentNode.removeChild(p);},550);
  }

  // expose so other IIFEs can call
  window._createLeftPanel=function(){
    createLeftPanel();
    setTimeout(()=>window._syncPanelColors&&window._syncPanelColors(cfg.color),60);
  };
  window._destroyLeftPanel=destroyLeftPanel;

  // ──────────────────────────────────────────────────────
  // EXPERT ENABLE — cinematic multi-phase hack
  // ──────────────────────────────────────────────────────
  window._enableExpert=async function(){
    window._expertMode=true;
    const h=window._hackHelpers;
    if(!h)return;
    const {initMatrix,drawMatrix,stopHack,printLine,printProgressBar,glitchFlash,hackOverlay,hackCanvas,CHARS_BREACH,CHARS_MATRIX}=h;

    // patch hackRaf stop into helpers
    let localRaf=null;
    function startDraw(opts){
      if(localRaf)cancelAnimationFrame(localRaf);
      const ctx=initMatrix(hackCanvas);
      function loop(){
        if(!hackOverlay.classList.contains('show'))return;
        // manual draw since we patch hackDrops via helpers
        const W=hackCanvas.width,H=hackCanvas.height;
        const {chars,headColor,bgColor,bgAlpha,glitch}=opts;
        ctx.fillStyle=bgColor;ctx.globalAlpha=bgAlpha;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1;
        // use module's hackDrops via drawMatrix
        localRaf=requestAnimationFrame(loop);
      }
      drawMatrix(ctx,opts);
    }

    hackOverlay.style.opacity='1';
    hackOverlay.classList.add('show');
    h.hackMsg.innerHTML='';

    // ── PHASE 1: INTRUSION (red) ──
    startDraw({chars:CHARS_BREACH,headColor:'#ff0000',bgColor:'#000',bgAlpha:.12,glitch:false});
    await printLine('','',100);
    await printLine('▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓','hack-alert',0);
    await printLine('   SAKU MK-IV :: CRITICAL BREACH EVENT  ','hack-alert',80);
    await printLine('▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓','hack-alert',80);
    await new Promise(r=>setTimeout(r,200));
    glitchFlash('#ff0000',.3);
    await printLine('> INITIATING EXPERT BREACH PROTOCOL .....','',150);
    await printLine('> SCANNING ALL SURFACE VECTORS ..........','',300);
    await printLine('> ZERO-DAY EXPLOIT DETECTED: CVE-2049-0xSK','hack-ok',400);
    glitchFlash('#ff0000',.25);
    await printProgressBar('KERNEL CRACK',1400,200);
    glitchFlash('#ff0000',.22);
    await printLine('> ROOT SHELL OBTAINED ................[OK]','hack-ok',100);
    await printLine('> BYPASSING BIOMETRIC LOCK ...........[OK]','hack-ok',300);
    await printLine('> DISABLING WATCHDOG DAEMON ..........[OK]','hack-ok',300);
    glitchFlash('#ff3300',.2);
    await new Promise(r=>setTimeout(r,200));

    // ── PHASE 2: PAYLOAD (switch to green matrix) ──
    startDraw({chars:EXPERT_CHARS,headColor:'#39d353',bgColor:'#000902',bgAlpha:.09,glitch:true});
    await printLine('','',80);
    await printLine('▒▒▒ DEPLOYING EXPERT PAYLOAD ▒▒▒','hack-alert',0);
    await printProgressBar('NEURAL INJECT',1100,150);
    await printLine('> VISUAL CORE        → OVERRIDE ..[OK]','hack-ok',0);
    await printLine('> SHAPE ENGINE       → MORPH .....[OK]','hack-ok',250);
    await printLine('> SYSMON MODULE      → ONLINE ....[OK]','hack-ok',250);
    await printLine('> EXPERT HEX STREAM  → ARMED .....[OK]','hack-ok',250);
    await printLine('> TRI-PANEL LAYOUT   → DEPLOYING ..[OK]','hack-ok',250);
    glitchFlash('#39d353',.18);
    await new Promise(r=>setTimeout(r,120));
    glitchFlash('#c8b84a',.18);
    await new Promise(r=>setTimeout(r,120));
    glitchFlash('#39d353',.15);

    await printProgressBar('EXPERT BOOT',900,100);

    // ── PHASE 3: IDENTITY ──
    await printLine('','',80);
    await printLine('╔════════════════════════════════════════╗','hack-frame',0);
    await printLine('║  ⚠  SAKU MK-IV  //  EXPERT  MODE  ⚠  ║','hack-frame',100);
    await printLine('║  TRI-PANEL · SYSMON · MAX OVERCLOCKED ║','hack-frame',100);
    await printLine('║  WARNING: REALITY.SYS COMPROMISED     ║','hack-frame',100);
    await printLine('╚════════════════════════════════════════╝','hack-frame',100);
    await new Promise(r=>setTimeout(r,500));

    // ── Apply expert theme UNDER overlay ──
    const cpG='#39d353';
    document.documentElement.style.setProperty('--g',cpG);
    document.documentElement.style.setProperty('--gd','rgba(57,211,83,.14)');
    document.documentElement.style.setProperty('--gm','rgba(57,211,83,.42)');
    document.documentElement.style.setProperty('--gs','rgba(57,211,83,.06)');
    document.documentElement.style.setProperty('--gr','57');
    document.documentElement.style.setProperty('--gg','211');
    document.documentElement.style.setProperty('--gb','83');
    document.documentElement.style.setProperty('--bg','#060c10');
    document.querySelector('.screen').style.transition='background .5s ease, filter .4s ease, clip-path .9s cubic-bezier(.4,0,.2,1), border-radius .9s cubic-bezier(.4,0,.2,1)';
    document.querySelector('.device').style.transition='background .5s ease, border-radius .9s cubic-bezier(.4,0,.2,1), box-shadow .5s ease';
    document.querySelector('.screen-bezel').style.transition='background .5s ease, border-radius .9s cubic-bezier(.4,0,.2,1)';
    document.body.classList.add('cyberpunk-mode','expert-mode');
    document.querySelector('.screen').style.background='#060c10';
    cfg.color=cpG;
    document.querySelectorAll('.sw').forEach(s=>s.classList.toggle('active',s.dataset.c===cpG));
    // expert scanlines
    const sl=document.querySelector('#scanlines');
    if(sl){sl.style.opacity='.65';}

    stopHack();
    setTimeout(()=>{
      showToast('⚠ EXPERT MODE // ONLINE');
      termPrint('ok','>> EXPERT MODE ACTIVATED. ALL SYSTEMS COMPROMISED.');
      goToSmooth('clock');
    },580);
  };

  // ──────────────────────────────────────────────────────
  // EXPERT DISABLE
  // ──────────────────────────────────────────────────────
  window._disableExpert=async function(silent){
    window._expertMode=false;
    const h=window._hackHelpers;
    if(!h)return;
    const {initMatrix,drawMatrix,stopHack,printLine,printProgressBar,glitchFlash,hackOverlay,hackCanvas,CHARS_RESTORE}=h;
    // destroy panels first
    if(window._destroyLeftPanel)window._destroyLeftPanel();

    if(silent){
      // silent — no animation
      hackOverlay.classList.remove('show');
      hackOverlay.style.opacity='0';
      document.body.classList.remove('expert-mode','cyberpunk-mode');
      document.querySelector('.screen').style.background='';
      document.documentElement.style.setProperty('--bg','#030a05');
      stopHack();
      return;
    }

    const CHARS_RESTORE2='SYS_RESTORE KERNEL FLUSH ORIGIN SAKU MK-IV ◉◎◆◇░▒▓01';

    hackOverlay.style.opacity='1';
    hackOverlay.classList.add('show');
    h.hackMsg.innerHTML='';
    const ctx=initMatrix(hackCanvas);
    drawMatrix(ctx,{chars:CHARS_RESTORE2,headColor:'#00eeff',bgColor:'#000510',bgAlpha:.14,glitch:false});

    await printLine('','',100);
    await printLine('> EXPERT MODE TERMINATION SEQUENCE......','',0);
    await printLine('> DISMANTLING TRI-PANEL LAYOUT .........','',300);
    glitchFlash('#00eeff',.18);
    await printProgressBar('RESTORE',1300,250);
    await printLine('> FLUSHING EXPERT LAYER ........... [OK]','hack-ok',0);
    await printLine('> RELOADING ORIGIN KERNEL ......... [OK]','hack-ok',300);
    await printLine('> REALITY.SYS RESTORED ............ [OK]','hack-ok',300);
    glitchFlash('#00ff88',.18);
    await printLine('','',80);
    await printLine('   ░░ SAKU MK-IV // ORIGIN MODE ░░','hack-frame',0);
    await new Promise(r=>setTimeout(r,500));

    document.body.classList.remove('cyberpunk-mode','expert-mode');
    document.querySelector('.screen').style.background='';
    setColor('#00ff88');
    document.documentElement.style.setProperty('--bg','#030a05');
    document.querySelector('.screen').style.background='#030a05';
    destroyLeftPanel();
    if(window._crtCreateSecPanel){
      const sp=document.getElementById('sec-panel');
      if(sp){sp.classList.remove('open');setTimeout(()=>sp.parentNode&&sp.parentNode.removeChild(sp),520);}
    }
    stopHack();
    setTimeout(()=>{showToast('ORIGIN MODE RESTORED');termPrint('ok','>> ORIGIN RESTORED.');},580);
  };
})();


// ═══════════════════════════════════════════════════════
// CRT ENGINE v2
// ═══════════════════════════════════════════════════════

// ── Profiles
const CRT_PROFILES={
  'green-mono':{color:'#33ff55',bg:'#010a01',scanlines:48,flicker:1,curve:2,grain:2,chroma:0,phosphor:2,bloom:2,label:'GREEN MONO'},
  'amber':     {color:'#ffb000',bg:'#090500',scanlines:52,flicker:2,curve:2,grain:2,chroma:0,phosphor:3,bloom:2,label:'AMBER CRT'},
  'ibm-dos':   {color:'#aaaaaa',bg:'#080a10',scanlines:36,flicker:1,curve:1,grain:1,chroma:1,phosphor:0,bloom:1,label:'IBM DOS'},
  'apple2':    {color:'#55ff55',bg:'#010801',scanlines:58,flicker:2,curve:3,grain:3,chroma:0,phosphor:3,bloom:3,label:'APPLE ]['},
  'vintage-white':{color:'#e8e0cc',bg:'#0e0e08',scanlines:42,flicker:1,curve:1,grain:3,chroma:1,phosphor:1,bloom:1,label:'VINTAGE WHITE'},
  'saku-origin':{color:'#00ff88',bg:'#030a05',scanlines:30,flicker:0,curve:0,grain:0,chroma:0,phosphor:0,bloom:0,label:'SAKU ORIGIN'}
};
const ALL_PROFILE_CLASSES=Object.keys(CRT_PROFILES).map(k=>'profile-'+k);

// ── State
const crtState={flicker:0,curve:0,grain:0,chroma:0,phosphor:0,bloom:0,glass:false};
let activeProfile='saku-origin';

// ── Inject SVG barrel filter
(function(){
  const s=document.createElementNS('http://www.w3.org/2000/svg','svg');
  s.setAttribute('style','position:absolute;width:0;height:0;overflow:hidden');
  s.innerHTML='<defs>'+
    '<filter id="crt-barrel-3" x="-5%" y="-5%" width="110%" height="110%">'+
      '<feTurbulence type="fractalNoise" baseFrequency="0.02 0.04" numOctaves="1" seed="2"/>'+
      '<feDisplacementMap in="SourceGraphic" scale="5" xChannelSelector="R" yChannelSelector="G"/>'+
    '</filter>'+
    '<filter id="crt-barrel-5" x="-5%" y="-5%" width="110%" height="110%">'+
      '<feTurbulence type="fractalNoise" baseFrequency="0.03 0.06" numOctaves="1" seed="3"/>'+
      '<feDisplacementMap in="SourceGraphic" scale="9" xChannelSelector="R" yChannelSelector="G"/>'+
    '</filter>'+
  '</defs>';
  document.body.appendChild(s);
})();

// ── Grain canvas (real-time animated noise)
(function(){
  const cv=$('crt-grain-canvas');
  if(!cv)return;
  let grainRaf=null;
  function resizeGrain(){
    const r=cv.parentElement.getBoundingClientRect();
    cv.width=Math.floor(r.width)||560;
    cv.height=Math.floor(r.height)||280;
  }
  resizeGrain();
  window.addEventListener('resize',resizeGrain);

  function drawGrain(){
    const ctx=cv.getContext('2d');
    const W=cv.width,H=cv.height;
    const img=ctx.createImageData(W,H);
    const d=img.data;
    for(let i=0;i<d.length;i+=4){
      const v=Math.random()*255|0;
      d[i]=d[i+1]=d[i+2]=v;
      d[i+3]=22; // very subtle
    }
    ctx.putImageData(img,0,0);
    grainRaf=requestAnimationFrame(drawGrain);
  }
  drawGrain();
})();

// ── Bloom canvas (radial glow that matches current color)
(function(){
  const cv=$('crt-bloom-canvas');
  if(!cv)return;
  let bloomT=0;
  function drawBloom(){
    const r=cv.parentElement.getBoundingClientRect();
    cv.width=Math.floor(r.width)||560;
    cv.height=Math.floor(r.height)||280;
    const ctx=cv.getContext('2d');
    const W=cv.width,H=cv.height;
    ctx.clearRect(0,0,W,H);
    if(crtState.bloom===0){cv.style.opacity='0';requestAnimationFrame(drawBloom);return;}
    bloomT+=0.008;
    // breathing pulse — sine wave
    const pulse=0.5+0.5*Math.sin(bloomT);
    const baseAlphas=[0,.06,.11,.18,.28];
    const baseAlpha=baseAlphas[crtState.bloom]||0;
    const alpha=baseAlpha*(0.75+0.25*pulse);
    cv.style.opacity='1';
    const g=getComputedStyle(document.documentElement).getPropertyValue('--g').trim()||'#00ff88';
    const rv=parseInt(g.slice(1,3),16),gv=parseInt(g.slice(3,5),16),bv=parseInt(g.slice(5,7),16);
    // center bloom
    const grad=ctx.createRadialGradient(W/2,H*.38,0,W/2,H*.38,Math.max(W,H)*0.7);
    grad.addColorStop(0,`rgba(${rv},${gv},${bv},${alpha})`);
    grad.addColorStop(0.45,`rgba(${rv},${gv},${bv},${alpha*0.35})`);
    grad.addColorStop(1,`rgba(${rv},${gv},${bv},0)`);
    ctx.fillStyle=grad;
    ctx.fillRect(0,0,W,H);
    requestAnimationFrame(drawBloom);
  }
  drawBloom();
})();

// ── Apply all CRT state to DOM
function applyCrtState(){
  const scr=document.querySelector('.screen');

  // ── Low power: reduce flicker if battery < 20%
  let effectiveFlicker=crtState.flicker;
  if(window._realBatteryLow&&effectiveFlicker>1) effectiveFlicker=1;

  // clean up old classes
  const oldClasses=[...scr.classList].filter(c=>
    /^(flicker|curve|chroma|bloom|phosphor|crt-grain)-\d$/.test(c));
  oldClasses.forEach(c=>scr.classList.remove(c));

  if(effectiveFlicker>0) scr.classList.add('flicker-'+effectiveFlicker);
  if(crtState.curve>0)   scr.classList.add('curve-'+crtState.curve);
  if(crtState.chroma>0)  scr.classList.add('chroma-'+crtState.chroma);
  if(crtState.bloom>0)   scr.classList.add('bloom-'+crtState.bloom);
  if(crtState.phosphor>0)scr.classList.add('phosphor-'+crtState.phosphor);
  // body-level classes for bloom overlay and phosphor active state
  [1,2,3,4].forEach(n=>{
    document.body.classList.toggle('crt-bloom-'+n+'-active', crtState.bloom===n);
  });
  document.body.classList.toggle('crt-bloom-active', crtState.bloom>0);
  document.body.classList.toggle('crt-phosphor-active', crtState.phosphor>0);

  // glass
  scr.classList.toggle('glass-mode',!!crtState.glass);
  document.body.classList.toggle('glass-body',!!crtState.glass);
  // update glass body gradient to match current color
  if(crtState.glass){
    const gs=getComputedStyle(document.documentElement).getPropertyValue('--gs').trim();
    document.body.style.background=`radial-gradient(ellipse at 30% 40%, ${gs} 0%, rgba(0,0,0,.9) 50%, #040404 100%)`;
  } else {
    document.body.style.background='';
  }

  // grain opacity — improved scale
  const gc=$('crt-grain-canvas');
  if(gc) gc.style.opacity=crtState.grain>0?[0,.06,.12,.20,.32][crtState.grain]:'0';
  // add/remove grain CSS class for SVG noise texture overlay
  scr.classList.toggle('crt-grain-1',crtState.grain===1);
  scr.classList.toggle('crt-grain-2',crtState.grain===2);
  scr.classList.toggle('crt-grain-3',crtState.grain===3);
  scr.classList.toggle('crt-grain-4',crtState.grain===4);

  // barrel filter level
  if(crtState.curve>=4) scr.style.filter='url(#crt-barrel-5)';
  else if(crtState.curve>=3) scr.style.filter='url(#crt-barrel-3)';
  else scr.style.filter='';

  // update setting slider labels
  const LBL=['OFF','LOW','MED','HIGH','MAX'];
  const el=id=>document.getElementById(id);
  if(el('v-flicker'))  el('v-flicker').textContent=LBL[crtState.flicker]||'OFF';
  if(el('v-curve'))    el('v-curve').textContent=crtState.curve?crtState.curve+'/5':'OFF';
  if(el('v-grain'))    el('v-grain').textContent=LBL[crtState.grain]||'OFF';
  if(el('v-chroma'))   el('v-chroma').textContent=crtState.chroma?crtState.chroma+'/4':'OFF';
  if(el('v-phosphor')) el('v-phosphor').textContent=crtState.phosphor?crtState.phosphor+'/4':'OFF';
  if(el('v-bloom'))    el('v-bloom').textContent=crtState.bloom?crtState.bloom+'/4':'OFF';

  // update quick menu badges
  if(el('qm-flicker-val')) el('qm-flicker-val').textContent=LBL[crtState.flicker]||'OFF';
  if(el('qm-grain-val'))   el('qm-grain-val').textContent=LBL[crtState.grain]||'OFF';
  if(el('qm-chroma-val'))  el('qm-chroma-val').textContent=crtState.chroma?'L'+crtState.chroma:'OFF';
  if(el('qm-curve-val'))   el('qm-curve-val').textContent=crtState.curve?'L'+crtState.curve:'OFF';
  if(el('qm-bloom-val'))   el('qm-bloom-val').textContent=LBL[crtState.bloom]||'OFF';
  if(el('qm-glass-val'))   el('qm-glass-val').textContent=crtState.glass?'ON':'OFF';
}

// ── Phosphor flash — called by terminal typewriter + clock update
function phosphorFlash(el){
  if(!el||crtState.phosphor===0)return;
  el.classList.remove('phos-flash-1','phos-flash-2','phos-flash-3','phos-flash-4');
  void el.offsetWidth; // reflow
  el.classList.add('phos-flash-'+crtState.phosphor);
}
window.phosphorFlash=phosphorFlash; // expose for terminal

// ── Apply profile
function applyProfile(name,silent){
  const p=CRT_PROFILES[name];if(!p)return;
  activeProfile=name;
  // remove old profile body classes
  ALL_PROFILE_CLASSES.forEach(c=>document.body.classList.remove(c));
  document.body.classList.add('profile-'+name);

  setColor(p.color);
  document.documentElement.style.setProperty('--bg',p.bg);
  document.querySelector('.screen').style.background=p.bg;

  cfg.scanlines=p.scanlines;
  $('scanlines').style.opacity=p.scanlines/100;
  const sr=$('scan-range');if(sr)sr.value=p.scanlines;
  const sv=document.getElementById('v-scanlines');if(sv)sv.textContent=p.scanlines+'%';

  crtState.flicker=p.flicker;crtState.curve=p.curve;crtState.grain=p.grain;
  crtState.chroma=p.chroma;crtState.phosphor=p.phosphor;crtState.bloom=p.bloom;

  ['flicker','curve','grain','chroma','phosphor','bloom'].forEach(k=>{
    const sl=document.getElementById('crt-'+k);if(sl)sl.value=crtState[k];
  });
  applyCrtState();

  document.querySelectorAll('.profile-btn').forEach(b=>
    b.classList.toggle('active',b.dataset.p===name));

  if(!silent) showToast('PROFILE: '+p.label);
}

// ── Wire settings page sliders
setTimeout(()=>{
  // scanlines
  const sr=$('scan-range');
  if(sr) sr.addEventListener('input',function(){
    cfg.scanlines=+this.value;
    $('scanlines').style.opacity=cfg.scanlines/100;
    const sv=document.getElementById('v-scanlines');if(sv)sv.textContent=this.value+'%';
  });
  // CRT sliders
  [['crt-flicker','flicker'],['crt-curve','curve'],['crt-grain','grain'],
   ['crt-chroma','chroma'],['crt-phosphor','phosphor'],['crt-bloom','bloom']
  ].forEach(([id,key])=>{
    const el=document.getElementById(id);
    if(el) el.addEventListener('input',function(){
      crtState[key]=+this.value;applyCrtState();
    });
  });
  // profile buttons
  document.querySelectorAll('.profile-btn').forEach(b=>b.addEventListener('click',e=>{
    e.stopPropagation();applyProfile(b.dataset.p);
  }));

  // Export / Import
  const exportBtn=$('btn-export-cfg');
  if(exportBtn) exportBtn.addEventListener('click',e=>{
    e.stopPropagation();
    const data={...cfg,crt:{...crtState},profile:activeProfile,version:'saku-mkiv-v2'};
    const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');a.href=url;a.download='saku-config.json';a.click();
    URL.revokeObjectURL(url);
    showToast('CONFIG EXPORTED ↓');
    termPrint('ok','>> CONFIG SAVED: saku-config.json');
  });

  const importInp=$('inp-import-cfg');
  if(importInp) importInp.addEventListener('change',function(){
    const file=this.files[0];if(!file)return;
    // validate file type
    if(!file.name.endsWith('.json')&&file.type!=='application/json'){
      showToast('ERR: .json files only');
      termPrint('err','ERR: import requires .json file');
      this.value='';return;
    }
    const reader=new FileReader();
    reader.onload=function(ev){
      try{
        const data=JSON.parse(ev.target.result);
        // version check
        if(!data.version||!data.version.startsWith('saku-mkiv')){
          showToast('ERR: not a Saku config');
          termPrint('err','ERR: invalid config — wrong version tag');
          return;
        }
        // restore all settings
        if(data.color)setColor(data.color);
        if(data.use12H!==undefined){cfg.use12H=data.use12H;$('tog-fmt').textContent=cfg.use12H?'12H':'24H';}
        if(data.sound!==undefined){cfg.sound=data.sound;$('tog-sound').textContent=cfg.sound?'ON':'OFF';}
        if(data.showAnalog!==undefined)setAnalog(data.showAnalog);
        if(data.scanlines!=null){
          cfg.scanlines=data.scanlines;
          $('scanlines').style.opacity=data.scanlines/100;
          const sr2=$('scan-range');if(sr2)sr2.value=data.scanlines;
          const sv=document.getElementById('v-scanlines');if(sv)sv.textContent=data.scanlines+'%';
        }
        if(data.lang){
          cfg.lang=data.lang;
          document.querySelectorAll('.lang-btn').forEach(b=>b.classList.toggle('active',b.dataset.l===data.lang));
          if(window.syncI18n)window.syncI18n(data.lang);
        }
        if(data.crt){
          Object.assign(crtState,data.crt);
          ['flicker','curve','grain','chroma','phosphor','bloom'].forEach(k=>{
            const sl=document.getElementById('crt-'+k);if(sl)sl.value=crtState[k];
          });
          applyCrtState();
        }
        if(data.profile)applyProfile(data.profile,true);
        showToast('CONFIG IMPORTED ✓');
        termPrint('ok','>> CONFIG LOADED: '+file.name);
      }catch(e){
        showToast('ERR: import failed');
        termPrint('err','ERR: '+e.message.slice(0,40));
      }
    };
    reader.onerror=function(){
      showToast('ERR: cannot read file');
      termPrint('err','ERR: FileReader failed');
    };
    reader.readAsText(file);
    this.value='';
  });

  // ── Real Battery API for low power mode (reduce flicker when battery < 20%)
  if(navigator.getBattery){
    navigator.getBattery().then(bat=>{
      function checkBat(){
        window._realBatteryLow=bat.level<=0.20&&!bat.charging;
        if(window._realBatteryLow&&crtState.flicker>1){
          applyCrtState(); // re-apply with reduced flicker
          showToast('LOW POWER: flicker reduced');
        }
      }
      checkBat();
      bat.addEventListener('levelchange',checkBat);
      bat.addEventListener('chargingchange',checkBat);
    }).catch(()=>{});
  }
},300);

// ── Patch terminal typewriter to trigger phosphor flash
(function(){
  const origTypeEffect=typeEffect;
  window.typeEffect=function(el,text){
    origTypeEffect(el,text);
    // after text finishes, trigger phosphor on that line
    const delay=text.length*28+100;
    setTimeout(()=>phosphorFlash(el),delay);
  };
  // also patch termPrint to flash sys lines immediately
  const origTermPrint=termPrint;
  window.termPrint=function(type,msg){
    origTermPrint(type,msg);
    if(crtState.phosphor>0){
      setTimeout(()=>{
        const lines=document.querySelectorAll('#term-log .term-line');
        if(lines.length) phosphorFlash(lines[lines.length-1]);
      },50);
    }
  };
})();

// ── RIGHT-CLICK QUICK MENU + FLOATING SLIDER PANEL
(function(){
  const qm=$('quick-menu');
  if(!qm)return;
  // move outside screen so overflow:hidden won't clip
  document.body.appendChild(qm);
  const scr=document.querySelector('.screen');
  qm.style.cssText+='position:fixed!important;z-index:9999;max-height:90vh;overflow-y:auto;';

  const LBL=['OFF','LOW','MED','HIGH','MAX'];
  const LBL6=['OFF','L1','L2','L3','L4','L5'];

  function updateBadge(key,val){
    const el=document.getElementById('qm-'+key+'-val');
    if(el)el.textContent=(key==='curve'?LBL6:LBL)[val]||'OFF';
  }

  // ── Floating panel (position:fixed, escapes any overflow clip)
  const fp=document.createElement('div');
  fp.id='qm-fp';
  fp.style.cssText='position:fixed;z-index:10001;pointer-events:all;'+
    'background:rgba(1,5,3,.97);border:1px solid var(--gm);border-radius:5px;'+
    'padding:12px 14px 10px;width:168px;'+
    'box-shadow:6px 6px 28px rgba(0,0,0,.88),0 0 20px var(--gd);'+
    'flex-direction:column;gap:6px;display:none;transition:opacity .12s;';
  fp.innerHTML=
    '<div id="fp-name" style="font-family:var(--f2);font-size:9px;color:var(--g);'+
      'opacity:.42;letter-spacing:4px;text-transform:uppercase;"></div>'+
    '<input id="fp-range" type="range" min="0" max="4" step="1" value="0" '+
      'style="-webkit-appearance:none;width:100%;height:3px;'+
      'background:var(--gd);border-radius:2px;outline:none;cursor:pointer;margin:4px 0;">'+
    '<div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">'+
      '<div id="fp-labels" style="display:flex;justify-content:space-between;flex:1;'+
        'font-family:var(--f2);font-size:7px;color:var(--g);opacity:.32;"></div>'+
      '<div id="fp-val" style="font-family:var(--f2);font-size:18px;color:var(--g);'+
        'letter-spacing:2px;text-shadow:0 0 8px var(--g);min-width:36px;text-align:right;"></div>'+
    '</div>';
  document.body.appendChild(fp);

  // style slider thumb
  const thumbStyle=document.createElement('style');
  thumbStyle.textContent='#fp-range::-webkit-slider-thumb{-webkit-appearance:none;width:14px;'+
    'height:14px;border-radius:50%;background:var(--g);cursor:pointer;box-shadow:0 0 7px var(--g);}'+
    '#fp-range::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:var(--g);'+
    'border:none;cursor:pointer;box-shadow:0 0 7px var(--g);}';
  document.head.appendChild(thumbStyle);

  let fpKey=null;
  let fpHideTimer=null;

  function fpShow(item,key,max){
    clearTimeout(fpHideTimer);
    fpKey=key;
    const val=crtState[key]||0;
    const labels=key==='curve'?LBL6:LBL;
    fp.querySelector('#fp-name').textContent=key;
    const range=fp.querySelector('#fp-range');
    range.max=max; range.value=val;
    const lblEl=fp.querySelector('#fp-labels');
    lblEl.innerHTML=labels.slice(0,max+1).map(l=>'<span>'+l+'</span>').join('');
    fp.querySelector('#fp-val').textContent=labels[val]||'OFF';
    fp.style.display='flex';
    // position: right of item (or left if no room)
    const rect=item.getBoundingClientRect();
    const fpW=fp.offsetWidth||170;
    const fpH=fp.offsetHeight||90;
    let left=rect.right+8;
    let top=rect.top+(rect.height/2)-(fpH/2);
    if(left+fpW>window.innerWidth-8) left=rect.left-fpW-8;
    if(top<4) top=4;
    if(top+fpH>window.innerHeight-4) top=window.innerHeight-fpH-4;
    fp.style.left=left+'px';
    fp.style.top=top+'px';
  }

  function fpHide(){
    fpHideTimer=setTimeout(()=>{fp.style.display='none';fpKey=null;},130);
  }

  fp.addEventListener('mouseenter',()=>clearTimeout(fpHideTimer));
  fp.addEventListener('mouseleave',fpHide);
  fp.querySelector('#fp-range').addEventListener('mousedown',e=>e.stopPropagation());
  fp.querySelector('#fp-range').addEventListener('click',e=>e.stopPropagation());
  fp.querySelector('#fp-range').addEventListener('input',function(){
    if(!fpKey)return;
    const val=+this.value;
    crtState[fpKey]=val;
    applyCrtState();
    const labels=fpKey==='curve'?LBL6:LBL;
    fp.querySelector('#fp-val').textContent=labels[val]||'OFF';
    updateBadge(fpKey,val);
    const sl=document.getElementById('crt-'+fpKey);if(sl)sl.value=val;
  });

  // wire hover on all .qm-effect items (called each showQM so new items also get it)
  function wireHovers(){
    qm.querySelectorAll('.qm-item.qm-effect').forEach(item=>{
      if(item._fpWired)return;
      item._fpWired=true;
      const key=item.dataset.key;
      const max=parseInt(item.dataset.max)||4;
      item.addEventListener('mouseenter',()=>fpShow(item,key,max));
      item.addEventListener('mouseleave',fpHide);
    });
  }

  // ── Show / hide menu
  function showQM(cx,cy){
    qm.classList.remove('show');
    fp.style.display='none';
    // sync badges
    ['flicker','grain','chroma','curve','bloom','phosphor'].forEach(k=>updateBadge(k,crtState[k]||0));
    document.getElementById('qm-glass-val').textContent=crtState.glass?'ON':'OFF';
    qm.style.visibility='hidden'; qm.classList.add('show');
    const mW=qm.offsetWidth, mH=qm.offsetHeight;
    qm.style.visibility='';
    const vW=window.innerWidth, vH=window.innerHeight;
    let L=cx+2, T=cy+2;
    if(L+mW>vW-8) L=cx-mW-2;
    if(T+mH>vH-8) T=cy-mH-2;
    qm.style.left=Math.max(4,L)+'px';
    qm.style.top=Math.max(4,T)+'px';
    wireHovers();
  }
  function hideQM(){
    qm.classList.remove('show');
    fp.style.display='none';
    clearTimeout(fpHideTimer);
  }

  scr.addEventListener('contextmenu',e=>{
    e.preventDefault(); e.stopPropagation();
    const ri=document.getElementById('qm-reopen-sec');
    if(ri){const cp=document.body.classList.contains('cyberpunk-mode');ri.style.display=(cp&&!document.getElementById('sec-panel'))?'flex':'none';}
    // expert tools visibility
    const isExp=document.body.classList.contains('expert-mode');
    document.querySelectorAll('.qm-expert-only').forEach(el=>el.style.display=isExp?'flex':'none');
    const expSub=document.getElementById('qm-expert-sub');if(expSub)expSub.style.display=isExp?'block':'none';
    showQM(e.clientX,e.clientY);
  });

  // touch long-press
  let qmT=null;
  scr.addEventListener('touchstart',e=>{
    if(e.touches.length!==1)return;
    const t=e.touches[0];
    qmT=setTimeout(()=>{
      qmT=null;
      const ri=document.getElementById('qm-reopen-sec');
      if(ri){const cp=document.body.classList.contains('cyberpunk-mode');ri.style.display=(cp&&!document.getElementById('sec-panel'))?'flex':'none';}
      // expert tools visibility (same as contextmenu)
      const isExp=document.body.classList.contains('expert-mode');
      document.querySelectorAll('.qm-expert-only').forEach(el=>el.style.display=isExp?'flex':'none');
      const expSub=document.getElementById('qm-expert-sub');if(expSub)expSub.style.display=isExp?'block':'none';
      showQM(t.clientX,t.clientY);
    },600); // 600ms = same as customizer HOLD_MS
  },{passive:true});
  scr.addEventListener('touchend',  ()=>{if(qmT){clearTimeout(qmT);qmT=null;}});
  scr.addEventListener('touchmove', ()=>{if(qmT){clearTimeout(qmT);qmT=null;}},{passive:true});

  document.addEventListener('click',e=>{
    if(!e.target.closest('#quick-menu')&&!e.target.closest('#qm-fp'))hideQM();
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape')hideQM();});

  qm.addEventListener('click',e=>{
    if(e.target.closest('#fp-range'))return;
    const item=e.target.closest('.qm-item');
    if(!item)return;
    e.stopPropagation();
    const act=item.dataset.qm;
    if(!act)return;

    // effect items: click = step +1 (slider handles fine control)
    if(item.classList.contains('qm-effect')){
      const key=item.dataset.key;
      const mx=parseInt(item.dataset.max)||4;
      crtState[key]=(crtState[key]+1)%(mx+1);
      applyCrtState();
      updateBadge(key,crtState[key]);
      const sl=document.getElementById('crt-'+key);if(sl)sl.value=crtState[key];
      // update float panel if showing
      if(fpKey===key){
        fp.querySelector('#fp-range').value=crtState[key];
        fp.querySelector('#fp-val').textContent=(key==='curve'?LBL6:LBL)[crtState[key]]||'OFF';
      }
      return; // don't close menu
    }

    hideQM();
    if(act==='settings')          goTo('settings');
    else if(act==='terminal')     goTo('terminal');
    else if(act.startsWith('p:')) applyProfile(act.slice(2));
    else if(act==='toggle-glass'){
      crtState.glass=!crtState.glass;
      applyCrtState();
      showToast('GLASS: '+(crtState.glass?'ON':'OFF'));
    }
    else if(act==='random-profile'){
      const keys=Object.keys(CRT_PROFILES);
      applyProfile(keys[Math.floor(Math.random()*keys.length)]);
    }
    else if(act==='reset-crt'){
      Object.assign(crtState,{flicker:0,curve:0,grain:0,chroma:0,phosphor:0,bloom:0,glass:false});
      ['flicker','curve','grain','chroma','phosphor','bloom'].forEach(k=>{
        const sl=document.getElementById('crt-'+k);if(sl)sl.value=0;
        updateBadge(k,0);
      });
      applyCrtState(); showToast('CRT RESET');
    }
    else if(act==='reopen-sec'){
      if(document.body.classList.contains('cyberpunk-mode')&&!document.getElementById('sec-panel')){
        if(window._crtCreateSecPanel)window._crtCreateSecPanel();
        showToast('PANEL REOPENED');
      }
    }
    else if(act.startsWith('pet:')){
      const t=act.slice(4);
      if(window._showPet)window._showPet(t);
    }
    else if(act==='toggle-search'){if(window._toggleSearchPanel)window._toggleSearchPanel();}
    else if(act==='toggle-net'){if(window._sakuRunCommand)window._sakuRunCommand('saku-net');}
    else if(act==='toggle-browser'){if(window._toggleBrowserPanel)window._toggleBrowserPanel();}
    else if(act==='toggle-cam'){if(window._toggleCamPanel)window._toggleCamPanel();}
    else if(act==='toggle-sysmon'){if(window._toggleLeftPanel)window._toggleLeftPanel();}
  });
})();

// ── Terminal saku-profile commands
(function(){
  const keys=Object.keys(CRT_PROFILES);
  COMMANDS['saku-profile']={desc:'โหลด profile เช่น saku-profile amber'};
  keys.forEach(k=>{COMMANDS['saku-profile '+k]={desc:'Profile: '+CRT_PROFILES[k].label};});

  const prev=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd.startsWith('saku-profile ')){
      const name=cmd.slice(13).trim();
      if(CRT_PROFILES[name])applyProfile(name);
      else termPrint('err','ERR: profiles: '+keys.join(', '));
      return;
    }
    if(prev)prev(cmd); else runCommand(cmd);
  };
})();

// ── PIXEL ART OVERLAY — saku-cat / saku-dog / saku-tree ──
(function(){

  // ── Pixel art definitions (each cell = 1 char = color or null)
  // Format: rows of columns, color string or '' = transparent

  const C={ // cat colors
    W:'#f0f0f0', // white fur
    G:'#c8c8c8', // grey
    D:'#888',    // dark grey
    K:'#222',    // black
    P:'#ffb3c1', // pink (nose/inner ear)
    E:'#4a90d9', // eye blue
    T:'',        // transparent
  };
  const CAT_FRAMES=[
    // frame 0 — sitting, tail left
    [
      'TTTTTTTTTTTTTTTTTT',
      'TTTTTTTTTTTTTTTTTT',
      'TTWWTTTTTTTTTTTTTT',
      'TWWWWTTTTTTTTTTTTТ',
      'TWKWKWTTTTTTTTTТTT',
      'TWWPWWTTTTTTTTTТTT',
      'TTWWWWTTTTTTTTTТTT',
      'TTTWWWWWWWWWWTTТTT',
      'TTTTWWWWWWWWWWTТTT',
      'TTTTWWWWWWWWWWTTTT',
      'TTTTWGGWWWGGWWTTTT',
      'TTTTWWWWWWWWWWTTTT',
      'TTTTTWWWWWWWWTTTTT',
      'TTTTTDDDDDDDTTTTTT',
      'TTTTTTTTTTTTTTTTTT',
    ],
    // frame 1 — tail right (wag)
    [
      'TTTTTTTTTTTTTTTTTT',
      'TTTTTTTTTTTTTTTTTT',
      'TTWWTTTTTTTTTTTTTT',
      'TWWWWTTTTTTTTTTTTТ',
      'TWKWKWTTTTTTTTTТTT',
      'TWWPWWTTTTTTTTTТTT',
      'TTWWWWTTTTTTTTTТTT',
      'TTTWWWWWWWWWWTTТTT',
      'TTTTWWWWWWWWWWTТTT',
      'TTTTWWWWWWWWWWTTTT',
      'TTTTWGGWWWGGWWTTTT',
      'TTTTWWWWWWWWWWTTTT',
      'TTTTTWWWWWWWWTTTTT',
      'TTTTTTTDDDDDDDTTTT',
      'TTTTTTTTTTTTTTTTTT',
    ],
  ];

  const D2={ // dog colors
    B:'#c8864a', // brown
    L:'#e8a060', // light brown
    K:'#222',    // black
    W:'#f5f5f5', // white
    P:'#ff9aa0', // pink nose
    T:'',
  };
  const DOG_FRAMES=[
    [
      'TTTTTTTTTTTTTTTТTT',
      'TTBBBBBBTTTTTTTTTT',
      'TBBLLLLBBTTTTTTТTT',
      'TBKLLLLKBTTTTTТTTT',
      'TBLLPLLBTTTTTTTТTT',
      'TTBLLLLBTTTTTTТTTT',
      'TTBLLLLLBTTTTTTТTT',
      'TTTBLLLLBBBBTTТTTT',
      'TTTBLLLLLLLBTТТTTT',
      'TTTBLLLLLLLBTTTTTT',
      'TTTBBLLLLBBBTТTTTT',
      'TTTTTBBBBTTTTTTTTT',
      'TTTTBBTTBBTTTTTTTT',
      'TTTTTTTTTTTTTTTТTT',
      'TTTTTTTTTTTTTTTТTT',
    ],
    [
      'TTTTTTTTTTTTTTTТTT',
      'TTBBBBBBTTTTTTTTTT',
      'TBBLLLLBBTTTTTTТTT',
      'TBKLLLLKBTTTTTТTTT',
      'TBLLPLLBTTTTTTTТTT',
      'TTBLLLLBTTTTTTТTTT',
      'TTBLLLLLBTTTTTTТTT',
      'TTTBLLLLBBBBTTТTTT',
      'TTTBLLLLLLLBTТТTTT',
      'TTTBLLLLLLLBTTTTTT',
      'TTTBBLLLLBBBTТTTTT',
      'TTTTBBBBTTTTTTTTTT',  // tail up
      'TTTTTBBTTTTTTTTТTT',
      'TTTTTTTTTTTTTTTТTT',
      'TTTTTTTTTTTTTTTТTT',
    ],
  ];

  const G2={ // tree colors
    G:'#2ecc71',  // green
    DG:'#27ae60', // dark green
    LG:'#58d68d', // light green
    BR:'#8B5E3C', // brown trunk
    LB:'#A0714F', // light brown
    T:'',
  };
  const TREE_FRAMES=[
    [
      'TTTTTTTTTTTTTTTTTT',
      'TTTTTTTLGTTTTTTТTT',
      'TTTTTTLGLGLTTTТTTT',
      'TTTTTLGLGLGLTTТTTT',
      'TTTTLGLGLGLGLTTТTT',
      'TTTLGLGLGLGLGLТTTT',
      'TTLGLGLGLGLGLGLTTT',
      'TTTLGLGLGLGLGLТТTT',
      'TTTTLGLGLGLGLТТTTT',
      'TTTTTLGLGLGLТTTTTT',
      'TTTTTTLGLGLТТTTTTT',
      'TTTTTTTTBRTТTTTTTT',
      'TTTTTTTTBRTТTTTTTT',
      'TTTTTTTLBRLTTТTTTT',
      'TTTTTTTTTTTTTTTTTT',
    ],
    [
      'TTTTTTTTTTTTTTTTTT',
      'TTTTTTTLGTTTTTTТTT',
      'TTTTTTLGLGLTTTТTTT',
      'TTTTTLGLGLGLTTТTTT',
      'TTTTLGLGLGLGLTTТTT',
      'TTTLGLGLGLGLGLТTTT',
      'TTGLGLGLGLGLGLGTTT',  // sway left
      'TTTLGLGLGLGLGLТТTT',
      'TTTTLGLGLGLGLТТTTT',
      'TTTTTLGLGLGLТTTTTT',
      'TTTTTTLGLGLТТTTTTT',
      'TTTTTTTTBRTТTTTTTT',
      'TTTTTTTTBRTТTTTTTT',
      'TTTTTTTLBRLTTТTTTT',
      'TTTTTTTTTTTTTTTTTT',
    ],
  ];

  const PALETTES={
    cat:{frames:CAT_FRAMES,map:C,title:'ねこ SAKU-CAT',bg:'#111'},
    dog:{frames:DOG_FRAMES,map:D2,title:'いぬ SAKU-DOG',bg:'#0a0800'},
    tree:{frames:TREE_FRAMES,map:G2,title:'き SAKU-TREE',bg:'#050e06'},
  };

  // ── Pixel clock font (tiny 3x5 bitmap)
  const PIXEL_DIGITS={
    '0':[[1,1,1],[1,0,1],[1,0,1],[1,0,1],[1,1,1]],
    '1':[[0,1,0],[1,1,0],[0,1,0],[0,1,0],[1,1,1]],
    '2':[[1,1,1],[0,0,1],[1,1,1],[1,0,0],[1,1,1]],
    '3':[[1,1,1],[0,0,1],[0,1,1],[0,0,1],[1,1,1]],
    '4':[[1,0,1],[1,0,1],[1,1,1],[0,0,1],[0,0,1]],
    '5':[[1,1,1],[1,0,0],[1,1,1],[0,0,1],[1,1,1]],
    '6':[[1,1,1],[1,0,0],[1,1,1],[1,0,1],[1,1,1]],
    '7':[[1,1,1],[0,0,1],[0,0,1],[0,1,0],[0,1,0]],
    '8':[[1,1,1],[1,0,1],[1,1,1],[1,0,1],[1,1,1]],
    '9':[[1,1,1],[1,0,1],[1,1,1],[0,0,1],[1,1,1]],
    ':':[[ 0,0,0],[0,1,0],[0,0,0],[0,1,0],[0,0,0]],
    ' ':[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],
  };

  function drawPixelText(ctx,text,x,y,px,color){
    let cx=x;
    for(const ch of text){
      const bmp=PIXEL_DIGITS[ch]||PIXEL_DIGITS[' '];
      bmp.forEach((row,r)=>row.forEach((bit,col)=>{
        if(!bit)return;
        ctx.fillStyle=color;
        ctx.fillRect(cx+col*px,y+r*px,px,px);
      }));
      cx+=(ch===':'?2:4)*px;
    }
  }

  // ── Render engine
  let petOverlay=null,petRaf=null,petFrame=0,petTick=0;
  let petEnterProgress=0; // 0→1 slide-in animation

  function showPet(type){
    hidePet();
    const def=PALETTES[type];
    if(!def)return;

    petOverlay=document.createElement('div');
    petOverlay.id='pet-overlay';
    petOverlay.style.cssText=
      'position:absolute;inset:0;z-index:45;overflow:hidden;'+
      'display:flex;flex-direction:column;align-items:center;justify-content:center;'+
      `background:${def.bg};border-radius:inherit;`;
    // Single canvas covers everything (art + time + effects)
    petOverlay.innerHTML='<canvas id="pet-canvas" style="position:absolute;inset:0;'+
      'width:100%;height:100%;image-rendering:pixelated;image-rendering:crisp-edges;"></canvas>'+
      '<div id="pet-hint" style="position:absolute;bottom:8px;left:0;right:0;text-align:center;'+
        'font-family:\'Share Tech Mono\',monospace;font-size:9px;color:var(--g);'+
        'opacity:.3;letter-spacing:2px;pointer-events:none;">CLICK OR ANY KEY TO CLOSE</div>';

    document.querySelector('.screen').appendChild(petOverlay);

    const cv=petOverlay.querySelector('#pet-canvas');
    const scrW=cv.parentElement.offsetWidth||320;
    const scrH=cv.parentElement.offsetHeight||280;
    cv.width=scrW; cv.height=scrH;
    const ctx=cv.getContext('2d');

    const PX=9; // pixel size for art
    const COLS=def.frames[0][0].length;
    const ROWS=def.frames[0].length;
    const artW=COLS*PX, artH=ROWS*PX;
    // center art in screen, leave room at bottom for clock
    const artX=Math.round((scrW-artW)/2);
    const artY=Math.round((scrH-artH)/2)-14;

    // ── transition state
    let enterT=0;       // 0→1 over ~40 frames
    let exitT=-1;       // -1=not exiting, 0→1 = exit progress
    let closing=false;

    function drawArt(frameIdx,alpha){
      ctx.save();
      ctx.globalAlpha=alpha;
      const frame=def.frames[frameIdx]||def.frames[0];
      frame.forEach((rowStr,row)=>{
        for(let col=0;col<rowStr.length;col++){
          const key=rowStr[col];
          const color=def.map[key];
          if(!color)continue;
          const px=col*PX+artX, py=row*PX+artY;
          ctx.fillStyle=color;
          ctx.fillRect(px,py,PX,PX);
          // pixel shine
          ctx.fillStyle='rgba(255,255,255,0.1)';
          ctx.fillRect(px,py,PX*.4,PX*.4);
        }
      });
      ctx.restore();
    }

    function drawClock(){
      const n=getNow();
      const timeStr=pad(n.getHours())+':'+pad(n.getMinutes())+':'+pad(n.getSeconds());
      const CPX=3; // clock pixel size
      // measure text width: each digit=4*CPX, colon=2*CPX, gap=CPX
      const textW=(timeStr.split('').reduce((a,ch)=>a+(ch===':'?2:4),0))*CPX;
      const tx=Math.round((scrW-textW)/2);
      const ty=artY+artH+8;
      // bg bar
      ctx.fillStyle='rgba(0,0,0,.45)';
      ctx.fillRect(tx-6,ty-3,textW+12,5*CPX+6);
      // glow
      const g=getComputedStyle(document.documentElement).getPropertyValue('--g').trim()||'#00ff88';
      ctx.save();
      ctx.shadowColor=g;ctx.shadowBlur=6;
      drawPixelText(ctx,timeStr,tx,ty,CPX,g);
      ctx.restore();
    }

    function drawTitle(alpha){
      ctx.save();
      ctx.globalAlpha=alpha*.7;
      ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--gm').trim()||'rgba(0,255,136,.45)';
      ctx.font='11px "Share Tech Mono",monospace';
      ctx.letterSpacing='3px';
      ctx.textAlign='center';
      ctx.shadowColor=getComputedStyle(document.documentElement).getPropertyValue('--g').trim();
      ctx.shadowBlur=8;
      ctx.fillText(def.title,scrW/2,artY-8);
      ctx.restore();
    }

    function drawScanline(){
      // subtle scanline on top of everything
      ctx.fillStyle='rgba(0,0,0,.06)';
      for(let y=0;y<scrH;y+=4){ctx.fillRect(0,y,scrW,2);}
    }

    petFrame=0;petTick=0;
    let lastSec=-1;

    function animate(){
      petTick++;
      ctx.clearRect(0,0,scrW,scrH);
      ctx.fillStyle=def.bg;
      ctx.fillRect(0,0,scrW,scrH);

      // ── ENTER animation: scale + fade in over 35 frames
      if(!closing&&enterT<1){
        enterT=Math.min(1,enterT+0.045);
      }
      // ── EXIT animation
      if(closing){
        exitT=Math.min(1,(exitT<0?0:exitT)+0.065);
      }

      const alpha=closing?(1-exitT)*(1-exitT):enterT;
      // easeOutBack for enter
      const scale=closing
        ?(0.85+0.15*alpha)
        :(1+(1-enterT)*0.25*Math.sin(enterT*Math.PI));
      // actually simpler ease
      const s=closing?(0.7+0.3*(1-exitT)):Math.min(1,0.55+0.45*enterT);

      ctx.save();
      ctx.translate(scrW/2,scrH/2);
      ctx.scale(s,s);
      ctx.translate(-scrW/2,-scrH/2);
      ctx.globalAlpha=Math.max(0,alpha);

      // wag/sway every 40 frames
      if(petTick%40===0) petFrame=(petFrame+1)%def.frames.length;

      drawArt(petFrame,1);
      drawTitle(1);
      ctx.restore();

      // clock always at full scale (outside transform)
      const n=getNow();
      if(n.getSeconds()!==lastSec||petTick%2===0){
        lastSec=n.getSeconds();
      }
      if(alpha>0.3) drawClock();

      drawScanline();

      if(closing&&exitT>=1){
        // done
        if(petOverlay){
          const p=petOverlay;petOverlay=null;
          p.parentNode&&p.parentNode.removeChild(p);
        }
        cancelAnimationFrame(petRaf);petRaf=null;
        return;
      }
      petRaf=requestAnimationFrame(animate);
    }
    animate();

    // close triggers exit anim instead of instant remove
    function close(e){
      if(closing)return;
      if(e&&e.type==='keydown'&&['Meta','Shift','Alt','Control'].includes(e.key))return;
      closing=true;exitT=0;
      document.removeEventListener('keydown',close);
      const scr=document.querySelector('.screen');
      if(scr)scr.removeEventListener('click',close);
    }
    setTimeout(()=>{
      document.addEventListener('keydown',close);
      const scr=document.querySelector('.screen');
      if(scr)scr.addEventListener('click',close,{once:true});
    },400);
  }

  function hidePet(){
    if(petRaf){cancelAnimationFrame(petRaf);petRaf=null;}
    if(petOverlay){
      const p=petOverlay;petOverlay=null;
      p.parentNode&&p.parentNode.removeChild(p);
    }
  }

  // ── Register commands
  COMMANDS['saku-cat']={desc:'🐱 pixel cat (ขาวดำ)'};
  COMMANDS['saku-dog']={desc:'🐶 pixel dog (น้ำตาล)'};
  COMMANDS['saku-tree']={desc:'🌳 pixel tree (เขียว)'};

  const prevRun=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-cat'){showPet('cat');termPrint('ok','>> MEOW.');return;}
    if(cmd==='saku-dog'){showPet('dog');termPrint('ok','>> WOOF.');return;}
    if(cmd==='saku-tree'){showPet('tree');termPrint('ok','>> 🌱 LOADING TREE...');return;}
    if(prevRun)prevRun(cmd); else runCommand(cmd);
  };

  // expose for right-click menu
  window._showPet=showPet;
})();

// ═══════════════════════════════════════════════════════
// EXPERT PANELS — SEARCH (TOP) + CAMERA (BOTTOM)
// + LEFT PANEL TOGGLE
// Only available in expert mode
// ═══════════════════════════════════════════════════════
(function(){

  // ── state
  let searchPanel=null, camPanel=null;
  let mediaStream=null, mediaRecorder=null, recChunks=[];
  let leftHidden=false;

  // ── helpers
  function isExpert(){ return document.body.classList.contains('expert-mode'); }
  function getG(){ return getComputedStyle(document.documentElement).getPropertyValue('--g').trim()||'#39d353'; }

  // ══════════════════════════════════════════════════════
  // LEFT PANEL TOGGLE
  // ══════════════════════════════════════════════════════
  function toggleLeftPanel(){
    const lp=document.getElementById('expert-left');
    if(lp){
      if(window._destroyLeftPanel)window._destroyLeftPanel();
      else{lp.classList.remove('open');setTimeout(()=>lp.parentNode&&lp.parentNode.removeChild(lp),520);}
      showToast('SYSMON CLOSED');
    } else {
      if(!isExpert()){showToast('EXPERT MODE REQUIRED');return;}
      if(window._createLeftPanel)window._createLeftPanel();
      showToast('SYSMON ONLINE');
    }
  }
  window._toggleLeftPanel=toggleLeftPanel;

  // ══════════════════════════════════════════════════════
  // SEARCH PANEL (TOP)
  // ══════════════════════════════════════════════════════
  function createSearchPanel(){
    if(searchPanel)return;
    const device=document.querySelector('.device');
    searchPanel=document.createElement('div');
    searchPanel.id='search-panel';
    searchPanel.innerHTML=`
      <div class="sp-header">
        <div class="sp-dots">
          <span class="scd scd-r" id="sp-close-dot" title="close">✕</span>
        </div>
        <span class="sp-title">◈ SAKU // SEARCH</span>
        <div class="sp-tabs">
          <span class="sp-tab active" data-tab="web">WEB</span>
          <span class="sp-tab" data-tab="wiki">WIKI</span>
          <span class="sp-tab" data-tab="news">NEWS</span>
          <span class="sp-tab" data-tab="crypto">CRYPTO</span>
          <span class="sp-tab" data-tab="rate">RATE</span>
        </div>
      </div>
      <div class="sp-input-row">
        <span class="sp-prompt">⌕</span>
        <input class="sp-input" id="sp-input" type="text" placeholder="search or command..." autocomplete="off" spellcheck="false"/>
        <span class="sp-btn" id="sp-go">GO</span>
      </div>
      <div class="sp-result" id="sp-result">
        <div class="sp-welcome">
          <div class="sp-wt">SAKU SEARCH ENGINE</div>
          <div class="sp-ws">web · wiki · news · crypto · exchange rate</div>
          <div class="sp-wh">type and press GO or Enter</div>
        </div>
      </div>`;
    device.appendChild(searchPanel);
    _syncPanelColors(cfg.color);

    let activeTab='web';
    searchPanel.querySelectorAll('.sp-tab').forEach(t=>t.addEventListener('click',e=>{
      e.stopPropagation();
      searchPanel.querySelectorAll('.sp-tab').forEach(x=>x.classList.remove('active'));
      t.classList.add('active');activeTab=t.dataset.tab;
      document.getElementById('sp-input').placeholder=
        activeTab==='web'?'Search Google...':
        activeTab==='wiki'?'Search Wikipedia...':
        activeTab==='news'?'Search news...':
        activeTab==='crypto'?'BTC, ETH, BNB...':'THB, USD, EUR...';
    }));

    document.getElementById('sp-close-dot').addEventListener('click',e=>{e.stopPropagation();destroySearchPanel();});

    const inp=document.getElementById('sp-input');
    const goBtn=document.getElementById('sp-go');

    async function doSearch(){
      const q=inp.value.trim();if(!q)return;
      const res=document.getElementById('sp-result');
      res.innerHTML='<div class="sp-loading">⣾ SEARCHING...</div>';
      try{
        if(activeTab==='web'){
          // DuckDuckGo Instant Answer API — free, no key, returns in-panel results
          // DuckDuckGo Instant Answer API via JSONP-compatible endpoint
          const ddgUrl=`https://api.duckduckgo.com/?q=${encodeURIComponent(q)}&format=json&no_html=1&skip_disambig=1&no_redirect=1&pretty=1`;
          let ddg=null;
          try{
            const resp=await fetch(ddgUrl,{mode:'cors',headers:{'Accept':'application/json'}});
            if(resp.ok)ddg=await resp.json();
          }catch(e){
            // CORS blocked — try alternate: allorigins proxy
            try{
              const proxy=`https://api.allorigins.win/get?url=${encodeURIComponent(ddgUrl)}`;
              const pr=await fetch(proxy).then(x=>x.json());
              if(pr.contents)ddg=JSON.parse(pr.contents);
            }catch(e2){}
          }

          // Build result HTML
          let html='<div class="sp-web-results">';
          html+=`<div class="sp-web-query">⌕  ${q.replace(/</g,'&lt;')}</div>`;

          // Instant answer / abstract
          if(ddg&&(ddg.AbstractText||ddg.Answer)){
            const ans=ddg.Answer||ddg.AbstractText;
            const src=ddg.AbstractSource||ddg.AnswerType||'';
            const url=ddg.AbstractURL||ddg.Redirect||'';
            html+=`<div class="sp-result-card sp-result-featured">
              <div class="sp-result-src">${src?'✦ '+src:''}</div>
              <div class="sp-result-snippet">${ans.slice(0,300)}${ans.length>300?'...':''}</div>
              ${url?`<a class="sp-result-link" href="${url}" target="_blank">${url.slice(0,60)}${url.length>60?'...':''}</a>`:''}
            </div>`;
          }

          // Related topics as search results
          const topics=(ddg&&ddg.RelatedTopics)||[];
          const results=topics.filter(t=>t.FirstURL&&t.Text).slice(0,6);
          if(results.length>0){
            results.forEach((r,i)=>{
              const domain=r.FirstURL.replace('https://','').replace('http://','').split('/')[0];
              const title=r.Text.split(' - ')[0]||r.Text.slice(0,60);
              const snippet=r.Text.slice(0,120)+'...';
              html+=`<div class="sp-result-card" data-url="${r.FirstURL}">
                <div class="sp-result-title">${title.replace(/</g,'&lt;')}</div>
                <div class="sp-result-domain">${domain}</div>
                <div class="sp-result-snippet">${snippet.replace(/</g,'&lt;')}</div>
                <a class="sp-result-link" href="${r.FirstURL}" target="_blank">${r.FirstURL.slice(0,55)}${r.FirstURL.length>55?'...':''}</a>
              </div>`;
            });
          }

          // If no results at all — show Google fallback link prominently
          if(!ddg||(!ddg.AbstractText&&!ddg.Answer&&results.length===0)){
            const gUrl='https://www.google.com/search?q='+encodeURIComponent(q);
            html+=`<div class="sp-result-card sp-result-fallback">
              <div class="sp-result-title">No instant results found</div>
              <div class="sp-result-snippet">Try searching Google directly:</div>
              <a class="sp-result-link sp-result-link-big" href="${gUrl}" target="_blank">🔍 Google: "${q}"</a>
            </div>
            <div class="sp-result-card sp-result-fallback">
              <div class="sp-result-title">Or try Wikipedia:</div>
              <a class="sp-result-link sp-result-link-big" href="https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(q)}" target="_blank">📖 Wikipedia: "${q}"</a>
            </div>`;
          } else {
            // Always add Google link at bottom
            const gUrl='https://www.google.com/search?q='+encodeURIComponent(q);
            html+=`<div class="sp-more-row">
              <a class="sp-more-link" href="${gUrl}" target="_blank">See more on Google →</a>
            </div>`;
          }

          html+='</div>';
          res.innerHTML=html;

          // make result cards clickable
          res.querySelectorAll('.sp-result-card[data-url]').forEach(card=>{
            card.style.cursor='pointer';
            card.addEventListener('click',e=>{
              if(e.target.tagName==='A')return;
              window.open(card.dataset.url,'_blank');
            });
          });
        }
        else if(activeTab==='wiki'){
          const r=await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(q)}`).then(x=>x.json());
          if(r.type==='https://mediawiki.org/wiki/HyperSwitch/errors/not_found'){
            res.innerHTML='<div class="sp-err">NOT FOUND: '+q+'</div>';return;
          }
          res.innerHTML=`<div class="sp-card">
            <div class="sp-card-title">${r.title}</div>
            ${r.thumbnail?`<img src="${r.thumbnail.source}" class="sp-thumb"/>`:'' }
            <div class="sp-card-body">${r.extract||'No summary available.'}</div>
            <a class="sp-link" href="${r.content_urls?.desktop?.page||'#'}" target="_blank">Read full article →</a>
          </div>`;
        }
        else if(activeTab==='news'){
          // Try TheNewsAPI (free tier) then fallback to hackernews search
          let html='<div class="sp-web-results">';
          html+=`<div class="sp-web-query">📰  ${q.replace(/</g,'&lt;')}</div>`;
          let found=false;
          try{
            // HackerNews Algolia search — free, no key, CORS ok
            const hn=await fetch(`https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(q)}&tags=story&hitsPerPage=6`).then(x=>x.json());
            if(hn.hits&&hn.hits.length>0){
              found=true;
              hn.hits.forEach(h=>{
                const url=h.url||`https://news.ycombinator.com/item?id=${h.objectID}`;
                const domain=url.replace('https://','').replace('http://','').split('/')[0];
                const pts=h.points||0;const time=h.created_at?new Date(h.created_at).toLocaleDateString():'';
                html+=`<div class="sp-result-card" data-url="${url}">
                  <div class="sp-result-title">${(h.title||'').replace(/</g,'&lt;').slice(0,80)}</div>
                  <div class="sp-result-domain">${domain} · ${pts}pts · ${time}</div>
                  <a class="sp-result-link" href="${url}" target="_blank">${url.slice(0,60)}</a>
                </div>`;
              });
            }
          }catch(e){}
          if(!found){
            html+=`<div class="sp-result-card sp-result-fallback">
              <div class="sp-result-title">Search on Google News:</div>
              <a class="sp-result-link sp-result-link-big" href="https://news.google.com/search?q=${encodeURIComponent(q)}" target="_blank">📰 Google News: "${q}"</a>
            </div>`;
          } else {
            html+=`<div class="sp-more-row"><a class="sp-more-link" href="https://news.google.com/search?q=${encodeURIComponent(q)}" target="_blank">More on Google News →</a></div>`;
          }
          html+='</div>';
          res.innerHTML=html;
          res.querySelectorAll('.sp-result-card[data-url]').forEach(card=>{
            card.style.cursor='pointer';
            card.addEventListener('click',e=>{if(e.target.tagName==='A')return;window.open(card.dataset.url,'_blank');});
          });
        }
        else if(activeTab==='crypto'){
          const ids={'btc':'bitcoin','eth':'ethereum','bnb':'binancecoin','sol':'solana','ada':'cardano','doge':'dogecoin','xrp':'ripple'};
          const id=ids[q.toLowerCase()]||q.toLowerCase();
          const r=await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${id}&price_change_percentage=24h`).then(x=>x.json());
          if(!r||!r[0]){res.innerHTML='<div class="sp-err">Coin not found: '+q+'</div>';return;}
          const coin=r[0];
          const chg=coin.price_change_percentage_24h||0;
          const chgCol=chg>=0?'#39d353':'#ff6b6b';
          res.innerHTML=`<div class="sp-card">
            <div class="sp-card-title">${coin.name} (${coin.symbol.toUpperCase()})</div>
            <div class="sp-price">$${coin.current_price.toLocaleString()}</div>
            <div class="sp-change" style="color:${chgCol}">${chg>=0?'▲':'▼'} ${Math.abs(chg).toFixed(2)}% (24h)</div>
            <div class="sp-row2">
              <span>MCap: $${(coin.market_cap/1e9).toFixed(2)}B</span>
              <span>Vol: $${(coin.total_volume/1e6).toFixed(0)}M</span>
            </div>
            <div class="sp-sparkline" id="sp-spark"></div>
          </div>`;
          // sparkline via CoinGecko chart
          fetch(`https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=usd&days=7&interval=daily`)
            .then(x=>x.json()).then(chart=>{
              const prices=chart.prices.map(p=>p[1]);
              const spark=document.getElementById('sp-spark');
              if(!spark)return;
              const min=Math.min(...prices),max=Math.max(...prices),range=max-min||1;
              const W=spark.offsetWidth||180,H=32;
              spark.innerHTML=`<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:${H}px">
                <polyline points="${prices.map((p,i)=>`${(i/(prices.length-1))*W},${H-(p-min)/range*(H-4)-2}`).join(' ')}"
                  fill="none" stroke="${getG()}" stroke-width="1.5" opacity=".8"/>
              </svg>`;
            }).catch(()=>{});
        }
        else if(activeTab==='rate'){
          const base=q.toUpperCase().slice(0,3)||'USD';
          const r=await fetch(`https://api.exchangerate-api.com/v4/latest/${base}`).then(x=>x.json());
          if(r.error){res.innerHTML='<div class="sp-err">Invalid currency: '+base+'</div>';return;}
          const show=['USD','EUR','GBP','JPY','CNY','SGD','THB','KRW','AUD','HKD'];
          const rows=show.filter(k=>k!==base).slice(0,9).map(k=>
            `<div class="sp-rate-row"><span class="sp-rate-k">${base}→${k}</span><span class="sp-rate-v">${(r.rates[k]||0).toFixed(4)}</span></div>`
          ).join('');
          res.innerHTML=`<div class="sp-card">
            <div class="sp-card-title">Exchange Rate: ${base}</div>
            <div class="sp-rates">${rows}</div>
            <div class="sp-card-note">Updated: ${new Date(r.time_last_updated*1000).toLocaleString()}</div>
          </div>`;
        }
      }catch(e){res.innerHTML=`<div class="sp-err">ERR: ${e.message}</div>`;}
    }

    goBtn.addEventListener('click',e=>{e.stopPropagation();doSearch();});
    inp.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')doSearch();});
    inp.addEventListener('click',e=>e.stopPropagation());

    requestAnimationFrame(()=>requestAnimationFrame(()=>searchPanel.classList.add('open')));
  }

  function destroySearchPanel(){
    if(!searchPanel)return;
    searchPanel.classList.remove('open');
    const p=searchPanel;searchPanel=null;
    setTimeout(()=>p.parentNode&&p.parentNode.removeChild(p),500);
  }
  window._toggleSearchPanel=function(){
    if(searchPanel)destroySearchPanel(); else createSearchPanel();
  };

  // ══════════════════════════════════════════════════════
  // CAMERA PANEL (BOTTOM)
  // ══════════════════════════════════════════════════════
  function createCamPanel(){
    if(camPanel)return;
    const device=document.querySelector('.device');
    camPanel=document.createElement('div');
    camPanel.id='cam-panel';
    camPanel.innerHTML=`
      <div class="camp-header">
        <span class="camp-title">◉ SAKU // CAM</span>
        <span class="camp-close" id="camp-close">✕</span>
      </div>
      <div class="camp-view">
        <video id="camp-video" autoplay muted playsinline></video>
        <canvas id="camp-snapshot" style="display:none"></canvas>
        <div class="camp-overlay" id="camp-overlay">
          <div class="camp-corner tl"></div><div class="camp-corner tr"></div>
          <div class="camp-corner bl"></div><div class="camp-corner br"></div>
          <div class="camp-status" id="camp-status">NO CAMERA</div>
        </div>
      </div>
      <div class="camp-controls">
        <span class="camp-btn" id="camp-snap">📷 SNAP</span>
        <span class="camp-btn camp-rec" id="camp-rec">⏺ REC</span>
        <span class="camp-btn" id="camp-flip">↔ FLIP</span>
        <span class="camp-btn" id="camp-dl" style="display:none">↓ SAVE</span>
      </div>
      <div class="camp-info" id="camp-info"></div>`;

    device.appendChild(camPanel);
    _syncPanelColors(cfg.color);

    document.getElementById('camp-close').addEventListener('click',e=>{e.stopPropagation();destroyCamPanel();});

    let facingMode='user';
    let snapBlob=null,recBlob=null;

    async function startCam(){
      try{
        const stream=await navigator.mediaDevices.getUserMedia({
          video:{facingMode,width:{ideal:640},height:{ideal:360}},audio:true
        });
        mediaStream=stream;
        const video=document.getElementById('camp-video');
        if(video){video.srcObject=stream;video.play();}
        document.getElementById('camp-status').textContent='LIVE';
        document.getElementById('camp-status').style.color='var(--g)';
        // show resolution
        const track=stream.getVideoTracks()[0];
        const settings=track.getSettings();
        document.getElementById('camp-info').textContent=
          `${settings.width||'?'}×${settings.height||'?'} · ${settings.frameRate?.toFixed(0)||'?'}fps · ${track.label.slice(0,28)}`;
      }catch(e){
        document.getElementById('camp-status').textContent='ERR: '+e.message.slice(0,30);
        document.getElementById('camp-status').style.color='#ff6b6b';
      }
    }
    startCam();

    // SNAP
    document.getElementById('camp-snap').addEventListener('click',e=>{
      e.stopPropagation();
      const video=document.getElementById('camp-video');
      const cv=document.getElementById('camp-snapshot');
      if(!video||!cv||!mediaStream)return;
      cv.width=video.videoWidth||640;cv.height=video.videoHeight||360;
      cv.getContext('2d').drawImage(video,0,0);
      cv.toBlob(blob=>{
        snapBlob=blob;
        const dl=document.getElementById('camp-dl');
        if(dl){dl.style.display='';dl.textContent='↓ PHOTO';dl.onclick=e=>{
          e.stopPropagation();
          const a=document.createElement('a');
          a.href=URL.createObjectURL(snapBlob);
          a.download=`saku-snap-${Date.now()}.png`;a.click();
        };}
        showToast('📷 SNAPSHOT SAVED');
        // flash effect
        const overlay=document.getElementById('camp-overlay');
        if(overlay){overlay.style.background='rgba(255,255,255,.5)';setTimeout(()=>overlay.style.background='',120);}
      },'image/png');
    });

    // REC
    let recTimer=null,recSec=0;
    document.getElementById('camp-rec').addEventListener('click',e=>{
      e.stopPropagation();
      const btn=document.getElementById('camp-rec');
      if(!mediaRecorder||mediaRecorder.state==='inactive'){
        if(!mediaStream)return;
        recChunks=[];recSec=0;
        const opt=MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
          ?{mimeType:'video/webm;codecs=vp9'}
          :MediaRecorder.isTypeSupported('video/webm')?{mimeType:'video/webm'}:{};
        mediaRecorder=new MediaRecorder(mediaStream,opt);
        mediaRecorder.ondataavailable=ev=>{if(ev.data.size>0)recChunks.push(ev.data);};
        mediaRecorder.onstop=()=>{
          recBlob=new Blob(recChunks,{type:'video/webm'});
          const dl=document.getElementById('camp-dl');
          if(dl){dl.style.display='';dl.textContent='↓ VIDEO';dl.onclick=e2=>{
            e2.stopPropagation();
            const a=document.createElement('a');
            a.href=URL.createObjectURL(recBlob);
            a.download=`saku-rec-${Date.now()}.webm`;a.click();
          };}
          showToast('⏹ RECORDING SAVED');
        };
        mediaRecorder.start(200);
        btn.textContent='⏹ STOP';btn.classList.add('recording');
        recTimer=setInterval(()=>{
          recSec++;
          const m=Math.floor(recSec/60),s=recSec%60;
          document.getElementById('camp-info').textContent=`REC ${pad(m)}:${pad(s)}`;
        },1000);
      } else {
        mediaRecorder.stop();btn.textContent='⏺ REC';btn.classList.remove('recording');
        clearInterval(recTimer);
      }
    });

    // FLIP
    document.getElementById('camp-flip').addEventListener('click',e=>{
      e.stopPropagation();
      if(mediaStream){mediaStream.getTracks().forEach(t=>t.stop());mediaStream=null;}
      facingMode=facingMode==='user'?'environment':'user';
      startCam();
    });

    requestAnimationFrame(()=>requestAnimationFrame(()=>camPanel.classList.add('open')));
  }

  function destroyCamPanel(){
    if(mediaRecorder&&mediaRecorder.state!=='inactive')mediaRecorder.stop();
    if(mediaStream){mediaStream.getTracks().forEach(t=>t.stop());mediaStream=null;}
    if(!camPanel)return;
    camPanel.classList.remove('open');
    const p=camPanel;camPanel=null;
    setTimeout(()=>p.parentNode&&p.parentNode.removeChild(p),500);
  }
  window._toggleCamPanel=function(){
    if(camPanel)destroyCamPanel(); else if(isExpert())createCamPanel();
    else showToast('EXPERT MODE REQUIRED');
  };

  // ══════════════════════════════════════════════════════
  // COMMANDS
  // ══════════════════════════════════════════════════════

  const prevRun=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    // expert-only commands
    if(['saku-search','saku-wiki','saku-news','saku-crypto','saku-rate'].some(k=>cmd===k||cmd.startsWith(k+' '))){
      if(!isExpert()){termPrint('err','ERR: Expert mode required.');return;}
      const tab=cmd.startsWith('saku-wiki')?'wiki':cmd.startsWith('saku-news')?'news':cmd.startsWith('saku-crypto')?'crypto':cmd.startsWith('saku-rate')?'rate':'web';
      const query=cmd.split(' ').slice(1).join(' ');
      if(!searchPanel)createSearchPanel();
      setTimeout(()=>{
        const sp=document.getElementById('sp-input');
        if(sp&&query){sp.value=query;}
        // set correct tab
        searchPanel.querySelectorAll('.sp-tab').forEach(t=>{t.classList.toggle('active',t.dataset.tab===tab);});
        const inp=document.getElementById('sp-input');
        if(inp&&query){inp.value=query;document.getElementById('sp-go').click();}
      },200);
      termPrint('ok',`>> SEARCH: ${tab.toUpperCase()} "${query||''}"`);
      return;
    }
    if(cmd==='saku-cam'){
      if(!isExpert()){termPrint('err','ERR: Expert mode required.');return;}
      window._toggleCamPanel();termPrint('ok','>> CAMERA PANEL TOGGLE');return;
    }
    if(cmd==='saku-hide-sysmon'||cmd==='saku-sysmon'){
      if(!isExpert()){termPrint('err','ERR: Expert mode required.');return;}
      window._toggleLeftPanel();return;
    }
    if(prevRun)prevRun(cmd); else runCommand(cmd);
  };

  // ══════════════════════════════════════════════════════
  // BROWSER PANEL — iframe in-device browser
  // ══════════════════════════════════════════════════════
  let browserPanel=null;
  let browserHistory=[],browserHistIdx=-1;

  // Sites known to block iframes — open in new tab instead
  // These sites definitely block iframes — open new tab immediately
  const HARD_BLOCKED=['google.com','facebook.com','twitter.com','x.com',
    'instagram.com','tiktok.com','linkedin.com'];

  function isBlocked(url){
    try{const d=new URL(url).hostname.replace('www.','');
      return HARD_BLOCKED.some(b=>d.includes(b));}
    catch(e){return false;}
  }

  // Use allorigins proxy for sites that might block — returns HTML via CORS-safe proxy
  function proxyUrl(url){
    // for youtube use embed, for others try direct first
    if(url.includes('youtube.com/watch')){
      const m=url.match(/[?&]v=([^&]+)/);
      if(m)return 'https://www.youtube-nocookie.com/embed/'+m[1]+'?autoplay=0';
    }
    // direct iframe — let browser handle it, we just detect block after load
    return url;
  }

  function openInBrowser(url){
    if(!url||url==='#')return;
    if(!url.startsWith('http'))url='https://'+url;
    if(isBlocked(url)){
      window.open(url,'_blank');
      showToast('Opened in new tab (iframe blocked)');
      return;
    }
    if(!browserPanel)createBrowserPanel(url);
    else navigateTo(url);
    // animate search panel shrinking smoothly
    if(searchPanel){
      searchPanel.style.transition='height .4s cubic-bezier(.4,0,.2,1), opacity .4s ease';
      searchPanel.style.height='120px';
      searchPanel.style.opacity='.7';
    }
  }
  // restore search panel when browser closes
  window._restoreSearchPanel=function(){
    if(searchPanel){
      searchPanel.style.transition='height .4s cubic-bezier(.4,0,.2,1), opacity .4s ease';
      searchPanel.style.height='260px';
      searchPanel.style.opacity='1';
    }
  };

  function getBrowserStartPage(){
    const g=getComputedStyle(document.documentElement).getPropertyValue('--g').trim()||'#39d353';
    const bg=getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()||'#030a05';
    return `<!DOCTYPE html><html><head><meta charset="UTF-8">
<style>
*{margin:0;padding:0;box-sizing:border-box;}
body{background:${bg};color:${g};font-family:'Share Tech Mono',monospace;
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  height:100vh;gap:16px;text-align:center;}
h1{font-size:18px;letter-spacing:6px;text-shadow:0 0 12px ${g};opacity:.85;}
p{font-size:10px;opacity:.35;letter-spacing:3px;}
.links{display:flex;flex-direction:column;gap:8px;margin-top:8px;}
a{color:${g};text-decoration:none;font-size:11px;letter-spacing:2px;opacity:.55;
  border:1px solid rgba(128,128,128,.2);border-radius:3px;padding:5px 16px;
  transition:opacity .2s;}
a:hover{opacity:1;}
</style></head><body>
<h1>◈ SAKU BROWSER</h1>
<p>TYPE URL OR SEARCH IN ADDRESS BAR</p>
<div class="links">
  <a href="https://en.wikipedia.org" target="_top">◎ Wikipedia</a>
  <a href="https://github.com" target="_top">◎ GitHub</a>
  <a href="https://news.ycombinator.com" target="_top">◎ Hacker News</a>
  <a href="https://stackoverflow.com" target="_top">◎ Stack Overflow</a>
  <a href="https://reddit.com/r/programming" target="_top">◎ Reddit</a>
</div>
</body></html>`;
  }

  function navigateTo(url){
    if(!browserPanel)return;
    const frame=browserPanel.querySelector('#bp-frame');
    const addrBar=browserPanel.querySelector('#bp-addr');
    const status=browserPanel.querySelector('#bp-status');

    // special start page
    if(url==='saku:start'||!url){
      if(addrBar)addrBar.value='';
      if(status)status.textContent='';
      const shield=browserPanel.querySelector('#bp-shield');
      const bar=browserPanel.querySelector('#bp-blocked-bar');
      if(shield)shield.style.display='none';
      if(bar)bar.style.display='none';
      if(frame){
        const blob=new Blob([getBrowserStartPage()],{type:'text/html'});
        frame.src=URL.createObjectURL(blob);
      }
      updateNavBtns();
      return;
    }

    if(!url.startsWith('http'))url='https://'+url;
    // hide shield before loading
    const shield=browserPanel.querySelector('#bp-shield');
    const bar=browserPanel.querySelector('#bp-blocked-bar');
    if(shield)shield.style.display='none';
    if(bar)bar.style.display='none';
    // push history
    if(browserHistIdx<browserHistory.length-1)browserHistory=browserHistory.slice(0,browserHistIdx+1);
    browserHistory.push(url);browserHistIdx=browserHistory.length-1;
    if(addrBar)addrBar.value=url;
    if(status)status.textContent='loading...';
    if(frame){
      frame.src=url;
      frame.onload=()=>{if(status)status.textContent='';};
      frame.onerror=()=>{if(status)status.textContent='blocked';};
    }
    updateNavBtns();
  }

  function updateNavBtns(){
    if(!browserPanel)return;
    const back=browserPanel.querySelector('#bp-back');
    const fwd=browserPanel.querySelector('#bp-fwd');
    if(back)back.style.opacity=browserHistIdx>0?'1':'.25';
    if(fwd)fwd.style.opacity=browserHistIdx<browserHistory.length-1?'1':'.25';
  }

  function createBrowserPanel(initUrl){
    if(browserPanel)return;
    const device=document.querySelector('.device');
    browserPanel=document.createElement('div');
    browserPanel.id='browser-panel';
    browserPanel.innerHTML=
      '<div class="bp-header">'+
        '<div class="bp-tl">'+
          '<button class="bp-tl-btn bp-tl-close" id="bp-close" title="Close"></button>'+
          '<button class="bp-tl-btn bp-tl-min"   id="bp-min"   title="Minimize"></button>'+
          '<button class="bp-tl-btn bp-tl-max"   id="bp-max"   title="New tab"></button>'+
        '</div>'+
        '<div class="bp-nav">'+
          '<span class="bp-navbtn" id="bp-back"   style="opacity:.25">◄</span>'+
          '<span class="bp-navbtn" id="bp-fwd"    style="opacity:.25">►</span>'+
          '<span class="bp-navbtn" id="bp-reload">↺</span>'+
        '</div>'+
        '<div class="bp-addr-wrap">'+
          '<span class="bp-lock" id="bp-lock">🔒</span>'+
          '<input class="bp-addr" id="bp-addr" type="text" spellcheck="false" autocomplete="off" placeholder="Search or type URL..."/>'+
          '<span class="bp-status" id="bp-status"></span>'+
        '</div>'+
        '<div class="bp-actions">'+
          '<span class="bp-navbtn" id="bp-newtab" title="Open in new tab" style="font-size:11px;letter-spacing:0">↗</span>'+
        '</div>'+
      '</div>'+
      '<div class="bp-blocked-bar" id="bp-blocked-bar" style="display:none">'+
        '<span>⚠ This site blocks embedding.</span>'+
        '<a id="bp-blocked-link" href="#" target="_blank" class="bp-open-ext">Open in new tab →</a>'+
      '</div>'+
      '<div class="bp-body">'+
        '<div class="bp-progress" id="bp-progress"></div>'+
        '<iframe id="bp-frame" '+
          'sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-top-navigation-by-user-activation" '+
          'referrerpolicy="no-referrer" allow="camera;microphone"></iframe>'+
        '<div class="bp-shield" id="bp-shield" style="display:none">'+
          '<div class="bp-shield-icon">🔒</div>'+
          '<div class="bp-shield-title">SITE BLOCKED EMBEDDING</div>'+
          '<div class="bp-shield-sub">This site prevents loading inside frames.<br>Open it in a new tab to view.</div>'+
          '<a class="bp-shield-btn" id="bp-shield-link" href="#" target="_blank">Open in new tab  ↗</a>'+
        '</div>'+
      '</div>';

    device.appendChild(browserPanel);
    _syncPanelColors(cfg.color);

    // ── progress bar animation on load
    const prog=browserPanel.querySelector('#bp-progress');
    function startProgress(){
      if(!prog)return;
      prog.style.width='0%';prog.classList.remove('done');prog.style.opacity='1';
      let w=0;
      const iv=setInterval(()=>{
        w+=Math.random()*8;if(w>85)w=85;
        prog.style.width=w+'%';
        if(w>=85)clearInterval(iv);
      },120);
      return iv;
    }
    function finishProgress(iv){
      if(iv)clearInterval(iv);
      if(!prog)return;
      prog.style.width='100%';
      setTimeout(()=>prog.classList.add('done'),300);
    }

    const frame=browserPanel.querySelector('#bp-frame');
    let progIv=null;

    let loadTimeout=null;
    frame.addEventListener('load',()=>{
      finishProgress(progIv);progIv=null;
      clearTimeout(loadTimeout);
      const status=browserPanel.querySelector('#bp-status');
      const bar=browserPanel.querySelector('#bp-blocked-bar');
      const shield=browserPanel.querySelector('#bp-shield');
      const currentSrc=frame.src;

      if(!currentSrc||currentSrc==='about:blank'){
        // just cleared, not blocked
        return;
      }

      // Try to detect if frame content is accessible
      // Cross-origin success = can NOT read contentDocument but frame IS loaded = OK
      // Blocked by X-Frame-Options = browser shows error page within frame
      // We can't distinguish perfectly, so default to SHOW content (not show shield)
      // Only show shield if we KNOW it's blocked (hard-blocked list handled before navigateTo)
      let isFrameBlocked=false;
      try{
        // same-origin: we can read doc
        const doc=frame.contentDocument;
        if(doc&&(doc.URL==='about:blank'||doc.title==='')&&currentSrc&&currentSrc!=='about:blank'){
          // empty doc despite having a URL — likely blocked
          isFrameBlocked=true;
        }
      }catch(e){
        // cross-origin access denied = frame LOADED successfully cross-origin = NOT blocked
        isFrameBlocked=false;
      }

      if(isFrameBlocked){
        if(shield){shield.style.display='flex';const sl=shield.querySelector('#bp-shield-link');if(sl)sl.href=currentSrc;}
        if(bar){bar.style.display='flex';const lnk=bar.querySelector('#bp-blocked-link');if(lnk)lnk.href=currentSrc;}
        if(status)status.textContent='blocked';
      } else {
        if(shield)shield.style.display='none';
        if(bar)bar.style.display='none';
        if(status)status.textContent='';
      }
    });

    // Secondary block detection: if frame doesn't load anything after 8s, show open-external option
    frame.addEventListener('error',()=>{
      finishProgress(progIv);progIv=null;
      const shield=browserPanel.querySelector('#bp-shield');
      const bar=browserPanel.querySelector('#bp-blocked-bar');
      const status=browserPanel.querySelector('#bp-status');
      if(shield){shield.style.display='flex';const sl=shield.querySelector('#bp-shield-link');if(sl)sl.href=frame.src;}
      if(bar){bar.style.display='flex';const lnk=bar.querySelector('#bp-blocked-link');if(lnk)lnk.href=frame.src;}
      if(status)status.textContent='error';
    });

    // ── nav buttons
    browserPanel.querySelector('#bp-close').addEventListener('click',e=>{e.stopPropagation();destroyBrowserPanel();});
    browserPanel.querySelector('#bp-min').addEventListener('click',e=>{
      e.stopPropagation();
      // shrink to header only (minimize)
      const body=browserPanel.querySelector('.bp-body');
      const bar=browserPanel.querySelector('.bp-blocked-bar');
      const minimized=browserPanel.dataset.minimized==='1';
      if(minimized){
        if(body)body.style.display='';if(bar)bar.style.display='';
        browserPanel.dataset.minimized='0';
      } else {
        if(body)body.style.display='none';if(bar)bar.style.display='none';
        browserPanel.dataset.minimized='1';
      }
    });
    browserPanel.querySelector('#bp-max').addEventListener('click',e=>{
      e.stopPropagation();window.open(browserHistory[browserHistIdx]||'','_blank');
    });
    browserPanel.querySelector('#bp-newtab').addEventListener('click',e=>{
      e.stopPropagation();window.open(browserHistory[browserHistIdx]||'','_blank');
    });
    browserPanel.querySelector('#bp-back').addEventListener('click',e=>{
      e.stopPropagation();
      if(browserHistIdx>0){browserHistIdx--;const url=browserHistory[browserHistIdx];
        const addr=browserPanel.querySelector('#bp-addr');
        if(frame)frame.src=url;if(addr)addr.value=url;updateNavBtns();
        progIv=startProgress();
      }
    });
    browserPanel.querySelector('#bp-fwd').addEventListener('click',e=>{
      e.stopPropagation();
      if(browserHistIdx<browserHistory.length-1){browserHistIdx++;const url=browserHistory[browserHistIdx];
        const addr=browserPanel.querySelector('#bp-addr');
        if(frame)frame.src=url;if(addr)addr.value=url;updateNavBtns();
        progIv=startProgress();
      }
    });
    browserPanel.querySelector('#bp-reload').addEventListener('click',e=>{
      e.stopPropagation();
      const s=frame.src;frame.src='about:blank';
      setTimeout(()=>{frame.src=s;progIv=startProgress();},50);
    });

    const addr=browserPanel.querySelector('#bp-addr');
    addr.addEventListener('click',e=>{e.stopPropagation();addr.select();});
    addr.addEventListener('keydown',e=>{
      e.stopPropagation();
      if(e.key!=='Enter')return;
      let v=addr.value.trim();if(!v)return;
      // smart URL detection
      if(!v.startsWith('http')&&!v.includes(' ')&&v.includes('.')){v='https://'+v;}
      else if(!v.startsWith('http')){/* redirect to search panel */if(window._toggleSearchPanel&&!document.getElementById('search-panel'))window._toggleSearchPanel();const spInp=document.getElementById('sp-input');if(spInp){spInp.value=v;document.getElementById('sp-go')&&document.getElementById('sp-go').click();}destroyBrowserPanel();return;}
      const shield=browserPanel.querySelector('#bp-shield');
      if(shield)shield.style.display='none';
      navigateTo(v);
    });

    requestAnimationFrame(()=>requestAnimationFrame(()=>browserPanel.classList.add('open')));
    if(initUrl){
      // small delay so animation starts before frame load
      setTimeout(()=>navigateTo(initUrl),80);
    }
  }

  function destroyBrowserPanel(){
    if(!browserPanel)return;
    browserPanel.style.transition='opacity .3s ease, transform .3s cubic-bezier(.4,0,.2,1)';
    browserPanel.style.opacity='0';
    browserPanel.style.transform='scale(.92) translateY(12px)';
    const p=browserPanel;browserPanel=null;
    browserHistory=[];browserHistIdx=-1;
    // animate search panel restoring
    if(searchPanel){
      searchPanel.style.transition='height .4s cubic-bezier(.4,0,.2,1), opacity .4s ease';
      searchPanel.style.height='260px';
      searchPanel.style.opacity='1';
    }
    setTimeout(()=>p.parentNode&&p.parentNode.removeChild(p),320);
  }
  window._toggleBrowserPanel=function(url){
    if(browserPanel&&!url)destroyBrowserPanel();
    else openInBrowser(url||'saku:start');
  };

  // ── Patch all search result links to open in browser panel
  const origCreateSearchPanel=createSearchPanel;
  function createSearchPanelPatched(){
    origCreateSearchPanel();
    // intercept all link clicks after panel is shown
    setTimeout(()=>{
      if(!searchPanel)return;
      // re-wire result cards
      searchPanel.addEventListener('click',e=>{
        const link=e.target.closest('a.sp-result-link,a.sp-more-link,a.sp-link');
        if(!link)return;
        const href=link.getAttribute('href');
        if(!href||href==='#')return;
        e.preventDefault();e.stopPropagation();
        openInBrowser(href);
      });
    },300);
  }
  // override
  window._toggleSearchPanel=function(){
    if(searchPanel)destroySearchPanel(); else createSearchPanelPatched();
  };
  // re-wire on future search results too
  const origDoSearch=null; // will be handled via event delegation above

  // ── Commands

  const prevRunBrowser=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-net'||cmd==='saku-terminal-panel'){
      const isCp=document.body.classList.contains('cyberpunk-mode')||document.body.classList.contains('expert-mode');
      if(!isCp){termPrint('err','ERR: Cyberpunk/Expert mode required.');return;}
      const existing=document.getElementById('sec-panel');
      if(existing){
        // toggle off
        existing.classList.remove('open');
        setTimeout(()=>existing.parentNode&&existing.parentNode.removeChild(existing),520);
        termPrint('ok','>> NET TERMINAL: CLOSED.');
      } else {
        if(window._crtCreateSecPanel)window._crtCreateSecPanel();
        setTimeout(()=>window._syncPanelColors&&window._syncPanelColors(cfg.color),80);
        termPrint('ok','>> NET TERMINAL: ONLINE.');
      }
      return;
    }
    if(cmd==='saku-browser'||cmd.startsWith('saku-browser ')){
      if(!document.body.classList.contains('expert-mode')){termPrint('err','ERR: Expert mode required.');return;}
      const url=cmd.split(' ').slice(1).join(' ').trim()||'https://en.wikipedia.org';
      openInBrowser(url.startsWith('http')?url:'https://'+url);
      termPrint('ok','>> BROWSER: '+url);return;
    }
    if(prevRunBrowser)prevRunBrowser(cmd); else runCommand(cmd);
  };

  // cleanup
  const origDisableBrowser=window._disableExpert;
  window._disableExpert=async function(silent){
    destroyBrowserPanel();
    if(origDisableBrowser)await origDisableBrowser(silent);
  };
})();
// ═══════════════════════════════════════════════════════
// SAKUMAR — Marshall Emberton III CSS Mode
// SECRET command: sakumar / exit: saku-originon
// ═══════════════════════════════════════════════════════
(function(){
  let active=false;

  // ── AUTH ─────────────────────────────────────────────
  const M_HASH=[80,111,116,116,101,114,95,48,53,49,49,53,50].map(n=>String.fromCharCode(n)).join('');
  let mAuthPending=false;

  function showMarshallAuth(){
    if(mAuthPending)return;
    mAuthPending=true;
    const inp=document.getElementById('term-input');
    inp.type='password';
    inp.placeholder='enter access key...';
    inp.setAttribute('data-mauth','1');
    termPrint('sys','─────────────────────────────');
    termPrint('sys','SAKUMAR // ACCESS RESTRICTED');
    termPrint('sys','Enter security key:');
    termPrint('sys','─────────────────────────────');
  }

  // intercept term input for marshall auth
  (function(){
    const origAddEL=document.getElementById('term-input').addEventListener.bind(document.getElementById('term-input'));
    const termInp=document.getElementById('term-input');
    termInp.addEventListener('keydown',function(e){
      if(e.key!=='Enter')return;
      if(!termInp.getAttribute('data-mauth'))return;
      e.stopImmediatePropagation();
      const raw=termInp.value;
      termInp.value='';
      termInp.type='text';
      termInp.placeholder='enter command...';
      termInp.removeAttribute('data-mauth');
      mAuthPending=false;
      const echo=document.createElement('div');
      echo.className='term-line';echo.style.opacity='.42';
      echo.textContent='▸ '+'*'.repeat(raw.length);
      document.getElementById('term-log').appendChild(echo);
      if(raw.trim()===M_HASH){
        termPrint('ok','>> ACCESS GRANTED');
        termPrint('sys','>> IDENTITY VERIFIED. PROCEEDING...');
        setTimeout(enable,400);
      } else {
        termPrint('err','ERR :: ACCESS DENIED');
        termPrint('sys','AUTHORIZATION FAILED');
        // shake effect
        const scr=document.querySelector('.screen');
        scr.style.animation='glitch-shake .4s ease';
        setTimeout(()=>scr.style.animation='',400);
      }
    },true);
  })();

  async function enable(){
    if(active)return;
    active=true;
    window._modeSwitching=true;
    if(window._expertMode&&window._disableExpert)await window._disableExpert(true);
    else if(window._cpMode&&window._cpMode()&&window._disableCyberpunkClean)await window._disableCyberpunkClean();
    window._modeSwitching=false;

    const scr=document.querySelector('.screen');

    // loading overlay
    let loader=document.getElementById('msl-loader');
    if(loader)loader.parentNode.removeChild(loader);
    loader=document.createElement('div');
    loader.id='msl-loader';
    loader.style.cssText='position:absolute;inset:0;background:#000;z-index:99;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;border-radius:inherit;';
    loader.innerHTML=
      '<div style="font-family:\'Share Tech Mono\',monospace;font-size:10px;color:rgba(200,168,75,.7);letter-spacing:4px;">SAKUMAR</div>'+
      '<div style="width:160px;height:2px;background:rgba(200,168,75,.12);border-radius:2px;overflow:hidden;">'+
        '<div id="msl-bar" style="height:100%;width:0%;background:#c8a84b;border-radius:2px;box-shadow:0 0 6px #c8a84b;"></div>'+
      '</div>';
    scr.appendChild(loader);

    // animate 0→100%
    await new Promise(res=>{
      let pct=0;
      const iv=setInterval(()=>{
        pct=Math.min(100,pct+Math.random()*15+5);
        const b=document.getElementById('msl-bar');
        if(b)b.style.width=pct+'%';
        if(pct>=100){clearInterval(iv);setTimeout(res,180);}
      },70);
    });

    // fade out loader
    loader.style.transition='opacity .35s';loader.style.opacity='0';
    await new Promise(r=>setTimeout(r,360));
    if(loader.parentNode)loader.parentNode.removeChild(loader);

    setColor('#c8a84b');
    document.body.classList.add('marshall-mode');
    goToSmooth('clock');
    showToast('🔊 SAKUMAR // ONLINE');
    termPrint('ok','>> SAKUMAR: EMBERTON III // CONNECTED');
    termPrint('sys','saku-originon to restore.');
  }

  function disable(silent){
    if(!active)return;
    active=false;
    document.body.classList.remove('marshall-mode');
    setColor('#00ff88');
    if(!silent){
      showToast('ORIGIN RESTORED');
      termPrint('ok','>> ORIGIN MODE RESTORED.');
    }
  }

  // expose so other modes can disable marshall silently
  window._disableMarshall=()=>disable(true);

  let pendingCmd=null; // waiting for y/n confirmation

  const prev=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    // handle y/n confirmation
    if(pendingCmd&&(cmd==='y'||cmd==='Y'||cmd==='yes')){
      const target=pendingCmd; pendingCmd=null;
      const lang2=cfg&&cfg.lang||'th';
      const ok={th:'>> ยืนยัน กำลัง switch...',en:'>> Confirmed. Switching...',
        ja:'>> 確認。切り替え中...',de:'>> Bestätigt. Wechsle...',
        fr:'>> Confirmé. Changement...',es:'>> Confirmado. Cambiando...'};
      termPrint('ok',ok[lang2]||ok.en);
      // disable marshall silently then go terminal then switch with animation
      disable(true);
      goTo('terminal');
      setTimeout(()=>{
        if(prev)prev(target); else runCommand(target);
      },300);
      return;
    }
    if(pendingCmd&&(cmd==='n'||cmd==='N'||cmd==='no')){
      pendingCmd=null;
      const lang2=cfg&&cfg.lang||'th';
      const no={th:'>> ยกเลิก ยังอยู่ SAKUMAR mode',en:'>> Cancelled. Staying in SAKUMAR.',
        ja:'>> キャンセル。SAKUMARモード継続。',de:'>> Abgebrochen.',
        fr:'>> Annulé.',es:'>> Cancelado.'};
      termPrint('sys',no[lang2]||no.en);
      return;
    }
    if(pendingCmd&&(cmd==='n'||cmd==='N'||cmd==='no')){
      pendingCmd=null;
      termPrint('sys','>> CANCELLED. Staying in SAKUMAR mode.');
      return;
    }

    if(cmd==='saku-marshall'){
      if(active)termPrint('sys','Already in SAKUMAR mode.');
      else showMarshallAuth();
      return;
    }
    // switching from marshall → cyberpunk/expert — ask first
    if(active&&(cmd==='saku-cyberpunk'||cmd==='saku-cyberpunk-expert')){
      pendingCmd=cmd;
      const lang=cfg&&cfg.lang||'th';
      const msgs={
        th:['┌─────────────────────────┐',
            '│  ออกจาก SAKUMAR mode?   │',
            '│  y = ใช่  /  n = ไม่    │',
            '└─────────────────────────┘'],
        en:['┌─────────────────────────┐',
            '│  Exit SAKUMAR mode?     │',
            '│  y = yes  /  n = no     │',
            '└─────────────────────────┘'],
        ja:['┌─────────────────────────┐',
            '│  SAKUMARモードを終了?   │',
            '│  y = はい  /  n = いいえ│',
            '└─────────────────────────┘'],
        de:['┌─────────────────────────┐',
            '│  SAKUMAR verlassen?     │',
            '│  y = ja  /  n = nein   │',
            '└─────────────────────────┘'],
        fr:['┌─────────────────────────┐',
            '│  Quitter SAKUMAR?       │',
            '│  y = oui  /  n = non   │',
            '└─────────────────────────┘'],
        es:['┌─────────────────────────┐',
            '│  ¿Salir de SAKUMAR?     │',
            '│  y = sí  /  n = no     │',
            '└─────────────────────────┘'],
      };
      (msgs[lang]||msgs.en).forEach(l=>termPrint('sys',l));
      return;
    }
    // saku-originon while in marshall
    if(cmd==='saku-originon'&&active){
      disable(false);
      return;
    }
    if(prev)prev(cmd); else runCommand(cmd);
  };
})();


// ═══════════════════════════════════════════════════════



// ═══════════════════════════════════════════════════════
// QUICK NOTE — saku-note
// ═══════════════════════════════════════════════════════
(function(){
  const STORE_KEY='saku_notes';
  function loadNotes(){try{return JSON.parse(localStorage.getItem(STORE_KEY)||'[]');}catch{return[];}}
  function saveNotes(n){localStorage.setItem(STORE_KEY,JSON.stringify(n));}

  // register page
  const pageId='note';
  if($('page-note')){
    // already exists
  } else {
    const pg=document.createElement('div');
    pg.id='page-note'; pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ QUICK NOTE</div>
      <div style="display:flex;gap:6px;margin-bottom:6px;">
        <textarea id="note-input" rows="3"
          style="flex:1;background:rgba(0,0,0,.3);border:1px solid var(--gd);border-radius:4px;
          color:var(--g);font-family:var(--f2);font-size:12px;padding:6px 8px;resize:none;outline:none;"
          placeholder="พิมโน้ต..."></textarea>
        <button id="note-save" class="sbtn" style="align-self:stretch;padding:0 10px;font-size:10px;">SAVE</button>
      </div>
      <div id="note-list" style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:5px;"></div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  function renderNotes(){
    const list=document.getElementById('note-list'); if(!list)return;
    const notes=loadNotes();
    list.innerHTML='';
    if(!notes.length){list.innerHTML='<div style="font-size:11px;color:var(--gd);opacity:.5;letter-spacing:2px;">NO NOTES YET</div>';return;}
    notes.slice().reverse().forEach((n,i)=>{
      const d=document.createElement('div');
      d.style.cssText='background:rgba(0,0,0,.25);border:1px solid var(--gd);border-radius:4px;padding:6px 8px;position:relative;';
      d.innerHTML=`<div style="font-size:11px;color:var(--g);white-space:pre-wrap;word-break:break-all;">${n.text}</div>
        <div style="font-size:9px;color:var(--gd);margin-top:3px;opacity:.6;">${n.time}</div>
        <span data-del="${notes.length-1-i}" style="position:absolute;top:4px;right:6px;cursor:pointer;font-size:10px;color:var(--gd);opacity:.5;">✕</span>`;
      list.appendChild(d);
    });
    list.querySelectorAll('[data-del]').forEach(btn=>{
      btn.onclick=e=>{e.stopPropagation();const notes2=loadNotes();notes2.splice(parseInt(btn.dataset.del),1);saveNotes(notes2);renderNotes();};
    });
  }

  document.addEventListener('click',e=>{
    const save=e.target.closest('#note-save');
    if(save){
      e.stopPropagation();
      const inp=document.getElementById('note-input');
      const text=(inp&&inp.value||'').trim(); if(!text)return;
      const notes=loadNotes();
      const now=getNow();
      notes.push({text,time:pad(now.getHours())+':'+pad(now.getMinutes())+' · '+now.getDate()+'/'+(now.getMonth()+1)+'/'+(now.getFullYear())});
      saveNotes(notes); inp.value=''; renderNotes();
      showToast('NOTE SAVED');
    }
  });

  // init on navigate
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-note'){goTo('note');setTimeout(renderNotes,200);return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
  // also hook goTo
  const origGoTo=window._origGoTo_note||null;
  const _hooked=goTo;
  // patch via PAGE_LABELS
  window._sakuPageInit['note']=renderNotes;
  PAGE_LABELS['note']='◈ QUICK NOTE';
  COMMANDS['saku-note']={desc:'จดโน้ตด่วน · Quick Note'};
})();

// ═══════════════════════════════════════════════════════
// WATER TRACKER — saku-water
// ═══════════════════════════════════════════════════════
(function(){
  const KEY='saku_water';
  function todayKey(){const n=getNow();return `${n.getFullYear()}-${n.getMonth()+1}-${n.getDate()}`;}
  function getToday(){const d=JSON.parse(localStorage.getItem(KEY)||'{}');const k=todayKey();return d[k]||0;}
  function addGlass(){
    const d=JSON.parse(localStorage.getItem(KEY)||'{}');
    const k=todayKey(); d[k]=(d[k]||0)+1;
    localStorage.setItem(KEY,JSON.stringify(d));
    return d[k];
  }
  const GOAL=8; // แก้ว

  // create page
  if(!$('page-water')){
    const pg=document.createElement('div');
    pg.id='page-water'; pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ WATER TRACKER</div>
      <div style="text-align:center;margin:8px 0;">
        <div id="water-count" style="font-size:3em;font-weight:bold;color:var(--g);text-shadow:0 0 14px var(--g);line-height:1;">0</div>
        <div style="font-size:11px;color:var(--gd);letter-spacing:3px;margin-top:2px;">/ ${GOAL} แก้ว วันนี้</div>
      </div>
      <div style="margin:8px 0;height:8px;background:rgba(0,0,0,.3);border-radius:4px;border:1px solid var(--gd);overflow:hidden;">
        <div id="water-bar" style="height:100%;width:0%;background:var(--g);border-radius:4px;box-shadow:0 0 8px var(--g);transition:width .4s ease;"></div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;" id="water-cups"></div>
      <button id="water-add" class="sbtn" style="margin-top:8px;font-size:13px;letter-spacing:3px;">+ เพิ่ม 1 แก้ว</button>
      <div id="water-msg" style="font-size:11px;color:var(--gd);text-align:center;margin-top:6px;min-height:16px;"></div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  function renderWater(){
    const count=getToday();
    const countEl=document.getElementById('water-count');
    const barEl=document.getElementById('water-bar');
    const cupsEl=document.getElementById('water-cups');
    const msgEl=document.getElementById('water-msg');
    if(countEl)countEl.textContent=count;
    if(barEl)barEl.style.width=Math.min(100,count/GOAL*100)+'%';
    if(cupsEl){
      cupsEl.innerHTML='';
      for(let i=0;i<GOAL;i++){
        const c=document.createElement('div');
        c.style.cssText=`width:28px;height:28px;border-radius:4px;border:1px solid var(--gd);
          display:flex;align-items:center;justify-content:center;font-size:14px;
          background:${i<count?'rgba(var(--gr),var(--gg),var(--gb),.2)':'transparent'};
          opacity:${i<count?1:.3};`;
        c.textContent=i<count?'💧':'○';
        cupsEl.appendChild(c);
      }
    }
    if(msgEl){
      const msgs=['เริ่มวันด้วยน้ำสักแก้วนะครับ!','ดีมาก! ดื่มต่อไป','ครึ่งทางแล้ว!','เกือบถึงเป้าแล้ว!','ถึงเป้าวันนี้แล้ว! '];
      const idx=count>=GOAL?4:count>=6?3:count>=4?2:count>=2?1:0;
      msgEl.textContent=msgs[idx];
    }
  }

  document.addEventListener('click',e=>{
    if(e.target.closest('#water-add')){
      e.stopPropagation();
      const count=addGlass();
      renderWater();
      if(count>=GOAL)showToast('🎉 ถึงเป้าน้ำวันนี้แล้ว!');
      else showToast(`💧 ${count}/${GOAL} แก้ว`);
    }
  });

  window._sakuPageInit['water']=renderWater;
  PAGE_LABELS['water']='💧 WATER TRACKER';
  COMMANDS['saku-water']={desc:'ติดตามการดื่มน้ำ · Water Tracker'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-water'){goTo('water');setTimeout(renderWater,200);return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// FOCUS SESSION — saku-focus
// ═══════════════════════════════════════════════════════
(function(){
  let focusActive=false,focusRaf=null,focusStart=0,focusDur=25*60,focusGoal='';
  const KEY='saku_focus_log';

  if(!$('page-focus')){
    const pg=document.createElement('div');
    pg.id='page-focus'; pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ FOCUS SESSION</div>
      <input id="focus-goal-inp" class="mus-url-input" placeholder="เป้าหมาย session นี้..." style="margin-bottom:6px;width:100%;box-sizing:border-box;" maxlength="80"/>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
        ${[15,25,45,60].map(m=>`<span class="amb-btn" data-min="${m}">${m} นาที</span>`).join('')}
      </div>
      <div style="text-align:center;margin:6px 0;">
        <div id="focus-timer" style="font-size:2.8em;font-weight:bold;color:var(--g);text-shadow:0 0 16px var(--g);letter-spacing:4px;">25:00</div>
        <div id="focus-goal-disp" style="font-size:11px;color:var(--gd);margin-top:3px;min-height:16px;"></div>
      </div>
      <div style="margin:6px 0;height:5px;background:rgba(0,0,0,.3);border-radius:3px;border:1px solid var(--gd);overflow:hidden;">
        <div id="focus-prog" style="height:100%;width:0%;background:var(--g);border-radius:3px;box-shadow:0 0 6px var(--g);transition:width .5s ease;"></div>
      </div>
      <div style="display:flex;gap:6px;margin-top:8px;">
        <button id="focus-start" class="sbtn" style="flex:1;font-size:12px;">▶ START</button>
        <button id="focus-stop" class="sbtn red" style="flex:1;font-size:12px;display:none;">■ STOP</button>
      </div>
      <div id="focus-log-list" style="flex:1;overflow-y:auto;margin-top:8px;display:flex;flex-direction:column;gap:4px;"></div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  function renderFocusTimer(){
    const el=document.getElementById('focus-timer'); if(!el)return;
    if(!focusActive){el.textContent=fmtTime(focusDur);return;}
    const elapsed=(Date.now()-focusStart)/1000;
    const remain=Math.max(0,focusDur-elapsed);
    el.textContent=fmtTime(Math.ceil(remain));
    const prog=document.getElementById('focus-prog');
    if(prog)prog.style.width=(elapsed/focusDur*100)+'%';
    if(remain<=0){endFocus(true);}
    else focusRaf=requestAnimationFrame(renderFocusTimer);
  }
  function fmtTime(s){return `${Math.floor(s/60).toString().padStart(2,'0')}:${(Math.ceil(s%60)).toString().padStart(2,'0')}`;}

  function startFocus(){
    if(focusActive)return;
    focusGoal=(document.getElementById('focus-goal-inp')||{}).value||'';
    focusActive=true; focusStart=Date.now();
    document.getElementById('focus-start').style.display='none';
    document.getElementById('focus-stop').style.display='';
    const gd=document.getElementById('focus-goal-disp');
    if(gd)gd.textContent=focusGoal||'Focus session started';
    renderFocusTimer();
    showToast('🎯 FOCUS SESSION STARTED');
  }

  function endFocus(completed=false){
    if(!focusActive)return;
    const elapsed=Math.round((Date.now()-focusStart)/1000);
    focusActive=false;
    if(focusRaf){cancelAnimationFrame(focusRaf);focusRaf=null;}
    document.getElementById('focus-start').style.display='';
    document.getElementById('focus-stop').style.display='none';
    // log
    let log=[];try{log=JSON.parse(localStorage.getItem(KEY)||'[]');}catch(e){}
    const now=getNow();
    log.push({goal:focusGoal,dur:elapsed,completed,time:pad(now.getHours())+':'+pad(now.getMinutes())});
    if(log.length>20)log.shift();
    localStorage.setItem(KEY,JSON.stringify(log));
    renderFocusLog();
    if(completed){beep(3);showToast('✅ FOCUS SESSION COMPLETE!');}
    else showToast(`⏹ STOPPED · ${fmtTime(elapsed)}`);
    const el=document.getElementById('focus-timer');
    if(el)el.textContent=fmtTime(focusDur);
    const prog=document.getElementById('focus-prog');
    if(prog)prog.style.width='0%';
  }

  function renderFocusLog(){
    const list=document.getElementById('focus-log-list'); if(!list)return;
    let log=[];try{log=JSON.parse(localStorage.getItem(KEY)||'[]');}catch(e){}
    list.innerHTML=log.length?'':'<div style="font-size:10px;color:var(--gd);opacity:.4;letter-spacing:2px;">NO SESSIONS YET</div>';
    log.slice().reverse().slice(0,5).forEach(s=>{
      const d=document.createElement('div');
      d.style.cssText='font-size:10px;color:var(--gd);border-left:2px solid var(--gd);padding:2px 6px;opacity:.7;';
      d.textContent=`${s.time} · ${fmtTime(s.dur)} · ${s.completed?'✅':'⏹'} ${s.goal||'—'}`;
      list.appendChild(d);
    });
  }

  document.addEventListener('click',e=>{
    const mb=e.target.closest('[data-min]');
    if(mb&&document.getElementById('page-focus')&&!document.getElementById('page-focus').classList.contains('hidden')){
      e.stopPropagation();
      focusDur=parseInt(mb.dataset.min)*60;
      document.querySelectorAll('[data-min]').forEach(b=>b.classList.remove('active'));
      mb.classList.add('active');
      const el=document.getElementById('focus-timer');
      if(el&&!focusActive)el.textContent=fmtTime(focusDur);
    }
    if(e.target.closest('#focus-start')){e.stopPropagation();startFocus();}
    if(e.target.closest('#focus-stop')){e.stopPropagation();endFocus(false);}
  });

  window._sakuPageInit['focus']=renderFocusLog;
  PAGE_LABELS['focus']='🎯 FOCUS SESSION';
  COMMANDS['saku-focus']={desc:'Focus session timer · จับเวลา focus'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-focus'){goTo('focus');setTimeout(renderFocusLog,200);return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// LOCATION NOTE — saku-location
// ═══════════════════════════════════════════════════════
(function(){
  const KEY='saku_locations';
  function loadLocs(){try{return JSON.parse(localStorage.getItem(KEY)||'[]');}catch{return[];}}
  function saveLocs(l){localStorage.setItem(KEY,JSON.stringify(l));}

  if(!$('page-location')){
    const pg=document.createElement('div');
    pg.id='page-location'; pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ LOCATION NOTE</div>
      <div style="display:flex;gap:6px;margin-bottom:6px;">
        <input id="loc-label" class="mus-url-input" placeholder="ชื่อสถานที่..." style="flex:1;"/>
        <button id="loc-save" class="sbtn" style="font-size:10px;padding:3px 10px;white-space:nowrap;">📍 SAVE</button>
      </div>
      <div id="loc-status" style="font-size:10px;color:var(--gd);min-height:16px;margin-bottom:6px;letter-spacing:1px;"></div>
      <div id="loc-list" style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:5px;"></div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  function renderLocs(){
    const list=document.getElementById('loc-list'); if(!list)return;
    const locs=loadLocs();
    list.innerHTML='';
    if(!locs.length){list.innerHTML='<div style="font-size:11px;color:var(--gd);opacity:.4;letter-spacing:2px;">NO SAVED LOCATIONS</div>';return;}
    locs.slice().reverse().forEach((l,i)=>{
      const d=document.createElement('div');
      d.style.cssText='background:rgba(0,0,0,.25);border:1px solid var(--gd);border-radius:4px;padding:6px 8px;display:flex;justify-content:space-between;align-items:center;gap:6px;';
      d.innerHTML=`<div style="flex:1;">
        <div style="font-size:11px;color:var(--g);font-weight:bold;">${l.label||'Unnamed'}</div>
        <div style="font-size:9px;color:var(--gd);opacity:.7;margin-top:2px;">${l.lat.toFixed(5)}, ${l.lng.toFixed(5)}</div>
        <div style="font-size:9px;color:var(--gd);opacity:.5;">${l.time}</div>
      </div>
      <div style="display:flex;gap:4px;">
        <a href="https://maps.google.com/?q=${l.lat},${l.lng}" target="_blank" class="sbtn" style="font-size:9px;padding:2px 7px;text-decoration:none;">MAP</a>
        <span data-del="${locs.length-1-i}" style="cursor:pointer;font-size:10px;color:var(--gd);padding:2px 6px;opacity:.5;">✕</span>
      </div>`;
      list.appendChild(d);
    });
    list.querySelectorAll('[data-del]').forEach(btn=>{
      btn.onclick=e=>{e.stopPropagation();const l2=loadLocs();l2.splice(parseInt(btn.dataset.del),1);saveLocs(l2);renderLocs();};
    });
  }

  document.addEventListener('click',e=>{
    if(e.target.closest('#loc-save')){
      e.stopPropagation();
      const label=(document.getElementById('loc-label')||{}).value||'';
      const status=document.getElementById('loc-status');
      if(status)status.textContent='กำลังหาพิกัด...';
      if(!navigator.geolocation){if(status)status.textContent='ERR: GPS ไม่รองรับ';return;}
      navigator.geolocation.getCurrentPosition(pos=>{
        const locs=loadLocs();
        const now=getNow();
        locs.push({label,lat:pos.coords.latitude,lng:pos.coords.longitude,
          time:pad(now.getHours())+':'+pad(now.getMinutes())+' · '+now.getDate()+'/'+(now.getMonth()+1)});
        saveLocs(locs);
        if(document.getElementById('loc-label'))document.getElementById('loc-label').value='';
        if(status)status.textContent=`✅ บันทึกแล้ว: ${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`;
        renderLocs(); showToast('📍 LOCATION SAVED');
      },err=>{if(status)status.textContent='ERR: ไม่สามารถรับ GPS ได้';});
    }
  });

  window._sakuPageInit['location']=renderLocs;
  PAGE_LABELS['location']='📍 LOCATION NOTE';
  COMMANDS['saku-location']={desc:'บันทึกตำแหน่ง GPS · Location Note'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-location'){goTo('location');setTimeout(renderLocs,200);return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// SLEEP TIMER — saku-sleep
// ═══════════════════════════════════════════════════════
(function(){
  let sleepAlarm=null;
  if(!$('page-sleep')){
    const pg=document.createElement('div');
    pg.id='page-sleep'; pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ SLEEP TIMER</div>
      <div style="text-align:center;margin:8px 0 4px;">
        <div style="font-size:10px;color:var(--gd);letter-spacing:3px;margin-bottom:6px;">ตั้งเวลาปลุก</div>
        <input type="time" id="sleep-wake-time" style="background:rgba(0,0,0,.3);border:1px solid var(--gd);border-radius:4px;color:var(--g);font-family:var(--f2);font-size:1.8em;padding:6px 12px;text-align:center;outline:none;width:100%;box-sizing:border-box;"/>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0;">
        <span class="amb-btn" data-sleep-min="360">6 ชม.</span>
        <span class="amb-btn" data-sleep-min="420">7 ชม.</span>
        <span class="amb-btn active" data-sleep-min="480">8 ชม.</span>
        <span class="amb-btn" data-sleep-min="540">9 ชม.</span>
      </div>
      <div id="sleep-countdown" style="text-align:center;font-size:2.2em;font-weight:bold;color:var(--g);text-shadow:0 0 14px var(--g);letter-spacing:3px;margin:8px 0;">--:--</div>
      <div id="sleep-info" style="font-size:10px;color:var(--gd);text-align:center;margin-bottom:8px;min-height:16px;letter-spacing:1px;"></div>
      <button id="sleep-set" class="sbtn" style="width:100%;font-size:12px;letter-spacing:3px;">
        <svg viewBox="0 0 16 16" width="12" height="12" style="vertical-align:middle;margin-right:4px;"><path d="M8 1a7 7 0 100 14A7 7 0 008 1zM8 3v5l3 3-1 1-3.5-3.5V3z" fill="currentColor"/></svg>
        SET ALARM
      </button>
      <button id="sleep-cancel" class="sbtn red" style="width:100%;font-size:12px;letter-spacing:3px;display:none;margin-top:6px;">CANCEL ALARM</button>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  function setSleepAlarm(){
    const inp=document.getElementById('sleep-wake-time');
    if(!inp||!inp.value)return;
    const [h,m]=inp.value.split(':').map(Number);
    const now=getNow();
    const wake=new Date(now);
    wake.setHours(h,m,0,0);
    if(wake<=now)wake.setDate(wake.getDate()+1);
    const ms=wake-now;
    clearTimeout(sleepAlarm);
    sleepAlarm=setTimeout(()=>{
      beep(5); showToast('⏰ ถึงเวลาตื่นแล้ว!');
      const info=document.getElementById('sleep-info');
      if(info)info.textContent='⏰ ถึงเวลาตื่นแล้ว!';
      document.getElementById('sleep-cancel').style.display='none';
      document.getElementById('sleep-set').style.display='';
      clearInterval(window._sleepCountIv);
    },ms);
    // countdown
    clearInterval(window._sleepCountIv);
    window._sleepCountIv=setInterval(()=>{
      const el=document.getElementById('sleep-countdown'); if(!el)return;
      const rem=wake-getNow();
      if(rem<=0){el.textContent='00:00';clearInterval(window._sleepCountIv);return;}
      const hh=Math.floor(rem/3600000), mm=Math.floor((rem%3600000)/60000);
      el.textContent=`${pad(hh)}:${pad(mm)}`;
    },1000);
    document.getElementById('sleep-set').style.display='none';
    document.getElementById('sleep-cancel').style.display='';
    const info=document.getElementById('sleep-info');
    if(info)info.textContent=`ปลุก ${pad(h)}:${pad(m)} น. (อีก ${Math.floor(ms/3600000)} ชม. ${Math.floor((ms%3600000)/60000)} นาที)`;
    showToast(`🌙 ตั้งปลุก ${pad(h)}:${pad(m)}`);
  }

  document.addEventListener('click',e=>{
    if(e.target.closest('#sleep-set')){e.stopPropagation();setSleepAlarm();}
    if(e.target.closest('#sleep-cancel')){
      e.stopPropagation();
      clearTimeout(sleepAlarm);clearInterval(window._sleepCountIv);
      document.getElementById('sleep-set').style.display='';
      document.getElementById('sleep-cancel').style.display='none';
      document.getElementById('sleep-countdown').textContent='--:--';
      document.getElementById('sleep-info').textContent='';
      showToast('ยกเลิกนาฬิกาปลุกแล้ว');
    }
    const mb=e.target.closest('[data-sleep-min]');
    if(mb){
      e.stopPropagation();
      const min=parseInt(mb.dataset.sleepMin);
      const wake=new Date(getNow().getTime()+min*60000);
      const inp=document.getElementById('sleep-wake-time');
      if(inp)inp.value=pad(wake.getHours())+':'+pad(wake.getMinutes());
      document.querySelectorAll('[data-sleep-min]').forEach(b=>b.classList.remove('active'));
      mb.classList.add('active');
    }
  });

  PAGE_LABELS['sleep']='▌ SLEEP TIMER';
  COMMANDS['saku-sleep']={desc:'ตั้งนาฬิกาปลุก · Sleep Timer'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-sleep'){goTo('sleep');return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// IF TIMER (Intermittent Fasting) — saku-if
// ═══════════════════════════════════════════════════════
(function(){
  const KEY='saku_if';
  function getState(){try{return JSON.parse(localStorage.getItem(KEY)||'null');}catch{return null;}}
  function setState(s){localStorage.setItem(KEY,JSON.stringify(s));}

  if(!$('page-if')){
    const pg=document.createElement('div');
    pg.id='page-if'; pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ IF TIMER</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
        ${[[16,8],[18,6],[20,4],[23,1]].map(([f,e])=>`<span class="amb-btn" data-if="${f}">${f}:${e}</span>`).join('')}
      </div>
      <div style="text-align:center;margin:8px 0;">
        <div id="if-phase" style="font-size:10px;color:var(--gd);letter-spacing:4px;margin-bottom:4px;">FASTING</div>
        <div id="if-timer" style="font-size:3em;font-weight:bold;color:var(--g);text-shadow:0 0 18px var(--g);letter-spacing:4px;line-height:1;">00:00:00</div>
        <div id="if-prog-label" style="font-size:10px;color:var(--gd);margin-top:4px;letter-spacing:2px;">0 / 16 ชั่วโมง</div>
      </div>
      <div style="margin:6px 0;height:8px;background:rgba(0,0,0,.3);border-radius:4px;border:1px solid var(--gd);overflow:hidden;">
        <div id="if-bar" style="height:100%;width:0%;background:var(--g);border-radius:4px;box-shadow:0 0 8px var(--g);transition:width .5s ease;"></div>
      </div>
      <div style="display:flex;gap:6px;margin-top:8px;">
        <button id="if-start" class="sbtn" style="flex:1;font-size:12px;">▶ START FAST</button>
        <button id="if-stop" class="sbtn red" style="flex:1;font-size:12px;display:none;">■ BREAK FAST</button>
      </div>
      <div id="if-history" style="margin-top:8px;font-size:10px;color:var(--gd);opacity:.6;"></div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  let ifHours=16;
  clearInterval(window._ifIv);
  window._ifIv=setInterval(()=>{
    const s=getState(); if(!s||!s.start)return;
    if(curPage!=='if')return;
    const elapsed=(Date.now()-s.start)/1000;
    const total=s.fastHours*3600;
    const remain=Math.max(0,total-elapsed);
    const h=Math.floor(elapsed/3600),m=Math.floor((elapsed%3600)/60),sec=Math.floor(elapsed%60);
    const el=document.getElementById('if-timer'); if(el)el.textContent=`${pad(h)}:${pad(m)}:${pad(sec)}`;
    const bar=document.getElementById('if-bar'); if(bar)bar.style.width=Math.min(100,elapsed/total*100)+'%';
    const lbl=document.getElementById('if-prog-label'); if(lbl)lbl.textContent=`${h} / ${s.fastHours} ชั่วโมง`;
    const phase=document.getElementById('if-phase');
    if(phase)phase.textContent=elapsed<total?'FASTING ⟶':'✅ EATING WINDOW';
  },1000);

  document.addEventListener('click',e=>{
    const ib=e.target.closest('[data-if]');
    if(ib){e.stopPropagation();ifHours=parseInt(ib.dataset.if);document.querySelectorAll('[data-if]').forEach(b=>b.classList.remove('active'));ib.classList.add('active');}
    if(e.target.closest('#if-start')){
      e.stopPropagation();
      setState({start:Date.now(),fastHours:ifHours});
      document.getElementById('if-start').style.display='none';
      document.getElementById('if-stop').style.display='';
      showToast(`🍽️ เริ่ม ${ifHours}:${24-ifHours} IF`);
    }
    if(e.target.closest('#if-stop')){
      e.stopPropagation();
      const s=getState();
      if(s){
        const h=Math.floor((Date.now()-s.start)/3600000);
        showToast(`IF สิ้นสุด · fast ${h} ชั่วโมง`);
      }
      setState(null);
      document.getElementById('if-start').style.display='';
      document.getElementById('if-stop').style.display='none';
      document.getElementById('if-timer').textContent='00:00:00';
      document.getElementById('if-bar').style.width='0%';
    }
  });

  PAGE_LABELS['if']='▌ IF TIMER';
  COMMANDS['saku-if']={desc:'Intermittent Fasting Timer · จับเวลา IF'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-if'){const s=getState();goTo('if');
      setTimeout(()=>{
        if(s){document.getElementById('if-start').style.display='none';document.getElementById('if-stop').style.display='';}
      },200);return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// HABIT TRACKER — saku-habit
// ═══════════════════════════════════════════════════════
(function(){
  const KEY='saku_habits';
  function load(){try{return JSON.parse(localStorage.getItem(KEY)||'[]');}catch{return[];}}
  function save(h){localStorage.setItem(KEY,JSON.stringify(h));}
  function todayStr(){const n=getNow();return `${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}-${String(n.getDate()).padStart(2,'0')}`;}
  function getStreak(h){
    let streak=0,d=new Date(getNow());
    while(true){
      const key=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
      if(h.completedDays&&h.completedDays.includes(key)){streak++;d.setDate(d.getDate()-1);}
      else break;
    }
    return streak;
  }

  if(!$('page-habit')){
    const pg=document.createElement('div');
    pg.id='page-habit'; pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ HABIT TRACKER</div>
      <div style="display:flex;gap:6px;margin-bottom:8px;">
        <input id="habit-new" class="mus-url-input" placeholder="เพิ่ม habit ใหม่..." style="flex:1;"/>
        <button id="habit-add" class="sbtn" style="font-size:10px;padding:3px 10px;">ADD</button>
      </div>
      <div id="habit-list" style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:6px;"></div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  function renderHabits(){
    const list=document.getElementById('habit-list'); if(!list)return;
    const habits=load(); const today=todayStr();
    list.innerHTML='';
    if(!habits.length){list.innerHTML='<div style="font-size:11px;color:var(--gd);opacity:.4;letter-spacing:2px;">ADD YOUR FIRST HABIT</div>';return;}
    habits.forEach((h,i)=>{
      const done=h.completedDays&&h.completedDays.includes(today);
      const streak=getStreak(h);
      const d=document.createElement('div');
      d.style.cssText=`background:rgba(0,0,0,.25);border:1px solid ${done?'var(--g)':'var(--gd)'};border-radius:6px;padding:8px 10px;display:flex;align-items:center;gap:8px;transition:all .2s;`;
      d.innerHTML=`
        <div data-habit-check="${i}" style="width:22px;height:22px;border-radius:50%;border:1.5px solid ${done?'var(--g)':'var(--gd)'};
          display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;
          background:${done?'rgba(var(--gr),var(--gg),var(--gb),.2)':'transparent'};font-size:12px;">
          ${done?'✓':''}
        </div>
        <div style="flex:1;">
          <div style="font-size:12px;color:${done?'var(--g)':'rgba(255,255,255,.7)'};font-weight:bold;">${h.name}</div>
          <div style="font-size:9px;color:var(--gd);margin-top:2px;letter-spacing:1px;">
            ${streak>0?`🔥 ${streak} วันติดต่อกัน`:'ยังไม่ได้ทำวันนี้'}
          </div>
        </div>
        <span data-habit-del="${i}" style="font-size:10px;color:var(--gd);cursor:pointer;opacity:.4;padding:2px 6px;">✕</span>`;
      list.appendChild(d);
    });
  }

  document.addEventListener('click',e=>{
    if(e.target.closest('#habit-add')){
      e.stopPropagation();
      const inp=document.getElementById('habit-new');
      const name=(inp&&inp.value||'').trim(); if(!name)return;
      const habits=load(); habits.push({name,completedDays:[]});
      save(habits); inp.value=''; renderHabits();
    }
    const chk=e.target.closest('[data-habit-check]');
    if(chk){
      e.stopPropagation();
      const i=parseInt(chk.dataset.habitCheck);
      const habits=load(); const today=todayStr();
      if(!habits[i].completedDays)habits[i].completedDays=[];
      const idx=habits[i].completedDays.indexOf(today);
      if(idx>=0)habits[i].completedDays.splice(idx,1);
      else{habits[i].completedDays.push(today);beep(1);showToast(`✅ ${habits[i].name}`);}
      save(habits); renderHabits();
    }
    const del=e.target.closest('[data-habit-del]');
    if(del){
      e.stopPropagation();
      const habits=load(); habits.splice(parseInt(del.dataset.habitDel),1);
      save(habits); renderHabits();
    }
  });

  window._sakuPageInit['habit']=renderHabits;
  PAGE_LABELS['habit']='▌ HABIT TRACKER';
  COMMANDS['saku-habit']={desc:'Habit Tracker · streak counter'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-habit'){goTo('habit');setTimeout(renderHabits,200);return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// QUICK CURRENCY — saku-currency
// ═══════════════════════════════════════════════════════
(function(){
  if(!$('page-currency')){
    const pg=document.createElement('div');
    pg.id='page-currency'; pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ CURRENCY</div>
      <div style="display:flex;gap:6px;margin-bottom:8px;">
        <input id="curr-amount" class="mus-url-input" type="number" placeholder="จำนวน..." style="flex:1;"/>
        <select id="curr-from" style="background:rgba(0,0,0,.3);border:1px solid var(--gd);border-radius:4px;color:var(--g);font-family:var(--f2);font-size:12px;padding:4px 6px;outline:none;">
          <option>THB</option><option>USD</option><option>EUR</option><option>JPY</option><option>GBP</option><option>CNY</option><option>SGD</option><option>KRW</option>
        </select>
        <span style="color:var(--gd);align-self:center;">→</span>
        <select id="curr-to" style="background:rgba(0,0,0,.3);border:1px solid var(--gd);border-radius:4px;color:var(--g);font-family:var(--f2);font-size:12px;padding:4px 6px;outline:none;">
          <option>USD</option><option>THB</option><option>EUR</option><option>JPY</option><option>GBP</option><option>CNY</option><option>SGD</option><option>KRW</option>
        </select>
      </div>
      <button id="curr-convert" class="sbtn" style="width:100%;font-size:12px;margin-bottom:8px;">CONVERT</button>
      <div id="curr-result" style="text-align:center;font-size:2.4em;font-weight:bold;color:var(--g);text-shadow:0 0 14px var(--g);min-height:40px;letter-spacing:2px;"></div>
      <div id="curr-rate" style="text-align:center;font-size:10px;color:var(--gd);margin-top:4px;letter-spacing:1px;"></div>
      <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:5px;" id="curr-quick">
        ${[['100','USD','THB'],['1','USD','THB'],['1','EUR','THB'],['100','THB','JPY']].map(([a,f,t])=>`<span class="amb-btn" data-qa="${a}" data-qf="${f}" data-qt="${t}">${a} ${f}→${t}</span>`).join('')}
      </div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  async function doConvert(amount,from,to){
    const res=document.getElementById('curr-result');
    const rate=document.getElementById('curr-rate');
    if(res)res.textContent='...';
    try{
      const r=await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
      const d=await r.json();
      const rateVal=d.rates[to];
      const result=(parseFloat(amount)*rateVal).toLocaleString('en',{maximumFractionDigits:2});
      if(res)res.textContent=`${result} ${to}`;
      if(rate)rate.textContent=`1 ${from} = ${rateVal.toFixed(4)} ${to}`;
    }catch{
      if(res)res.textContent='ERR';
      if(rate)rate.textContent='ไม่สามารถดึงข้อมูลได้ ลองใหม่';
    }
  }

  document.addEventListener('click',e=>{
    if(e.target.closest('#curr-convert')){
      e.stopPropagation();
      const amt=(document.getElementById('curr-amount')||{}).value||'1';
      const from=(document.getElementById('curr-from')||{}).value||'USD';
      const to=(document.getElementById('curr-to')||{}).value||'THB';
      doConvert(amt,from,to);
    }
    const qb=e.target.closest('[data-qa]');
    if(qb){
      e.stopPropagation();
      doConvert(qb.dataset.qa,qb.dataset.qf,qb.dataset.qt);
    }
  });

  PAGE_LABELS['currency']='▌ CURRENCY';
  COMMANDS['saku-currency']={desc:'แปลงเงินด่วน · Quick Currency'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-currency'){goTo('currency');return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// BATTERY MONITOR — saku-battery
// ═══════════════════════════════════════════════════════
(function(){
  if(!$('page-battery')){
    const pg=document.createElement('div');
    pg.id='page-battery'; pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ SYSTEM MONITOR</div>
      <div style="display:flex;flex-direction:column;gap:10px;margin:6px 0;">
        <div>
          <div style="display:flex;justify-content:space-between;font-size:10px;color:var(--gd);margin-bottom:4px;letter-spacing:2px;">
            <span>
              <svg viewBox="0 0 16 16" width="10" height="10" style="vertical-align:middle;margin-right:3px;"><rect x="1" y="4" width="12" height="8" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="13" y="6" width="2" height="4" rx="1" fill="currentColor"/><rect id="bat-fill-inner" x="2.5" y="5.5" width="7" height="5" rx="1" fill="currentColor"/></svg>
              BATTERY
            </span>
            <span id="bat-pct" style="color:var(--g);">--%</span>
          </div>
          <div style="height:8px;background:rgba(0,0,0,.3);border-radius:4px;border:1px solid var(--gd);overflow:hidden;">
            <div id="bat-bar" style="height:100%;width:0%;background:var(--g);border-radius:4px;box-shadow:0 0 6px var(--g);transition:width .6s ease;"></div>
          </div>
          <div id="bat-status" style="font-size:9px;color:var(--gd);margin-top:3px;letter-spacing:1px;"></div>
        </div>
        <div style="border-top:1px solid var(--gd);padding-top:8px;">
          <div style="font-size:10px;color:var(--gd);letter-spacing:2px;margin-bottom:6px;">
            <svg viewBox="0 0 16 16" width="10" height="10" style="vertical-align:middle;margin-right:3px;"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M8 4v4l3 2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" fill="none"/></svg>
            NETWORK
          </div>
          <div id="net-status" style="font-size:11px;color:var(--g);">กำลังตรวจสอบ...</div>
          <div id="net-type" style="font-size:9px;color:var(--gd);margin-top:2px;"></div>
        </div>
        <div style="border-top:1px solid var(--gd);padding-top:8px;">
          <div style="font-size:10px;color:var(--gd);letter-spacing:2px;margin-bottom:6px;">
            <svg viewBox="0 0 16 16" width="10" height="10" style="vertical-align:middle;margin-right:3px;"><rect x="2" y="2" width="12" height="10" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.2"/><line x1="5" y1="15" x2="11" y2="15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><line x1="8" y1="12" x2="8" y2="15" stroke="currentColor" stroke-width="1.2"/></svg>
            DISPLAY
          </div>
          <div id="sys-display" style="font-size:11px;color:var(--g);"></div>
        </div>
      </div>
      <button id="bat-refresh" class="sbtn" style="width:100%;font-size:11px;letter-spacing:3px;">↻ REFRESH</button>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  async function refreshBattery(){
    // Battery
    if(navigator.getBattery){
      try{
        const b=await navigator.getBattery();
        const pct=Math.round(b.level*100);
        const bar=document.getElementById('bat-bar');
        const pctEl=document.getElementById('bat-pct');
        const status=document.getElementById('bat-status');
        if(bar)bar.style.width=pct+'%';
        if(bar)bar.style.background=pct<20?'#ff4400':pct<50?'#ffaa00':'var(--g)';
        if(pctEl)pctEl.textContent=pct+'%';
        if(status)status.textContent=b.charging?'⚡ กำลังชาร์จ':'🔋 ใช้แบต'+(b.dischargingTime<Infinity?` · เหลือ ~${Math.floor(b.dischargingTime/3600)} ชม.`:'');
      }catch{}
    } else {
      const p=document.getElementById('bat-pct');
      if(p)p.textContent='ไม่รองรับ';
    }
    // Network
    const conn=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
    const ns=document.getElementById('net-status');
    const nt=document.getElementById('net-type');
    if(ns)ns.textContent=navigator.onLine?'✅ ออนไลน์':'❌ ออฟไลน์';
    if(conn&&nt)nt.textContent=`${conn.effectiveType||''} · ดาวน์: ${conn.downlink||'?'} Mbps`;
    // Display
    const sd=document.getElementById('sys-display');
    if(sd)sd.textContent=`${window.screen.width}×${window.screen.height} · DPR ${window.devicePixelRatio||1}x · ${window.screen.colorDepth}bit`;
  }

  document.addEventListener('click',e=>{
    if(e.target.closest('#bat-refresh')){e.stopPropagation();refreshBattery();}
  });

  window._sakuPageInit['battery']=refreshBattery;
  PAGE_LABELS['battery']='▌ SYSTEM MONITOR';
  COMMANDS['saku-battery']={desc:'Battery & System Monitor'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-battery'){goTo('battery');setTimeout(refreshBattery,200);return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// EXPENSE TRACKER — saku-expense
// ═══════════════════════════════════════════════════════
(function(){
  const KEY='saku_expense';
  function load(){try{return JSON.parse(localStorage.getItem(KEY)||'[]');}catch{return[];}}
  function save(d){localStorage.setItem(KEY,JSON.stringify(d));}
  function todayKey(){const n=getNow();return `${n.getFullYear()}-${n.getMonth()+1}-${n.getDate()}`;}

  if(!$('page-expense')){
    const pg=document.createElement('div');
    pg.id='page-expense'; pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ EXPENSE</div>
      <div style="display:flex;gap:6px;margin-bottom:4px;">
        <input id="exp-amount" class="mus-url-input" type="number" placeholder="จำนวนเงิน (฿)..." style="flex:1;"/>
        <input id="exp-note" class="mus-url-input" placeholder="หมวด/โน้ต" style="flex:1;"/>
        <button id="exp-add" class="sbtn" style="font-size:10px;padding:3px 8px;">+</button>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;">
        ${['🍜 อาหาร','🚗 เดินทาง','🛒 ช้อปปิ้ง','☕ กาแฟ','💊 ยา','🎮 บันเทิง'].map(c=>`<span class="amb-btn" data-cat="${c}" style="font-size:9px;">${c}</span>`).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;margin-bottom:6px;padding:6px 8px;background:rgba(0,0,0,.2);border-radius:4px;">
        <span style="font-size:10px;color:var(--gd);">วันนี้</span>
        <span id="exp-today-total" style="font-size:13px;color:var(--g);font-weight:bold;">฿0</span>
      </div>
      <div id="exp-list" style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:4px;"></div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  function renderExpenses(){
    const list=document.getElementById('exp-list'); if(!list)return;
    const items=load(); const today=todayKey();
    const todayItems=items.filter(i=>i.date===today);
    const total=todayItems.reduce((s,i)=>s+i.amount,0);
    const el=document.getElementById('exp-today-total');
    if(el)el.textContent=`฿${total.toLocaleString()}`;
    list.innerHTML='';
    items.slice().reverse().slice(0,20).forEach((item,idx)=>{
      const d=document.createElement('div');
      const isToday=item.date===today;
      d.style.cssText='display:flex;justify-content:space-between;align-items:center;padding:5px 8px;background:rgba(0,0,0,.2);border-radius:4px;border-left:2px solid var(--gd);';
      d.innerHTML=`<div style="flex:1;"><div style="font-size:11px;color:${isToday?'var(--g)':'rgba(255,255,255,.5)'};">${item.note||'—'}</div><div style="font-size:9px;color:var(--gd);opacity:.6;">${item.time}</div></div>
        <div style="font-weight:bold;color:${isToday?'var(--g)':'rgba(255,255,255,.4)'};font-size:12px;">฿${item.amount.toLocaleString()}</div>
        <span data-exp-del="${items.length-1-idx}" style="cursor:pointer;font-size:10px;color:var(--gd);padding:2px 6px;opacity:.4;margin-left:4px;">✕</span>`;
      list.appendChild(d);
    });
    list.querySelectorAll('[data-exp-del]').forEach(btn=>{
      btn.onclick=e=>{e.stopPropagation();const items2=load();items2.splice(parseInt(btn.dataset.expDel),1);save(items2);renderExpenses();};
    });
  }

  document.addEventListener('click',e=>{
    const cat=e.target.closest('[data-cat]');
    if(cat){e.stopPropagation();const inp=document.getElementById('exp-note');if(inp)inp.value=cat.dataset.cat;}
    if(e.target.closest('#exp-add')){
      e.stopPropagation();
      const amt=parseFloat((document.getElementById('exp-amount')||{}).value||0);
      const note=(document.getElementById('exp-note')||{}).value||'';
      if(!amt||amt<=0)return;
      const items=load(); const now=getNow();
      items.push({amount:amt,note,date:todayKey(),time:pad(now.getHours())+':'+pad(now.getMinutes())});
      save(items);
      document.getElementById('exp-amount').value='';
      renderExpenses(); showToast(`฿${amt.toLocaleString()} บันทึกแล้ว`);
    }
  });

  window._sakuPageInit['expense']=renderExpenses;
  PAGE_LABELS['expense']='▌ EXPENSE';
  COMMANDS['saku-expense']={desc:'บันทึกค่าใช้จ่าย · Expense Tracker'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-expense'){goTo('expense');setTimeout(renderExpenses,200);return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// SUNRISE / SUNSET — saku-sun
// ═══════════════════════════════════════════════════════
(function(){
  if(!$('page-sun')){
    const pg=document.createElement('div');
    pg.id='page-sun'; pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ SUNRISE / SUNSET</div>
      <div id="sun-loading" style="text-align:center;color:var(--gd);font-size:11px;letter-spacing:2px;margin:12px 0;">กำลังรับ GPS...</div>
      <div id="sun-data" style="display:none;">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:8px 0;">
          <div style="text-align:center;padding:10px;background:rgba(0,0,0,.2);border:1px solid var(--gd);border-radius:6px;">
            <div style="margin-bottom:4px;">
              <svg viewBox="0 0 20 20" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round">
                <circle cx="10" cy="10" r="4"/><line x1="10" y1="1" x2="10" y2="3"/><line x1="10" y1="17" x2="10" y2="19"/>
                <line x1="1" y1="10" x2="3" y2="10"/><line x1="17" y1="10" x2="19" y2="10"/>
                <line x1="3.5" y1="3.5" x2="5" y2="5"/><line x1="15" y1="15" x2="16.5" y2="16.5"/>
                <line x1="3.5" y1="16.5" x2="5" y2="15"/><line x1="15" y1="5" x2="16.5" y2="3.5"/>
                <path d="M2 14 Q10 8 18 14" fill="none"/>
              </svg>
            </div>
            <div style="font-size:9px;color:var(--gd);letter-spacing:3px;">SUNRISE</div>
            <div id="sun-rise" style="font-size:1.8em;font-weight:bold;color:var(--g);text-shadow:0 0 12px var(--g);letter-spacing:3px;">--:--</div>
          </div>
          <div style="text-align:center;padding:10px;background:rgba(0,0,0,.2);border:1px solid var(--gd);border-radius:6px;">
            <div style="margin-bottom:4px;">
              <svg viewBox="0 0 20 20" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round">
                <circle cx="10" cy="10" r="4"/><path d="M2 14 Q10 8 18 14"/>
                <line x1="2" y1="16" x2="18" y2="16"/>
              </svg>
            </div>
            <div style="font-size:9px;color:var(--gd);letter-spacing:3px;">SUNSET</div>
            <div id="sun-set" style="font-size:1.8em;font-weight:bold;color:var(--g);text-shadow:0 0 12px var(--g);letter-spacing:3px;">--:--</div>
          </div>
        </div>
        <div style="background:rgba(0,0,0,.2);border:1px solid var(--gd);border-radius:6px;padding:10px;margin-bottom:8px;">
          <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
            <span style="font-size:9px;color:var(--gd);letter-spacing:2px;">DAYLIGHT</span>
            <span id="sun-daylight" style="font-size:11px;color:var(--g);">-- ชั่วโมง</span>
          </div>
          <div style="height:6px;background:rgba(0,0,0,.3);border-radius:3px;border:1px solid var(--gd);overflow:hidden;">
            <div id="sun-prog" style="height:100%;width:0%;background:var(--g);border-radius:3px;box-shadow:0 0 6px var(--g);transition:width .6s ease;"></div>
          </div>
          <div id="sun-now-label" style="font-size:9px;color:var(--gd);margin-top:4px;text-align:center;letter-spacing:1px;"></div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:9px;color:var(--gd);">
          <div style="text-align:center;"><div>DAWN</div><div id="sun-dawn" style="color:var(--g);">--:--</div></div>
          <div style="text-align:center;"><div>SOLAR NOON</div><div id="sun-noon" style="color:var(--g);">--:--</div></div>
          <div style="text-align:center;"><div>DUSK</div><div id="sun-dusk" style="color:var(--g);">--:--</div></div>
        </div>
      </div>
      <div id="sun-location" style="font-size:9px;color:var(--gd);text-align:center;margin-top:6px;opacity:.5;"></div>
      <button id="sun-refresh" class="sbtn" style="width:100%;font-size:11px;margin-top:8px;letter-spacing:3px;">↻ REFRESH</button>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  function calcSun(lat,lng,date){
    // Solar calculation (Spencer/Equation of Time)
    const d=new Date(date); d.setHours(12,0,0,0);
    const JD=(d/86400000)+2440587.5;
    const n=JD-2451545.0;
    const L=(280.46+0.9856474*n)%360;
    const g=(357.528+0.9856003*n)*Math.PI/180;
    const lambda=(L+1.915*Math.sin(g)+0.020*Math.sin(2*g))*Math.PI/180;
    const eps=23.439*Math.PI/180;
    const sinDec=Math.sin(eps)*Math.sin(lambda);
    const dec=Math.asin(sinDec);
    const latR=lat*Math.PI/180;
    const cosH=( -0.0145-Math.sin(latR)*Math.sin(dec) )/(Math.cos(latR)*Math.cos(dec));
    if(cosH<-1||cosH>1)return null;
    const H=Math.acos(cosH)*180/Math.PI;
    const eot=(L-(-1.915*Math.sin(g)-0.020*Math.sin(2*g)+2.466*Math.sin(2*lambda)-0.053*Math.sin(4*lambda)))*4;
    const tz=-(date.getTimezoneOffset()/60);
    const noon=12-lng/15-eot/60+tz;
    return {
      rise:noon-H/15, set:noon+H/15, noon,
      dawn:noon-( Math.acos((-0.1045-Math.sin(latR)*Math.sin(dec))/(Math.cos(latR)*Math.cos(dec)))*180/Math.PI )/15,
      dusk:noon+( Math.acos((-0.1045-Math.sin(latR)*Math.sin(dec))/(Math.cos(latR)*Math.cos(dec)))*180/Math.PI )/15,
    };
  }
  function hToTime(h){
    const total=((h%24)+24)%24;
    return pad(Math.floor(total))+':'+pad(Math.round((total%1)*60));
  }

  function loadSun(){
    const loading=document.getElementById('sun-loading');
    const data=document.getElementById('sun-data');
    if(loading)loading.style.display='';
    if(data)data.style.display='none';
    navigator.geolocation.getCurrentPosition(pos=>{
      const {latitude:lat,longitude:lng}=pos.coords;
      const sun=calcSun(lat,lng,getNow());
      if(!sun){if(loading)loading.textContent='ไม่มีดวงอาทิตย์วันนี้';return;}
      if(loading)loading.style.display='none';
      if(data)data.style.display='';
      document.getElementById('sun-rise').textContent=hToTime(sun.rise);
      document.getElementById('sun-set').textContent=hToTime(sun.set);
      document.getElementById('sun-noon').textContent=hToTime(sun.noon);
      document.getElementById('sun-dawn').textContent=hToTime(sun.dawn);
      document.getElementById('sun-dusk').textContent=hToTime(sun.dusk);
      const daylight=sun.set-sun.rise;
      document.getElementById('sun-daylight').textContent=`${Math.floor(daylight)} ชม. ${Math.round((daylight%1)*60)} นาที`;
      const now=getNow(); const nowH=now.getHours()+now.getMinutes()/60;
      const prog=Math.max(0,Math.min(100,(nowH-sun.rise)/(sun.set-sun.rise)*100));
      document.getElementById('sun-prog').style.width=prog+'%';
      const isDay=nowH>=sun.rise&&nowH<=sun.set;
      const label=isDay?`เหลืออีก ${hToTime(sun.set-nowH)} จะตกดิน`:nowH<sun.rise?`อีก ${hToTime(sun.rise-nowH)} พระอาทิตย์ขึ้น`:'พระอาทิตย์ตกแล้ว';
      document.getElementById('sun-now-label').textContent=label;
      document.getElementById('sun-location').textContent=`${lat.toFixed(3)}°N, ${lng.toFixed(3)}°E`;
    },()=>{if(loading)loading.textContent='ERR: ไม่สามารถรับ GPS ได้';});
  }

  document.addEventListener('click',e=>{if(e.target.closest('#sun-refresh')){e.stopPropagation();loadSun();}});
  window._sakuPageInit['sun']=loadSun;
  PAGE_LABELS['sun']='▌ SUNRISE/SUNSET';
  COMMANDS['saku-sun']={desc:'เวลาพระอาทิตย์ขึ้น/ตก · Sunrise Sunset'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-sun'){goTo('sun');setTimeout(loadSun,200);return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// HEART RATE ZONE — saku-hr
// ═══════════════════════════════════════════════════════
(function(){
  if(!$('page-hr')){
    const pg=document.createElement('div');
    pg.id='page-hr'; pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ HEART RATE ZONE</div>
      <div style="display:flex;gap:8px;align-items:center;margin-bottom:10px;">
        <div style="flex:1;">
          <div style="font-size:9px;color:var(--gd);letter-spacing:2px;margin-bottom:4px;">อายุ (ปี)</div>
          <input id="hr-age" class="mus-url-input" type="number" value="25" min="10" max="100" style="width:100%;box-sizing:border-box;font-size:1.4em;text-align:center;"/>
        </div>
        <div style="flex:1;">
          <div style="font-size:9px;color:var(--gd);letter-spacing:2px;margin-bottom:4px;">HR ปัจจุบัน (bpm)</div>
          <input id="hr-current" class="mus-url-input" type="number" placeholder="เช่น 140" style="width:100%;box-sizing:border-box;font-size:1.4em;text-align:center;"/>
        </div>
      </div>
      <div id="hr-zones" style="display:flex;flex-direction:column;gap:5px;margin-bottom:8px;"></div>
      <div id="hr-zone-result" style="text-align:center;font-size:1.1em;font-weight:bold;color:var(--g);text-shadow:0 0 10px var(--g);min-height:20px;"></div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  const ZONES=[
    {name:'Zone 1 · Recovery',   pct:[50,60], color:'#44aaff', desc:'ฟื้นตัว · เดิน'},
    {name:'Zone 2 · Aerobic',    pct:[60,70], color:'#44dd88', desc:'เผาไขมัน · จ็อกเบาๆ'},
    {name:'Zone 3 · Tempo',      pct:[70,80], color:'#ffdd44', desc:'ความทนทาน'},
    {name:'Zone 4 · Threshold',  pct:[80,90], color:'#ff8844', desc:'เพิ่ม VO2max'},
    {name:'Zone 5 · Anaerobic',  pct:[90,100],color:'#ff4444', desc:'Maximum effort'},
  ];

  function renderHRZones(){
    const age=parseInt((document.getElementById('hr-age')||{}).value||25);
    const hrCurrent=parseInt((document.getElementById('hr-current')||{}).value||0);
    const maxHR=220-age;
    const zonesEl=document.getElementById('hr-zones'); if(!zonesEl)return;
    zonesEl.innerHTML='';
    let currentZone=null;
    ZONES.forEach((z,i)=>{
      const low=Math.round(maxHR*z.pct[0]/100);
      const high=Math.round(maxHR*z.pct[1]/100);
      const inZone=hrCurrent>=low&&hrCurrent<high;
      if(inZone)currentZone=z;
      const d=document.createElement('div');
      d.style.cssText=`display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:5px;
        border:1px solid ${inZone?z.color:'rgba(255,255,255,.1)'};
        background:${inZone?z.color+'22':'rgba(0,0,0,.2)'};transition:all .2s;`;
      d.innerHTML=`<div style="width:8px;height:8px;border-radius:50%;background:${z.color};box-shadow:0 0 6px ${z.color};flex-shrink:0;"></div>
        <div style="flex:1;">
          <div style="font-size:10px;color:${inZone?'#fff':'rgba(255,255,255,.6)'};font-weight:${inZone?'bold':'normal'};">${z.name}</div>
          <div style="font-size:9px;color:rgba(255,255,255,.35);">${z.desc}</div>
        </div>
        <div style="font-size:10px;color:${inZone?z.color:'var(--gd)'};text-align:right;font-weight:bold;">${low}–${high}</div>`;
      zonesEl.appendChild(d);
    });
    const res=document.getElementById('hr-zone-result');
    if(res){
      if(currentZone&&hrCurrent>0){res.textContent=`HR ${hrCurrent} bpm → ${currentZone.name}`;res.style.color=currentZone.color;res.style.textShadow=`0 0 10px ${currentZone.color}`;}
      else if(hrCurrent>0){res.textContent=`HR ${hrCurrent} bpm · ตรวจสอบค่า`;res.style.color='var(--g)';}
      else{res.textContent=`Max HR: ${maxHR} bpm`;res.style.color='var(--gd)';}
    }
  }

  document.addEventListener('input',e=>{
    if(e.target.closest('#hr-age')||e.target.closest('#hr-current'))renderHRZones();
  });
  window._sakuPageInit['hr']=renderHRZones;
  PAGE_LABELS['hr']='▌ HEART RATE ZONE';
  COMMANDS['saku-hr']={desc:'Heart Rate Zone · คำนวณ zone 1-5'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-hr'){goTo('hr');setTimeout(renderHRZones,200);return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// QR CODE GENERATOR — saku-qr
// ═══════════════════════════════════════════════════════
(function(){
  if(!$('page-qr')){
    const pg=document.createElement('div');
    pg.id='page-qr'; pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ QR CODE</div>
      <textarea id="qr-input" rows="3"
        style="width:100%;box-sizing:border-box;background:rgba(0,0,0,.3);border:1px solid var(--gd);
        border-radius:4px;color:var(--g);font-family:var(--f2);font-size:12px;padding:6px 8px;
        resize:none;outline:none;margin-bottom:6px;"
        placeholder="พิม text หรือ URL..."></textarea>
      <button id="qr-gen" class="sbtn" style="width:100%;font-size:12px;margin-bottom:8px;letter-spacing:3px;">GENERATE QR</button>
      <div id="qr-out" style="display:flex;justify-content:center;align-items:center;min-height:80px;"></div>
      <div id="qr-note" style="font-size:9px;color:var(--gd);text-align:center;margin-top:4px;opacity:.5;"></div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  function genQR(text){
    const out=document.getElementById('qr-out');
    const note=document.getElementById('qr-note');
    if(!out)return;
    if(!text){out.innerHTML='<div style="font-size:11px;color:var(--gd);opacity:.4;">พิมข้อความก่อน</div>';return;}
    const enc=encodeURIComponent(text);
    const color=getComputedStyle(document.documentElement).getPropertyValue('--g').trim().replace('#','');
    const url=`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${enc}&color=${color}&bgcolor=000000`;
    out.innerHTML=`<img src="${url}" style="border-radius:6px;border:1px solid var(--gd);image-rendering:pixelated;" width="160" height="160" alt="QR"/>`;
    if(note)note.textContent=`${text.length} ตัวอักษร`;
  }

  document.addEventListener('click',e=>{
    if(e.target.closest('#qr-gen')){
      e.stopPropagation();
      const text=(document.getElementById('qr-input')||{}).value||'';
      genQR(text);
    }
  });
  window._sakuPageInit['qr']=genQR;
  PAGE_LABELS['qr']='▌ QR CODE';
  COMMANDS['saku-qr']={desc:'สร้าง QR Code · QR Generator'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-qr'){goTo('qr');return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// BIRTHDAY REMINDER — saku-birthday
// ═══════════════════════════════════════════════════════
(function(){
  const KEY='saku_birthdays';
  function load(){try{return JSON.parse(localStorage.getItem(KEY)||'[]');}catch{return[];}}
  function save(d){localStorage.setItem(KEY,JSON.stringify(d));}
  function daysUntil(month,day){
    const now=getNow();
    const next=new Date(now.getFullYear(),month-1,day);
    if(next<now)next.setFullYear(now.getFullYear()+1);
    return Math.ceil((next-now)/86400000);
  }

  if(!$('page-birthday')){
    const pg=document.createElement('div');
    pg.id='page-birthday'; pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ BIRTHDAY</div>
      <div style="display:flex;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
        <input id="bd-name" class="mus-url-input" placeholder="ชื่อ..." style="flex:2;min-width:80px;"/>
        <input id="bd-date" type="date" style="flex:2;min-width:100px;background:rgba(0,0,0,.3);border:1px solid var(--gd);border-radius:4px;color:var(--g);font-family:var(--f2);font-size:11px;padding:4px 6px;outline:none;"/>
        <button id="bd-add" class="sbtn" style="font-size:10px;padding:3px 8px;">ADD</button>
      </div>
      <div id="bd-list" style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:5px;"></div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  function renderBirthdays(){
    const list=document.getElementById('bd-list'); if(!list)return;
    const items=load().map(b=>({...b,days:daysUntil(b.month,b.day)}))
      .sort((a,b2)=>a.days-b2.days);
    list.innerHTML='';
    if(!items.length){list.innerHTML='<div style="font-size:11px;color:var(--gd);opacity:.4;letter-spacing:2px;">NO BIRTHDAYS YET</div>';return;}
    items.forEach((b,i)=>{
      const isToday=b.days===0||b.days===365;
      const soon=b.days<=7&&b.days>0;
      const d=document.createElement('div');
      d.style.cssText=`display:flex;align-items:center;gap:8px;padding:7px 10px;
        background:${isToday?'rgba(var(--gr),var(--gg),var(--gb),.1)':'rgba(0,0,0,.2)'};
        border:1px solid ${isToday?'var(--g)':soon?'var(--gm)':'var(--gd)'};border-radius:6px;`;
      d.innerHTML=`
        <div style="flex:1;">
          <div style="font-size:12px;color:${isToday?'var(--g)':'rgba(255,255,255,.8)'};font-weight:${isToday?'bold':'normal'};">
            ${isToday?'🎂 ':''} ${b.name}
          </div>
          <div style="font-size:9px;color:var(--gd);margin-top:2px;">${b.day}/${b.month}${b.year?' ('+b.year+')':''}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:${isToday?'1.2':'1'}em;font-weight:bold;color:${isToday?'var(--g)':soon?'var(--gm)':'var(--gd)'};">
            ${isToday?'วันนี้!':b.days+'d'}
          </div>
        </div>
        <span data-bd-del="${items.length-1-i}" style="cursor:pointer;font-size:10px;color:var(--gd);padding:2px 4px;opacity:.4;">✕</span>`;
      list.appendChild(d);
    });
    list.querySelectorAll('[data-bd-del]').forEach(btn=>{
      btn.onclick=e=>{e.stopPropagation();const l=load();l.splice(parseInt(btn.dataset.bdDel),1);save(l);renderBirthdays();};
    });
  }

  document.addEventListener('click',e=>{
    if(e.target.closest('#bd-add')){
      e.stopPropagation();
      const name=(document.getElementById('bd-name')||{}).value||'';
      const date=(document.getElementById('bd-date')||{}).value||'';
      if(!name||!date)return;
      const [year,month,day]=date.split('-').map(Number);
      const items=load(); items.push({name,month,day,year});
      save(items); document.getElementById('bd-name').value='';
      renderBirthdays(); showToast(`🎂 ${name} added`);
    }
  });
  window._sakuPageInit['birthday']=renderBirthdays;
  PAGE_LABELS['birthday']='▌ BIRTHDAY';
  COMMANDS['saku-birthday']={desc:'Birthday Reminder · วันเกิด'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-birthday'){goTo('birthday');setTimeout(renderBirthdays,200);return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };

  // check birthdays on load
  setTimeout(()=>{
    const items=load();
    items.forEach(b=>{if(daysUntil(b.month,b.day)===0)showToast(`🎂 วันเกิด ${b.name} วันนี้!`);});
  },2000);
})();

// ═══════════════════════════════════════════════════════
// UNIT CONVERTER — saku-convert
// ═══════════════════════════════════════════════════════
(function(){
  if(!$('page-convert')){
    const pg=document.createElement('div');
    pg.id='page-convert'; pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ UNIT CONVERTER</div>
      <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;" id="conv-cats">
        ${['LENGTH','WEIGHT','TEMP','AREA','SPEED'].map((c,i)=>`<span class="amb-btn${i===0?' active':''}" data-conv-cat="${c}">${c}</span>`).join('')}
      </div>
      <div style="display:flex;gap:8px;align-items:flex-end;margin-bottom:8px;">
        <div style="flex:1;">
          <div id="conv-from-label" style="font-size:9px;color:var(--gd);letter-spacing:2px;margin-bottom:4px;">cm</div>
          <input id="conv-from-val" class="mus-url-input" type="number" placeholder="0" style="width:100%;box-sizing:border-box;font-size:1.4em;text-align:center;"/>
        </div>
        <div style="color:var(--gd);font-size:1.2em;padding-bottom:8px;">→</div>
        <div style="flex:1;">
          <div id="conv-to-label" style="font-size:9px;color:var(--gd);letter-spacing:2px;margin-bottom:4px;">inch</div>
          <div id="conv-to-val" style="background:rgba(0,0,0,.2);border:1px solid var(--gd);border-radius:4px;padding:8px;font-size:1.4em;text-align:center;color:var(--g);text-shadow:0 0 10px var(--g);font-family:var(--f2);">0</div>
        </div>
      </div>
      <div id="conv-units" style="display:flex;flex-wrap:wrap;gap:5px;"></div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  const CONVERSIONS={
    LENGTH:[['cm','inch',0.393701],['m','ft',3.28084],['km','mile',0.621371],['km','นาทีทะเล',0.539957]],
    WEIGHT:[['kg','lb',2.20462],['kg','oz',35.274],['g','oz',0.035274],['ton','kg',1000]],
    TEMP:[['°C','°F',v=>v*9/5+32],['°F','°C',v=>(v-32)*5/9],['°C','K',v=>v+273.15]],
    AREA:[['m²','ft²',10.7639],['rai','m²',1600],['rai','acre',0.3954],['km²','rai',625]],
    SPEED:[['km/h','mph',0.621371],['m/s','km/h',3.6],['knot','km/h',1.852]],
  };
  let currentCat='LENGTH', currentConv=0;

  function renderConvUnits(){
    const units=document.getElementById('conv-units'); if(!units)return;
    const convs=CONVERSIONS[currentCat];
    units.innerHTML='';
    convs.forEach((c,i)=>{
      const el=document.createElement('span');
      el.className='amb-btn'+(i===currentConv?' active':'');
      el.dataset.convIdx=i;
      el.textContent=`${c[0]}→${c[1]}`;
      units.appendChild(el);
    });
    updateConv();
  }

  function updateConv(){
    const convs=CONVERSIONS[currentCat];
    const c=convs[currentConv];
    const fl=document.getElementById('conv-from-label');
    const tl=document.getElementById('conv-to-label');
    if(fl)fl.textContent=c[0]; if(tl)tl.textContent=c[1];
    const val=parseFloat((document.getElementById('conv-from-val')||{}).value||0);
    const result=typeof c[2]==='function'?c[2](val):val*c[2];
    const toEl=document.getElementById('conv-to-val');
    if(toEl)toEl.textContent=isNaN(result)?'—':result.toFixed(4).replace(/\.?0+$/,'');
  }

  document.addEventListener('click',e=>{
    const cat=e.target.closest('[data-conv-cat]');
    if(cat){e.stopPropagation();currentCat=cat.dataset.convCat;currentConv=0;
      document.querySelectorAll('[data-conv-cat]').forEach(b=>b.classList.remove('active'));
      cat.classList.add('active'); renderConvUnits();}
    const idx=e.target.closest('[data-conv-idx]');
    if(idx){e.stopPropagation();currentConv=parseInt(idx.dataset.convIdx);
      document.querySelectorAll('[data-conv-idx]').forEach(b=>b.classList.remove('active'));
      idx.classList.add('active'); updateConv();}
  });
  document.addEventListener('input',e=>{if(e.target.closest('#conv-from-val'))updateConv();});

  window._sakuPageInit['convert']=renderConvUnits;
  PAGE_LABELS['convert']='▌ UNIT CONVERTER';
  COMMANDS['saku-convert']={desc:'แปลงหน่วย · Unit Converter'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-convert'){goTo('convert');setTimeout(renderConvUnits,200);return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// BAROMETER / ALTITUDE — saku-baro
// ═══════════════════════════════════════════════════════
(function(){
  if(!$('page-baro')){
    const pg=document.createElement('div');
    pg.id='page-baro'; pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ BAROMETER</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0;">
        <div style="text-align:center;padding:10px;background:rgba(0,0,0,.2);border:1px solid var(--gd);border-radius:6px;">
          <div style="font-size:9px;color:var(--gd);letter-spacing:3px;margin-bottom:4px;">PRESSURE</div>
          <div id="baro-pressure" style="font-size:1.6em;font-weight:bold;color:var(--g);text-shadow:0 0 12px var(--g);">--</div>
          <div style="font-size:9px;color:var(--gd);">hPa</div>
        </div>
        <div style="text-align:center;padding:10px;background:rgba(0,0,0,.2);border:1px solid var(--gd);border-radius:6px;">
          <div style="font-size:9px;color:var(--gd);letter-spacing:3px;margin-bottom:4px;">ALTITUDE</div>
          <div id="baro-altitude" style="font-size:1.6em;font-weight:bold;color:var(--g);text-shadow:0 0 12px var(--g);">--</div>
          <div style="font-size:9px;color:var(--gd);">เมตร</div>
        </div>
      </div>
      <div style="padding:8px;background:rgba(0,0,0,.2);border:1px solid var(--gd);border-radius:6px;margin-bottom:8px;">
        <div style="font-size:9px;color:var(--gd);letter-spacing:2px;margin-bottom:5px;">สภาพอากาศ</div>
        <div id="baro-condition" style="font-size:12px;color:var(--g);"></div>
        <div id="baro-trend" style="font-size:10px;color:var(--gd);margin-top:3px;opacity:.7;"></div>
      </div>
      <div style="padding:8px;background:rgba(0,0,0,.2);border:1px solid var(--gd);border-radius:6px;margin-bottom:8px;">
        <div style="font-size:9px;color:var(--gd);letter-spacing:2px;margin-bottom:5px;">GPS ALTITUDE</div>
        <div id="baro-gps-alt" style="font-size:12px;color:var(--g);">กำลังรับสัญญาณ...</div>
        <div id="baro-accuracy" style="font-size:9px;color:var(--gd);margin-top:2px;opacity:.6;"></div>
      </div>
      <div id="baro-sensor-note" style="font-size:9px;color:var(--gd);opacity:.5;text-align:center;margin-bottom:6px;"></div>
      <button id="baro-refresh" class="sbtn" style="width:100%;font-size:11px;letter-spacing:3px;">↻ REFRESH</button>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  function hpaToAltitude(hpa){
    // International Barometric Formula
    return Math.round(44330*(1-Math.pow(hpa/1013.25,1/5.255)));
  }

  function getCondition(hpa){
    if(hpa>1022)return{text:'☀️ อากาศดี แจ่มใส',trend:'ความกดสูง — แห้ง ไม่มีฝน'};
    if(hpa>1013)return{text:'⛅ อากาศดี มีเมฆบ้าง',trend:'ความกดปกติ'};
    if(hpa>1000)return{text:'🌤 อาจมีเมฆมาก',trend:'ความกดต่ำกว่าปกติเล็กน้อย'};
    if(hpa>990) return{text:'🌧 มีโอกาสฝนตก',trend:'ความกดต่ำ — ระวังฝน'};
    return{text:'⛈ พายุ/ฝนหนัก',trend:'ความกดต่ำมาก — ระวังพายุ'};
  }

  async function loadBaro(){
    const note=document.getElementById('baro-sensor-note');

    // Try DeviceMotionEvent / pressure sensor (limited browser support)
    if(window.DeviceMotionEvent&&typeof DeviceMotionEvent.requestPermission==='function'){
      try{ await DeviceMotionEvent.requestPermission(); }catch(e){}
    }

    // Try Sensor API (Chrome Android)
    if('AbsolutePressureSensor' in window||'PressureSensor' in window){
      try{
        const Sensor=window.AbsolutePressureSensor||window.PressureSensor;
        const sensor=new Sensor({frequency:1});
        sensor.addEventListener('reading',()=>{
          const hpa=sensor.pressure/100;
          const cond=getCondition(hpa);
          const p=document.getElementById('baro-pressure');
          const a=document.getElementById('baro-altitude');
          if(p)p.textContent=hpa.toFixed(1);
          if(a)a.textContent=hpaToAltitude(hpa);
          const c=document.getElementById('baro-condition');
          const t=document.getElementById('baro-trend');
          if(c)c.textContent=cond.text;
          if(t)t.textContent=cond.trend;
          if(note)note.textContent='Pressure sensor จริง';
        });
        sensor.start();
        return;
      }catch(e){}
    }

    // Fallback: get from weather API using GPS
    if(note)note.textContent='ใช้ข้อมูลจาก weather API (ไม่มี sensor)';
    if(navigator.geolocation){
      navigator.geolocation.getCurrentPosition(async pos=>{
        const {latitude:lat,longitude:lng,altitude,altitudeAccuracy}=pos.coords;
        // GPS altitude
        const gpsEl=document.getElementById('baro-gps-alt');
        const accEl=document.getElementById('baro-accuracy');
        if(gpsEl)gpsEl.textContent=altitude!=null?`${Math.round(altitude)} เมตร (GPS)`:'ไม่มีข้อมูล altitude';
        if(accEl&&altitudeAccuracy)accEl.textContent=`±${Math.round(altitudeAccuracy)} เมตร`;

        // Try Open-Meteo (free, no key)
        try{
          const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=surface_pressure,pressure_msl`);
          const d=await r.json();
          const hpa=d.current?.surface_pressure||d.current?.pressure_msl||1013;
          const cond=getCondition(hpa);
          const p=document.getElementById('baro-pressure');
          const a=document.getElementById('baro-altitude');
          if(p)p.textContent=hpa.toFixed(1);
          if(a)a.textContent=hpaToAltitude(hpa);
          const c=document.getElementById('baro-condition');
          const t=document.getElementById('baro-trend');
          if(c)c.textContent=cond.text;
          if(t)t.textContent=cond.trend;
        }catch{
          const p=document.getElementById('baro-pressure');
          if(p)p.textContent='N/A';
          if(note)note.textContent='ไม่สามารถดึงข้อมูลได้';
        }
      },()=>{
        const g=document.getElementById('baro-gps-alt');
        if(g)g.textContent='ERR: ไม่สามารถรับ GPS ได้';
      },{enableHighAccuracy:true});
    }
  }

  document.addEventListener('click',e=>{
    if(e.target.closest('#baro-refresh')){e.stopPropagation();loadBaro();}
  });

  window._sakuPageInit['baro']=loadBaro;
  PAGE_LABELS['baro']='▌ BAROMETER';
  COMMANDS['saku-baro']={desc:'Barometer · ความดันอากาศ · ความสูง'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-baro'){goTo('baro');setTimeout(loadBaro,200);return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// FLASHLIGHT — saku-flash
// ═══════════════════════════════════════════════════════
(function(){
  let flashOn=false,sosIv=null,stream=null;
  if(!$('page-flash')){
    const pg=document.createElement('div');
    pg.id='page-flash';pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ FLASHLIGHT</div>
      <div id="flash-screen" style="flex:1;display:flex;align-items:center;justify-content:center;border-radius:8px;border:1px solid var(--gd);cursor:pointer;margin:8px 0;min-height:100px;transition:background .2s;">
        <svg id="flash-icon" viewBox="0 0 32 32" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
          <polygon points="18,2 8,18 15,18 14,30 24,14 17,14" fill="currentColor" stroke="none"/>
        </svg>
      </div>
      <div style="display:flex;gap:8px;margin-bottom:8px;">
        <button id="flash-toggle" class="sbtn" style="flex:1;font-size:12px;letter-spacing:3px;">TORCH ON</button>
        <button id="flash-sos" class="sbtn" style="flex:1;font-size:12px;letter-spacing:3px;">SOS</button>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;" id="flash-morse-btns">
        ${['A','B','C','D','E','S','O'].map(l=>`<span class="amb-btn" data-morse="${l}">${l}</span>`).join('')}
      </div>
      <div id="flash-morse-out" style="font-size:10px;color:var(--gd);letter-spacing:3px;margin-top:6px;min-height:16px;"></div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  const MORSE={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',S:'...',O:'---',
    1:'.----',2:'..---',3:'...--',4:'....-',5:'.....',
    6:'-....',7:'--...',8:'---..',9:'----.',0:'-----'};

  async function toggleTorch(on){
    try{
      if(on&&!stream){
        stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});
        const track=stream.getVideoTracks()[0];
        await track.applyConstraints({advanced:[{torch:true}]});
      } else if(!on&&stream){
        stream.getVideoTracks().forEach(t=>t.stop());
        stream=null;
      }
    }catch(e){
      // fallback: screen flash
      const scr=document.getElementById('flash-screen');
      if(scr)scr.style.background=on?'#ffffff':'';
    }
  }

  async function morseFlash(code){
    const DOT=150,DASH=450,GAP=150,LETTER=300;
    for(const c of code){
      if(c==='.'||c==='-'){
        await toggleTorch(true);
        await new Promise(r=>setTimeout(r,c==='.'?DOT:DASH));
        await toggleTorch(false);
        await new Promise(r=>setTimeout(r,GAP));
      } else if(c===' '){
        await new Promise(r=>setTimeout(r,LETTER));
      }
    }
  }

  async function startSOS(){
    const code='... --- ...';
    document.getElementById('flash-morse-out').textContent='SOS: '+code;
    while(sosIv){
      await morseFlash(code);
      await new Promise(r=>setTimeout(r,1000));
    }
  }

  document.addEventListener('click',e=>{
    if(e.target.closest('#flash-toggle')||e.target.closest('#flash-screen')){
      e.stopPropagation();
      flashOn=!flashOn;
      toggleTorch(flashOn);
      const btn=document.getElementById('flash-toggle');
      const scr=document.getElementById('flash-screen');
      if(btn)btn.textContent=flashOn?'TORCH OFF':'TORCH ON';
      if(scr)scr.style.background=flashOn?'rgba(255,255,200,.15)':'';
    }
    if(e.target.closest('#flash-sos')){
      e.stopPropagation();
      const btn=document.getElementById('flash-sos');
      if(sosIv){clearInterval(sosIv);sosIv=null;toggleTorch(false);btn.textContent='SOS';document.getElementById('flash-morse-out').textContent='';}
      else{sosIv=true;btn.textContent='STOP SOS';startSOS();}
    }
    const mb=e.target.closest('[data-morse]');
    if(mb){
      e.stopPropagation();
      const code=MORSE[mb.dataset.morse]||'';
      document.getElementById('flash-morse-out').textContent=mb.dataset.morse+': '+code;
      morseFlash(code.split('').join(' '));
    }
  });

  PAGE_LABELS['flash']='▌ FLASHLIGHT';
  COMMANDS['saku-flash']={desc:'ไฟฉาย + SOS Morse · Flashlight'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-flash'){goTo('flash');return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// NOISE LEVEL — saku-noise
// ═══════════════════════════════════════════════════════
(function(){
  let noiseCtx=null,noiseAnalyser=null,noiseRaf=null,peakDb=-100,peakHold=0;
  if(!$('page-noise')){
    const pg=document.createElement('div');
    pg.id='page-noise';pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ NOISE LEVEL</div>
      <div style="text-align:center;margin:8px 0;">
        <div id="noise-db" style="font-size:3em;font-weight:bold;color:var(--g);text-shadow:0 0 18px var(--g);letter-spacing:3px;">--</div>
        <div style="font-size:10px;color:var(--gd);letter-spacing:3px;">dB</div>
        <div id="noise-label" style="font-size:11px;color:var(--g);margin-top:4px;letter-spacing:2px;"></div>
      </div>
      <div style="height:12px;background:rgba(0,0,0,.3);border-radius:6px;border:1px solid var(--gd);overflow:hidden;margin:4px 0;position:relative;">
        <div id="noise-bar" style="height:100%;width:0%;border-radius:6px;transition:width .1s ease;"></div>
        <div id="noise-peak-mark" style="position:absolute;top:0;width:2px;height:100%;background:rgba(255,255,255,.6);transition:left .2s;"></div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:8px;color:var(--gd);margin-bottom:8px;letter-spacing:1px;">
        <span>0 dB</span><span>40</span><span>60</span><span>80</span><span>100+</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:4px;font-size:8px;color:var(--gd);margin-bottom:8px;">
        ${[['Quiet','0-40','#44aaff'],['Normal','40-60','#44dd88'],['Loud','60-80','#ffdd44'],['Very Loud','80-90','#ff8844'],['Dangerous','90+','#ff4444']].map(([l,r,c])=>`<div style="text-align:center;padding:4px;border:1px solid ${c}44;border-radius:3px;"><div style="color:${c};font-size:7px;">${l}</div><div>${r}</div></div>`).join('')}
      </div>
      <div id="noise-peak-label" style="font-size:10px;color:var(--gd);text-align:center;margin-bottom:6px;"></div>
      <button id="noise-start" class="sbtn" style="width:100%;font-size:12px;letter-spacing:3px;">▶ START</button>
      <button id="noise-stop" class="sbtn red" style="width:100%;font-size:12px;letter-spacing:3px;display:none;">■ STOP</button>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  function getNoiseLabel(db){
    if(db<40)return{l:'Quiet 🤫',c:'#44aaff'};
    if(db<60)return{l:'Normal 💬',c:'#44dd88'};
    if(db<70)return{l:'Loud 🔊',c:'#ffdd44'};
    if(db<80)return{l:'Very Loud 📢',c:'#ff8844'};
    if(db<90)return{l:'Danger ⚠️',c:'#ff6600'};
    return{l:'DANGEROUS 🚨',c:'#ff4444'};
  }

  function startNoise(){
    navigator.mediaDevices.getUserMedia({audio:true}).then(stream=>{
      noiseCtx=new(window.AudioContext||window.webkitAudioContext)();
      const src=noiseCtx.createMediaStreamSource(stream);
      noiseAnalyser=noiseCtx.createAnalyser();
      noiseAnalyser.fftSize=256;
      src.connect(noiseAnalyser);
      peakDb=-100; peakHold=0;
      function draw(){
        if(!noiseAnalyser){noiseRaf=null;return;}
        const buf=new Uint8Array(noiseAnalyser.frequencyBinCount);
        noiseAnalyser.getByteFrequencyData(buf);
        const avg=buf.reduce((a,b)=>a+b,0)/buf.length;
        const db=Math.round(avg*100/255);
        if(db>peakDb){peakDb=db;peakHold=60;}
        else if(peakHold>0)peakHold--;
        else peakDb=Math.max(0,peakDb-0.5);
        const dbEl=document.getElementById('noise-db');
        const bar=document.getElementById('noise-bar');
        const peak=document.getElementById('noise-peak-mark');
        const lbl=document.getElementById('noise-label');
        const plbl=document.getElementById('noise-peak-label');
        const info=getNoiseLabel(db);
        if(dbEl)dbEl.textContent=db;
        if(dbEl)dbEl.style.color=info.c;
        if(dbEl)dbEl.style.textShadow=`0 0 18px ${info.c}`;
        if(bar){bar.style.width=Math.min(100,db)+'%';bar.style.background=`linear-gradient(to right,#44aaff,#44dd88,#ffdd44,#ff8844,#ff4444)`;bar.style.clipPath=`inset(0 ${100-Math.min(100,db)}% 0 0)`;}
        if(peak)peak.style.left=Math.min(98,peakDb)+'%';
        if(lbl){lbl.textContent=info.l;lbl.style.color=info.c;}
        if(plbl)plbl.textContent=`Peak: ${Math.round(peakDb)} dB`;
        noiseRaf=requestAnimationFrame(draw);
      }
      draw();
    }).catch(()=>showToast('ไม่สามารถเข้าถึงไมค์ได้'));
  }

  function stopNoise(){
    if(noiseRaf){cancelAnimationFrame(noiseRaf);noiseRaf=null;}
    if(noiseCtx){noiseCtx.close();noiseCtx=null;}
    noiseAnalyser=null;
  }

  document.addEventListener('click',e=>{
    if(e.target.closest('#noise-start')){
      e.stopPropagation();
      startNoise();
      document.getElementById('noise-start').style.display='none';
      document.getElementById('noise-stop').style.display='';
    }
    if(e.target.closest('#noise-stop')){
      e.stopPropagation();
      stopNoise();
      document.getElementById('noise-start').style.display='';
      document.getElementById('noise-stop').style.display='none';
    }
  });

  PAGE_LABELS['noise']='▌ NOISE LEVEL';
  COMMANDS['saku-noise']={desc:'วัดเสียง dB · Noise Level Meter'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-noise'){goTo('noise');return;}
    if(cmd!=='saku-noise'&&curPage==='noise'){stopNoise();}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// TALLY COUNTER — saku-tally
// ═══════════════════════════════════════════════════════
(function(){
  const KEY='saku_tally';
  function load(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch{return{};}}
  function save(d){localStorage.setItem(KEY,JSON.stringify(d));}
  let tallyName='default',tallyCount=0;

  if(!$('page-tally')){
    const pg=document.createElement('div');
    pg.id='page-tally';pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ TALLY COUNTER</div>
      <div style="display:flex;gap:6px;margin-bottom:8px;">
        <input id="tally-name-inp" class="mus-url-input" placeholder="ชื่อ counter..." style="flex:1;"/>
        <button id="tally-new" class="sbtn" style="font-size:10px;padding:3px 8px;">NEW</button>
      </div>
      <div style="text-align:center;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;">
        <div id="tally-label" style="font-size:10px;color:var(--gd);letter-spacing:4px;">DEFAULT</div>
        <div id="tally-count" style="font-size:5em;font-weight:bold;color:var(--g);text-shadow:0 0 24px var(--g);letter-spacing:4px;cursor:pointer;user-select:none;line-height:1;">0</div>
        <div style="display:flex;gap:12px;">
          <button id="tally-minus" class="sbtn" style="font-size:1.4em;padding:8px 18px;line-height:1;">−</button>
          <button id="tally-plus" class="sbtn" style="font-size:1.4em;padding:8px 18px;line-height:1;">+</button>
        </div>
        <button id="tally-reset" class="sbtn red" style="font-size:10px;letter-spacing:3px;">RESET</button>
      </div>
      <div id="tally-saved" style="display:flex;flex-wrap:wrap;gap:5px;margin-top:8px;"></div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  function renderTally(){
    const data=load();
    tallyCount=data[tallyName]||0;
    const el=document.getElementById('tally-count');
    const lbl=document.getElementById('tally-label');
    if(el)el.textContent=tallyCount;
    if(lbl)lbl.textContent=tallyName.toUpperCase();
    const saved=document.getElementById('tally-saved');
    if(saved){
      saved.innerHTML='';
      Object.entries(data).forEach(([name,val])=>{
        const sp=document.createElement('span');
        sp.className='amb-btn'+(name===tallyName?' active':'');
        sp.dataset.tallySwitch=name;
        sp.style.fontSize='10px';
        sp.textContent=`${name}: ${val}`;
        saved.appendChild(sp);
      });
    }
  }

  function updateCount(delta){
    const data=load();
    tallyCount=Math.max(0,(data[tallyName]||0)+delta);
    data[tallyName]=tallyCount;
    save(data);renderTally();
    if(delta>0)beep(1);
  }

  document.addEventListener('click',e=>{
    if(e.target.closest('#tally-plus')||e.target.closest('#tally-count')){e.stopPropagation();updateCount(1);}
    if(e.target.closest('#tally-minus')){e.stopPropagation();updateCount(-1);}
    if(e.target.closest('#tally-reset')){e.stopPropagation();const d=load();d[tallyName]=0;save(d);renderTally();}
    if(e.target.closest('#tally-new')){
      e.stopPropagation();
      const n=(document.getElementById('tally-name-inp')||{}).value.trim()||'counter'+Date.now();
      tallyName=n;document.getElementById('tally-name-inp').value='';
      renderTally();
    }
    const sw=e.target.closest('[data-tally-switch]');
    if(sw){e.stopPropagation();tallyName=sw.dataset.tallySwitch;renderTally();}
  });

  window._sakuPageInit['tally']=renderTally;
  PAGE_LABELS['tally']='▌ TALLY COUNTER';
  COMMANDS['saku-tally']={desc:'นับหัว Tally Counter'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-tally'){goTo('tally');setTimeout(renderTally,200);return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// DICE & CARD — saku-dice
// ═══════════════════════════════════════════════════════
(function(){
  if(!$('page-dice')){
    const pg=document.createElement('div');
    pg.id='page-dice';pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ DICE & CARD</div>
      <div style="display:flex;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
        ${[4,6,8,10,12,20].map(n=>`<button class="sbtn" data-dice="${n}" style="flex:1;min-width:40px;font-size:11px;">d${n}</button>`).join('')}
      </div>
      <div id="dice-result" style="text-align:center;font-size:4em;font-weight:bold;color:var(--g);text-shadow:0 0 20px var(--g);letter-spacing:4px;margin:8px 0;min-height:60px;cursor:pointer;"></div>
      <div id="dice-history" style="font-size:10px;color:var(--gd);text-align:center;margin-bottom:12px;opacity:.6;"></div>
      <div style="border-top:1px solid var(--gd);padding-top:8px;">
        <div style="font-size:9px;color:var(--gd);letter-spacing:3px;margin-bottom:6px;">CARD</div>
        <div style="display:flex;gap:8px;">
          <button id="draw-card" class="sbtn" style="flex:1;font-size:12px;letter-spacing:2px;">DRAW CARD</button>
          <button id="shuffle-deck" class="sbtn" style="flex:1;font-size:11px;letter-spacing:2px;">SHUFFLE</button>
        </div>
        <div id="card-result" style="text-align:center;font-size:2.8em;margin-top:8px;min-height:50px;"></div>
        <div id="deck-count" style="font-size:9px;color:var(--gd);text-align:center;letter-spacing:2px;"></div>
      </div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  let diceType=6, diceHistory=[];
  const SUITS=['♠','♥','♦','♣'];
  const RANKS=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
  let deck=[], deckIdx=0;

  function shuffleDeck(){
    deck=[];
    for(const s of SUITS)for(const r of RANKS)deck.push({s,r,red:s==='♥'||s==='♦'});
    for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}
    deckIdx=0;
    const el=document.getElementById('deck-count');
    if(el)el.textContent=`${deck.length} cards remaining`;
  }

  function rollDice(sides){
    const result=Math.floor(Math.random()*sides)+1;
    diceHistory.unshift(result);
    if(diceHistory.length>6)diceHistory.pop();
    const el=document.getElementById('dice-result');
    const hist=document.getElementById('dice-history');
    if(el){el.textContent=result;el.style.animation='none';void el.offsetWidth;el.style.animation='pageIn .2s ease';}
    if(hist)hist.textContent='History: '+diceHistory.join(' · ');
    beep(1);
  }

  document.addEventListener('click',e=>{
    const db=e.target.closest('[data-dice]');
    if(db){e.stopPropagation();diceType=parseInt(db.dataset.dice);document.querySelectorAll('[data-dice]').forEach(b=>b.classList.remove('active'));db.classList.add('active');rollDice(diceType);}
    if(e.target.closest('#dice-result')){e.stopPropagation();rollDice(diceType);}
    if(e.target.closest('#draw-card')){
      e.stopPropagation();
      if(!deck.length||deckIdx>=deck.length)shuffleDeck();
      const card=deck[deckIdx++];
      const el=document.getElementById('card-result');
      const cnt=document.getElementById('deck-count');
      if(el){el.innerHTML=`<span style="color:${card.red?'#ff4444':'#fff'}">${card.r}${card.s}</span>`;el.style.animation='none';void el.offsetWidth;el.style.animation='pageIn .2s ease';}
      if(cnt)cnt.textContent=`${deck.length-deckIdx} cards remaining`;
      beep(1);
    }
    if(e.target.closest('#shuffle-deck')){e.stopPropagation();shuffleDeck();showToast('🃏 Shuffled 52 cards');}
  });

  shuffleDeck();
  PAGE_LABELS['dice']='▌ DICE & CARD';
  COMMANDS['saku-dice']={desc:'ทอยลูกเต๋า + ไพ่ · Dice & Card'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-dice'){goTo('dice');return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// MOON PHASE — saku-moon
// ═══════════════════════════════════════════════════════
(function(){
  if(!$('page-moon')){
    const pg=document.createElement('div');
    pg.id='page-moon';pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ MOON PHASE</div>
      <div style="text-align:center;margin:12px 0;">
        <canvas id="moon-canvas" width="120" height="120" style="display:block;margin:0 auto;"></canvas>
        <div id="moon-phase-name" style="font-size:1.2em;font-weight:bold;color:var(--g);text-shadow:0 0 12px var(--g);letter-spacing:4px;margin-top:8px;"></div>
        <div id="moon-pct" style="font-size:10px;color:var(--gd);letter-spacing:3px;margin-top:3px;"></div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">
        <div style="padding:8px;background:rgba(0,0,0,.2);border:1px solid var(--gd);border-radius:6px;text-align:center;">
          <div style="font-size:9px;color:var(--gd);letter-spacing:2px;margin-bottom:3px;">NEXT FULL MOON</div>
          <div id="moon-next-full" style="font-size:11px;color:var(--g);">--</div>
        </div>
        <div style="padding:8px;background:rgba(0,0,0,.2);border:1px solid var(--gd);border-radius:6px;text-align:center;">
          <div style="font-size:9px;color:var(--gd);letter-spacing:2px;margin-bottom:3px;">NEXT NEW MOON</div>
          <div id="moon-next-new" style="font-size:11px;color:var(--g);">--</div>
        </div>
      </div>
      <div id="moon-age" style="font-size:10px;color:var(--gd);text-align:center;letter-spacing:2px;"></div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  function getMoonPhase(date){
    const known=new Date(2000,0,6,18,14,0); // known new moon
    const diff=(date-known)/(1000*60*60*24);
    const cycle=29.53058867;
    const age=((diff%cycle)+cycle)%cycle;
    const pct=age/cycle;
    const phases=['New Moon','Waxing Crescent','First Quarter','Waxing Gibbous','Full Moon','Waning Gibbous','Last Quarter','Waning Crescent'];
    const phaseIdx=Math.round(pct*8)%8;
    return{age,pct,phase:phases[phaseIdx],illum:Math.round(Math.abs(Math.cos(pct*2*Math.PI-Math.PI))*100)};
  }

  function drawMoon(canvas,pct,illum){
    const dpr=window.devicePixelRatio||1;
    canvas.width=120*dpr; canvas.height=120*dpr;
    const ctx=canvas.getContext('2d');
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const cx=60,cy=60,R=48;
    const p=getComputedStyle(document.documentElement).getPropertyValue('--g').trim()||'#00ff88';
    // dark bg
    ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);
    ctx.fillStyle='#111';ctx.fill();
    // moon lit part
    ctx.save();ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.clip();
    const waxing=pct<0.5;
    const phase=pct<0.5?pct*2:2-pct*2;
    ctx.fillStyle=p+'cc';
    ctx.beginPath();
    ctx.arc(cx,cy,R,-Math.PI/2,Math.PI/2,waxing);
    ctx.bezierCurveTo(cx+R*(1-phase*2),cy-R,cx+R*(1-phase*2),cy+R,cx,cy+R);
    if(waxing)ctx.bezierCurveTo(cx-R,cy+R,cx-R,cy-R,cx,cy-R);
    else ctx.bezierCurveTo(cx+R,cy+R,cx+R,cy-R,cx,cy-R);
    ctx.fill();
    ctx.restore();
    // glow
    ctx.strokeStyle=p+'66';ctx.lineWidth=1;
    ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.stroke();
  }

  function loadMoon(){
    const now=getNow();
    const{age,pct,phase,illum}=getMoonPhase(now);
    const cv=document.getElementById('moon-canvas');
    if(cv)drawMoon(cv,pct,illum);
    const pn=document.getElementById('moon-phase-name');
    const pp=document.getElementById('moon-pct');
    const ma=document.getElementById('moon-age');
    if(pn)pn.textContent=phase;
    if(pp)pp.textContent=`Illuminated: ${illum}%`;
    if(ma)ma.textContent=`Moon age: ${age.toFixed(1)} days`;
    // next full/new
    const cycle=29.53058867;
    const toFull=(0.5-pct+1)%1*cycle;
    const toNew=((1-pct)%1)*cycle;
    const nextFull=new Date(now.getTime()+toFull*86400000);
    const nextNew=new Date(now.getTime()+toNew*86400000);
    const fmt=d=>`${d.getDate()}/${d.getMonth()+1} (${Math.round((d-now)/86400000)} วัน)`;
    const nf=document.getElementById('moon-next-full');
    const nn=document.getElementById('moon-next-new');
    if(nf)nf.textContent=fmt(nextFull);
    if(nn)nn.textContent=fmt(nextNew);
  }

  window._sakuPageInit['moon']=loadMoon;
  PAGE_LABELS['moon']='▌ MOON PHASE';
  COMMANDS['saku-moon']={desc:'เฟสดวงจันทร์ · Moon Phase'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-moon'){goTo('moon');setTimeout(loadMoon,200);return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// AGE CALCULATOR — saku-age
// ═══════════════════════════════════════════════════════
(function(){
  if(!$('page-age')){
    const pg=document.createElement('div');
    pg.id='page-age';pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ AGE CALCULATOR</div>
      <div style="margin-bottom:8px;">
        <div style="font-size:9px;color:var(--gd);letter-spacing:2px;margin-bottom:4px;">วันเกิด</div>
        <input type="date" id="age-dob" style="width:100%;box-sizing:border-box;background:rgba(0,0,0,.3);border:1px solid var(--gd);border-radius:4px;color:var(--g);font-family:var(--f2);font-size:1.2em;padding:6px 10px;outline:none;"/>
      </div>
      <div id="age-result" style="display:none;">
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:8px;">
          <div style="text-align:center;padding:8px;background:rgba(0,0,0,.2);border:1px solid var(--gd);border-radius:6px;">
            <div id="age-years" style="font-size:2em;font-weight:bold;color:var(--g);text-shadow:0 0 12px var(--g);">0</div>
            <div style="font-size:9px;color:var(--gd);">ปี</div>
          </div>
          <div style="text-align:center;padding:8px;background:rgba(0,0,0,.2);border:1px solid var(--gd);border-radius:6px;">
            <div id="age-months" style="font-size:2em;font-weight:bold;color:var(--g);text-shadow:0 0 12px var(--g);">0</div>
            <div style="font-size:9px;color:var(--gd);">เดือน</div>
          </div>
          <div style="text-align:center;padding:8px;background:rgba(0,0,0,.2);border:1px solid var(--gd);border-radius:6px;">
            <div id="age-days" style="font-size:2em;font-weight:bold;color:var(--g);text-shadow:0 0 12px var(--g);">0</div>
            <div style="font-size:9px;color:var(--gd);">วัน</div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:5px;font-size:11px;color:var(--gd);">
          <div>รวม <span id="age-total-days" style="color:var(--g);"></span> วัน</div>
          <div>รวม <span id="age-total-hrs" style="color:var(--g);"></span> ชั่วโมง</div>
          <div>วันเกิดครั้งต่อไป: <span id="age-next-bday" style="color:var(--g);"></span></div>
          <div id="age-thai" style="color:var(--gd);opacity:.6;"></div>
        </div>
      </div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  function calcAge(){
    const inp=document.getElementById('age-dob');
    if(!inp||!inp.value)return;
    const dob=new Date(inp.value);
    const now=getNow();
    let y=now.getFullYear()-dob.getFullYear();
    let m=now.getMonth()-dob.getMonth();
    let d=now.getDate()-dob.getDate();
    if(d<0){m--;d+=new Date(now.getFullYear(),now.getMonth(),0).getDate();}
    if(m<0){y--;m+=12;}
    const totalDays=Math.floor((now-dob)/86400000);
    const nextBday=new Date(dob);
    nextBday.setFullYear(now.getFullYear());
    if(nextBday<now)nextBday.setFullYear(now.getFullYear()+1);
    const daysTo=Math.ceil((nextBday-now)/86400000);
    document.getElementById('age-years').textContent=y;
    document.getElementById('age-months').textContent=m;
    document.getElementById('age-days').textContent=d;
    document.getElementById('age-total-days').textContent=totalDays.toLocaleString();
    document.getElementById('age-total-hrs').textContent=(totalDays*24).toLocaleString();
    document.getElementById('age-next-bday').textContent=`${nextBday.getDate()}/${nextBday.getMonth()+1}/${nextBday.getFullYear()} (อีก ${daysTo} วัน)`;
    document.getElementById('age-thai').textContent=`อายุ ${y} ปี ${m} เดือน ${d} วัน`;
    document.getElementById('age-result').style.display='';
  }

  document.addEventListener('input',e=>{if(e.target.closest('#age-dob'))calcAge();});
  PAGE_LABELS['age']='▌ AGE CALCULATOR';
  COMMANDS['saku-age']={desc:'คำนวณอายุ · Age Calculator'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-age'){goTo('age');return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// METRONOME — saku-metro
// ═══════════════════════════════════════════════════════
(function(){
  let bpm=120,metroOn=false,metroIv=null,beat=0,audioCtx=null;
  if(!$('page-metro')){
    const pg=document.createElement('div');
    pg.id='page-metro';pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ METRONOME</div>
      <div style="text-align:center;margin:8px 0;">
        <div id="metro-bpm" style="font-size:4em;font-weight:bold;color:var(--g);text-shadow:0 0 20px var(--g);letter-spacing:4px;line-height:1;">120</div>
        <div style="font-size:10px;color:var(--gd);letter-spacing:3px;">BPM</div>
      </div>
      <div id="metro-beat" style="display:flex;justify-content:center;gap:8px;margin:8px 0;">
        ${[0,1,2,3].map(i=>`<div class="metro-dot" style="width:16px;height:16px;border-radius:50%;border:1.5px solid var(--gd);transition:all .1s;"></div>`).join('')}
      </div>
      <input type="range" id="metro-slider" min="40" max="240" value="120" style="width:100%;margin:8px 0;accent-color:var(--g);"/>
      <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;">
        ${[60,80,100,120,140,160,180,200].map(b=>`<span class="amb-btn" data-bpm="${b}" style="font-size:10px;">${b}</span>`).join('')}
      </div>
      <div style="display:flex;gap:6px;margin-bottom:8px;">
        <div style="flex:1;">
          <div style="font-size:9px;color:var(--gd);letter-spacing:2px;margin-bottom:3px;">TIME SIG</div>
          <div style="display:flex;gap:4px;">
            ${[2,3,4,6].map(n=>`<span class="amb-btn${n===4?' active':''}" data-sig="${n}" style="font-size:10px;">${n}/4</span>`).join('')}
          </div>
        </div>
      </div>
      <button id="metro-toggle" class="sbtn" style="width:100%;font-size:14px;letter-spacing:4px;">▶ START</button>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  let timeSig=4;

  function tick(){
    beat=(beat+1)%timeSig;
    // visual
    const dots=document.querySelectorAll('.metro-dot');
    dots.forEach((d,i)=>{
      d.style.background=i===beat?'var(--g)':'transparent';
      d.style.boxShadow=i===beat?'0 0 8px var(--g)':'none';
      d.style.transform=i===beat?'scale(1.3)':'scale(1)';
    });
    // audio
    if(!audioCtx)audioCtx=new(window.AudioContext||window.webkitAudioContext)();
    const osc=audioCtx.createOscillator();
    const gain=audioCtx.createGain();
    osc.connect(gain);gain.connect(audioCtx.destination);
    osc.frequency.value=beat===0?1200:800;
    gain.gain.setValueAtTime(0.3,audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+0.1);
    osc.start();osc.stop(audioCtx.currentTime+0.1);
  }

  function startMetro(){
    beat=-1;
    clearInterval(metroIv);
    metroIv=setInterval(tick,60000/bpm);
  }

  document.addEventListener('click',e=>{
    if(e.target.closest('#metro-toggle')){
      e.stopPropagation();metroOn=!metroOn;
      const btn=document.getElementById('metro-toggle');
      if(metroOn){startMetro();btn.textContent='■ STOP';}
      else{clearInterval(metroIv);btn.textContent='▶ START';document.querySelectorAll('.metro-dot').forEach(d=>{d.style.background='transparent';d.style.boxShadow='none';d.style.transform='scale(1)';});}
    }
    const bb=e.target.closest('[data-bpm]');
    if(bb){e.stopPropagation();bpm=parseInt(bb.dataset.bpm);document.getElementById('metro-bpm').textContent=bpm;document.getElementById('metro-slider').value=bpm;document.querySelectorAll('[data-bpm]').forEach(b=>b.classList.remove('active'));bb.classList.add('active');if(metroOn)startMetro();}
    const sg=e.target.closest('[data-sig]');
    if(sg){e.stopPropagation();timeSig=parseInt(sg.dataset.sig);document.querySelectorAll('[data-sig]').forEach(b=>b.classList.remove('active'));sg.classList.add('active');if(metroOn)startMetro();}
  });
  document.addEventListener('input',e=>{
    const sl=e.target.closest('#metro-slider');
    if(sl){bpm=parseInt(sl.value);document.getElementById('metro-bpm').textContent=bpm;if(metroOn)startMetro();}
  });

  PAGE_LABELS['metro']='▌ METRONOME';
  COMMANDS['saku-metro']={desc:'เมโทรนอม · Metronome BPM'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-metro'){goTo('metro');return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// TIP CALCULATOR — saku-tip
// ═══════════════════════════════════════════════════════
(function(){
  if(!$('page-tip')){
    const pg=document.createElement('div');
    pg.id='page-tip';pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ TIP CALCULATOR</div>
      <div style="margin-bottom:6px;">
        <div style="font-size:9px;color:var(--gd);letter-spacing:2px;margin-bottom:4px;">ยอดบิล (฿)</div>
        <input id="tip-bill" class="mus-url-input" type="number" placeholder="0" style="width:100%;box-sizing:border-box;font-size:1.6em;text-align:center;"/>
      </div>
      <div style="margin-bottom:8px;">
        <div style="display:flex;justify-content:space-between;font-size:9px;color:var(--gd);letter-spacing:2px;margin-bottom:4px;">
          <span>ทิป</span><span id="tip-pct-label">15%</span>
        </div>
        <input type="range" id="tip-pct" min="0" max="30" value="15" style="width:100%;accent-color:var(--g);"/>
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:5px;">
          ${[10,15,18,20,25].map(p=>`<span class="amb-btn${p===15?' active':''}" data-tip="${p}" style="font-size:10px;">${p}%</span>`).join('')}
        </div>
      </div>
      <div style="margin-bottom:8px;">
        <div style="font-size:9px;color:var(--gd);letter-spacing:2px;margin-bottom:4px;">จำนวนคน</div>
        <div style="display:flex;align-items:center;gap:8px;">
          <button id="tip-people-minus" class="sbtn" style="padding:4px 12px;font-size:1.2em;">−</button>
          <div id="tip-people" style="font-size:1.4em;font-weight:bold;color:var(--g);text-align:center;min-width:30px;">1</div>
          <button id="tip-people-plus" class="sbtn" style="padding:4px 12px;font-size:1.2em;">+</button>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:8px;">
        <div style="text-align:center;padding:8px;background:rgba(0,0,0,.2);border:1px solid var(--gd);border-radius:6px;">
          <div style="font-size:9px;color:var(--gd);">TIP</div>
          <div id="tip-amount" style="font-size:1.3em;font-weight:bold;color:var(--g);text-shadow:0 0 10px var(--g);">฿0</div>
        </div>
        <div style="text-align:center;padding:8px;background:rgba(0,0,0,.2);border:1px solid var(--gd);border-radius:6px;">
          <div style="font-size:9px;color:var(--gd);">TOTAL</div>
          <div id="tip-total" style="font-size:1.3em;font-weight:bold;color:var(--g);text-shadow:0 0 10px var(--g);">฿0</div>
        </div>
        <div style="text-align:center;padding:8px;background:rgba(0,0,0,.2);border:1px solid var(--gd);border-radius:6px;">
          <div style="font-size:9px;color:var(--gd);">ต่อคน</div>
          <div id="tip-per-person" style="font-size:1.3em;font-weight:bold;color:var(--g);text-shadow:0 0 10px var(--g);">฿0</div>
        </div>
      </div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  let tipPeople=1, tipPct=15;

  function calcTip(){
    const bill=parseFloat((document.getElementById('tip-bill')||{}).value||0);
    const tip=bill*tipPct/100;
    const total=bill+tip;
    const pp=total/tipPeople;
    const fmt=v=>`฿${v.toLocaleString('en',{maximumFractionDigits:0})}`;
    const ta=document.getElementById('tip-amount');const tt=document.getElementById('tip-total');const tp=document.getElementById('tip-per-person');
    if(ta)ta.textContent=fmt(tip);if(tt)tt.textContent=fmt(total);if(tp)tp.textContent=fmt(pp);
  }

  document.addEventListener('click',e=>{
    const tb=e.target.closest('[data-tip]');
    if(tb){e.stopPropagation();tipPct=parseInt(tb.dataset.tip);document.getElementById('tip-pct').value=tipPct;document.getElementById('tip-pct-label').textContent=tipPct+'%';document.querySelectorAll('[data-tip]').forEach(b=>b.classList.remove('active'));tb.classList.add('active');calcTip();}
    if(e.target.closest('#tip-people-plus')){e.stopPropagation();tipPeople=Math.min(20,tipPeople+1);document.getElementById('tip-people').textContent=tipPeople;calcTip();}
    if(e.target.closest('#tip-people-minus')){e.stopPropagation();tipPeople=Math.max(1,tipPeople-1);document.getElementById('tip-people').textContent=tipPeople;calcTip();}
  });
  document.addEventListener('input',e=>{
    if(e.target.closest('#tip-bill')||e.target.closest('#tip-pct'))calcTip();
    if(e.target.closest('#tip-pct')){tipPct=parseInt(e.target.value);const l=document.getElementById('tip-pct-label');if(l)l.textContent=tipPct+'%';}
  });

  PAGE_LABELS['tip']='▌ TIP CALCULATOR';
  COMMANDS['saku-tip']={desc:'คำนวณทิป · Tip Calculator'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-tip'){goTo('tip');return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();



// ═══════════════════════════════════════════════════════
// STOCK WATCHLIST — saku-stock
// ═══════════════════════════════════════════════════════
(function(){
  const KEY='saku_stocks';
  function loadList(){try{return JSON.parse(localStorage.getItem(KEY)||'["AAPL","TSLA","NVDA","PTT.BK","CPALL.BK"]');}catch{return[];}}
  function saveList(l){localStorage.setItem(KEY,JSON.stringify(l));}

  if(!$('page-stock')){
    const pg=document.createElement('div');
    pg.id='page-stock';pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ STOCK WATCHLIST</div>
      <div style="display:flex;gap:6px;margin-bottom:6px;">
        <input id="stock-add-inp" class="mus-url-input" placeholder="เพิ่ม symbol เช่น AAPL, PTT.BK" style="flex:1;text-transform:uppercase;"/>
        <button id="stock-add-btn" class="sbtn" style="font-size:10px;padding:3px 8px;">ADD</button>
      </div>
      <div id="stock-list" style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:5px;"></div>
      <button id="stock-refresh" class="sbtn" style="width:100%;font-size:11px;letter-spacing:3px;margin-top:6px;">↻ REFRESH ALL</button>
      <div style="font-size:8px;color:var(--gd);text-align:center;margin-top:4px;opacity:.4;">ข้อมูลจาก Yahoo Finance · อาจล่าช้า 15 นาที</div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  async function fetchStock(symbol){
    try{
      const r=await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?interval=1d&range=2d`);
      const d=await r.json();
      const meta=d.chart.result[0].meta;
      const price=meta.regularMarketPrice;
      const prev=meta.previousClose||meta.chartPreviousClose;
      const change=price-prev;
      const changePct=prev?(change/prev*100):0;
      return{symbol,price,change,changePct,currency:meta.currency||'USD',name:meta.shortName||symbol};
    }catch{return{symbol,price:null,error:true};}
  }

  async function refreshStocks(){
    const list=document.getElementById('stock-list');
    const symbols=loadList();
    if(!list)return;
    list.innerHTML='';
    symbols.forEach(sym=>{
      const el=document.createElement('div');
      el.id=`stock-${sym.replace('.','-')}`;
      el.style.cssText='display:flex;align-items:center;gap:8px;padding:7px 10px;background:rgba(0,0,0,.2);border:1px solid var(--gd);border-radius:6px;';
      el.innerHTML=`<div style="flex:1;"><div style="font-size:11px;color:var(--g);font-weight:bold;">${sym}</div><div style="font-size:9px;color:var(--gd);">กำลังโหลด...</div></div><span data-stock-del="${sym}" style="cursor:pointer;font-size:10px;color:var(--gd);padding:2px 6px;opacity:.4;">✕</span>`;
      list.appendChild(el);
    });
    // fetch all
    await Promise.all(symbols.map(async sym=>{
      const data=await fetchStock(sym);
      const el=document.getElementById(`stock-${sym.replace('.','-')}`);
      if(!el)return;
      if(data.error){el.querySelector('div div:last-child').textContent='ดึงข้อมูลไม่ได้';return;}
      const up=data.change>=0;
      el.style.borderColor=up?'rgba(68,221,136,.4)':'rgba(255,68,68,.4)';
      el.innerHTML=`
        <div style="flex:1;">
          <div style="font-size:11px;color:var(--g);font-weight:bold;">${sym}</div>
          <div style="font-size:9px;color:var(--gd);opacity:.6;">${data.name||''}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:13px;font-weight:bold;color:#fff;">${data.price.toFixed(2)} <span style="font-size:9px;color:var(--gd);">${data.currency}</span></div>
          <div style="font-size:10px;color:${up?'#44dd88':'#ff4444'};">${up?'+':''}${data.change.toFixed(2)} (${data.changePct.toFixed(2)}%)</div>
        </div>
        <span data-stock-del="${sym}" style="cursor:pointer;font-size:10px;color:var(--gd);padding:2px 6px;opacity:.4;">✕</span>`;
    }));
  }

  document.addEventListener('click',e=>{
    if(e.target.closest('#stock-add-btn')){
      e.stopPropagation();
      const sym=(document.getElementById('stock-add-inp')||{}).value.trim().toUpperCase();
      if(!sym)return;
      const l=loadList();if(!l.includes(sym))l.push(sym);
      saveList(l);document.getElementById('stock-add-inp').value='';
      refreshStocks();
    }
    if(e.target.closest('#stock-refresh')){e.stopPropagation();refreshStocks();}
    const del=e.target.closest('[data-stock-del]');
    if(del){e.stopPropagation();const l=loadList().filter(s=>s!==del.dataset.stockDel);saveList(l);refreshStocks();}
  });

  window._sakuPageInit['stock']=refreshStocks;
  PAGE_LABELS['stock']='▌ STOCK';
  COMMANDS['saku-stock']={desc:'Stock Watchlist · ติดตามหุ้น'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-stock'){goTo('stock');setTimeout(refreshStocks,200);return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// MAGIC 8 BALL — saku-8ball
// ═══════════════════════════════════════════════════════
(function(){
  if(!$('page-8ball')){
    const pg=document.createElement('div');
    pg.id='page-8ball';pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ MAGIC 8 BALL</div>
      <input id="ball-question" class="mus-url-input" placeholder="ถามคำถามที่นี่..." style="width:100%;box-sizing:border-box;margin-bottom:8px;"/>
      <div id="ball-sphere" style="width:140px;height:140px;border-radius:50%;
        background:radial-gradient(circle at 35% 35%,#333,#000);
        border:3px solid rgba(255,255,255,.1);
        box-shadow:0 0 30px rgba(0,0,0,.8),inset 0 0 20px rgba(0,0,0,.5);
        display:flex;align-items:center;justify-content:center;
        margin:0 auto 12px;cursor:pointer;position:relative;transition:transform .1s;">
        <div style="width:80px;height:80px;border-radius:50%;background:rgba(0,0,50,.8);
          display:flex;align-items:center;justify-content:center;text-align:center;padding:8px;box-sizing:border-box;">
          <span id="ball-answer" style="font-size:11px;color:var(--g);text-shadow:0 0 8px var(--g);letter-spacing:1px;line-height:1.3;">🎱</span>
        </div>
      </div>
      <button id="ball-ask" class="sbtn" style="width:100%;font-size:12px;letter-spacing:3px;">ASK</button>
      <div id="ball-category" style="font-size:9px;color:var(--gd);text-align:center;margin-top:6px;letter-spacing:2px;min-height:16px;"></div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  const ANSWERS=[
    {t:'✅ ใช่แน่นอน',cat:'POSITIVE',c:'#44dd88'},
    {t:'✅ เป็นไปได้มาก',cat:'POSITIVE',c:'#44dd88'},
    {t:'✅ แน่นอน',cat:'POSITIVE',c:'#44dd88'},
    {t:'✅ เห็นด้วย',cat:'POSITIVE',c:'#44dd88'},
    {t:'✅ ดูดีมาก',cat:'POSITIVE',c:'#44dd88'},
    {t:'⚡ ถามอีกครั้ง',cat:'NEUTRAL',c:'#ffdd44'},
    {t:'⚡ ไม่แน่ใจ',cat:'NEUTRAL',c:'#ffdd44'},
    {t:'⚡ ตอบยาก',cat:'NEUTRAL',c:'#ffdd44'},
    {t:'⚡ มุ่งมั่นแล้วถาม',cat:'NEUTRAL',c:'#ffdd44'},
    {t:'❌ ไม่น่าจะใช่',cat:'NEGATIVE',c:'#ff4444'},
    {t:'❌ อย่าคาดหวัง',cat:'NEGATIVE',c:'#ff4444'},
    {t:'❌ ไม่แน่นอน',cat:'NEGATIVE',c:'#ff4444'},
    {t:'❌ แนวโน้มไม่ดี',cat:'NEGATIVE',c:'#ff4444'},
  ];

  function shake(){
    const sp=document.getElementById('ball-sphere');
    if(!sp)return;
    sp.style.transform='scale(.95)';
    setTimeout(()=>sp.style.transform='',150);
    const ans=ANSWERS[Math.floor(Math.random()*ANSWERS.length)];
    const el=document.getElementById('ball-answer');
    const cat=document.getElementById('ball-category');
    if(el){el.textContent=ans.t;el.style.color=ans.c;el.style.textShadow=`0 0 8px ${ans.c}`;}
    if(cat){cat.textContent=ans.cat;cat.style.color=ans.c;}
    beep(1);
  }

  document.addEventListener('click',e=>{
    if(e.target.closest('#ball-ask')||e.target.closest('#ball-sphere')){e.stopPropagation();shake();}
  });
  document.addEventListener('keydown',e=>{
    if(curPage==='8ball'&&e.key==='Enter'){shake();}
  });

  PAGE_LABELS['8ball']='▌ MAGIC 8 BALL';
  COMMANDS['saku-8ball']={desc:'Magic 8 Ball · ถามคำถาม'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-8ball'){goTo('8ball');return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// RANDOM NAME PICKER — saku-pick
// ═══════════════════════════════════════════════════════
(function(){
  const KEY='saku_namelist';
  function load(){try{return JSON.parse(localStorage.getItem(KEY)||'[]');}catch{return[];}}
  function save(d){localStorage.setItem(KEY,JSON.stringify(d));}

  if(!$('page-picker')){
    const pg=document.createElement('div');
    pg.id='page-picker';pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ NAME PICKER</div>
      <div style="display:flex;gap:6px;margin-bottom:4px;">
        <input id="pick-inp" class="mus-url-input" placeholder="เพิ่มชื่อ..." style="flex:1;"/>
        <button id="pick-add" class="sbtn" style="font-size:10px;padding:3px 8px;">ADD</button>
      </div>
      <div style="display:flex;gap:6px;margin-bottom:8px;">
        <button id="pick-import" class="sbtn" style="flex:1;font-size:9px;letter-spacing:1px;">PASTE LIST</button>
        <button id="pick-clear" class="sbtn red" style="flex:1;font-size:9px;letter-spacing:1px;">CLEAR ALL</button>
      </div>
      <div id="pick-result" style="text-align:center;min-height:50px;margin:6px 0;display:flex;align-items:center;justify-content:center;">
        <div style="font-size:10px;color:var(--gd);letter-spacing:3px;">กด PICK เพื่อสุ่ม</div>
      </div>
      <button id="pick-btn" class="sbtn" style="width:100%;font-size:14px;letter-spacing:4px;margin-bottom:8px;">🎲 PICK</button>
      <div id="pick-list" style="flex:1;overflow-y:auto;display:flex;flex-wrap:wrap;gap:5px;"></div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  let lastPicked=null;

  function renderPickList(){
    const list=document.getElementById('pick-list');
    if(!list)return;
    const names=load();
    list.innerHTML='';
    if(!names.length){list.innerHTML='<div style="font-size:10px;color:var(--gd);opacity:.4;letter-spacing:2px;width:100%;">NO NAMES YET</div>';return;}
    names.forEach((name,i)=>{
      const el=document.createElement('span');
      el.style.cssText=`padding:3px 10px;background:${name===lastPicked?'rgba(var(--gr),var(--gg),var(--gb),.2)':'rgba(0,0,0,.25)'};
        border:1px solid ${name===lastPicked?'var(--g)':'var(--gd)'};border-radius:20px;
        font-size:10px;color:${name===lastPicked?'var(--g)':'rgba(255,255,255,.6)'};
        cursor:pointer;letter-spacing:1px;`;
      el.textContent=name;
      el.dataset.pickDel=i;
      list.appendChild(el);
    });
  }

  function pickName(){
    const names=load();
    if(!names.length){showToast('ยังไม่มีชื่อ');return;}
    // animate
    const result=document.getElementById('pick-result');
    let count=0;
    const iv=setInterval(()=>{
      const rand=names[Math.floor(Math.random()*names.length)];
      if(result)result.innerHTML=`<div style="font-size:1.8em;font-weight:bold;color:var(--gd);text-shadow:0 0 10px var(--gd);letter-spacing:3px;">${rand}</div>`;
      count++;
      if(count>=15){
        clearInterval(iv);
        lastPicked=rand;
        if(result)result.innerHTML=`<div style="font-size:2em;font-weight:bold;color:var(--g);text-shadow:0 0 16px var(--g);letter-spacing:3px;">${rand}</div>`;
        renderPickList();
        beep(3);showToast(`🎲 ${rand}`);
      }
    },60);
  }

  document.addEventListener('click',e=>{
    if(e.target.closest('#pick-add')){
      e.stopPropagation();
      const val=(document.getElementById('pick-inp')||{}).value.trim();
      if(!val)return;
      const l=load();if(!l.includes(val))l.push(val);
      save(l);document.getElementById('pick-inp').value='';renderPickList();
    }
    if(e.target.closest('#pick-btn')){e.stopPropagation();pickName();}
    if(e.target.closest('#pick-clear')){e.stopPropagation();save([]);lastPicked=null;renderPickList();}
    if(e.target.closest('#pick-import')){
      e.stopPropagation();
      const text=prompt('วางรายชื่อ (แต่ละบรรทัด หรือ คั่นด้วย ,)');
      if(!text)return;
      const names=text.split(/[\n,]/).map(s=>s.trim()).filter(Boolean);
      const l=load();names.forEach(n=>{if(!l.includes(n))l.push(n);});
      save(l);renderPickList();showToast(`เพิ่ม ${names.length} ชื่อ`);
    }
    const del=e.target.closest('[data-pick-del]');
    if(del){e.stopPropagation();const l=load();l.splice(parseInt(del.dataset.pickDel),1);save(l);renderPickList();}
  });
  document.addEventListener('keydown',e=>{
    if(curPage==='picker'&&e.key==='Enter'&&!document.getElementById('pick-inp')?.matches(':focus'))pickName();
  });

  window._sakuPageInit['picker']=renderPickList;
  PAGE_LABELS['picker']='▌ NAME PICKER';
  COMMANDS['saku-picker']={desc:'สุ่มชื่อ · Random Name Picker'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-picker'){goTo('picker');setTimeout(renderPickList,200);return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════
// TODO LIST — saku-todo
// ═══════════════════════════════════════════════════════
(function(){
  const KEY='saku_todos';
  function load(){try{return JSON.parse(localStorage.getItem(KEY)||'[]');}catch{return[];}}
  function save(d){localStorage.setItem(KEY,JSON.stringify(d));}

  if(!$('page-todo')){
    const pg=document.createElement('div');
    pg.id='page-todo';pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ TO-DO LIST</div>
      <div style="display:flex;gap:6px;margin-bottom:8px;">
        <input id="todo-inp" class="mus-url-input" placeholder="เพิ่มสิ่งที่ต้องทำ..." style="flex:1;"/>
        <button id="todo-add" class="sbtn" style="font-size:10px;padding:3px 8px;">ADD</button>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <span id="todo-stats" style="font-size:9px;color:var(--gd);letter-spacing:2px;"></span>
        <span id="todo-clear-done" style="font-size:9px;color:var(--gd);cursor:pointer;opacity:.5;">CLEAR DONE</span>
      </div>
      <div id="todo-list" style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:5px;"></div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  function renderTodos(){
    const list=document.getElementById('todo-list'); if(!list)return;
    const todos=load();
    const done=todos.filter(t=>t.done).length;
    const stats=document.getElementById('todo-stats');
    if(stats)stats.textContent=`${done}/${todos.length} เสร็จแล้ว`;
    list.innerHTML='';
    if(!todos.length){list.innerHTML='<div style="font-size:11px;color:var(--gd);opacity:.4;letter-spacing:2px;">ว่างงาน! 🎉</div>';return;}
    todos.forEach((t,i)=>{
      const d=document.createElement('div');
      d.style.cssText=`display:flex;align-items:center;gap:8px;padding:7px 10px;
        background:rgba(0,0,0,.2);border:1px solid ${t.done?'var(--gd)':'var(--gm)'};
        border-radius:5px;opacity:${t.done?.6:1};transition:all .2s;`;
      d.innerHTML=`
        <div data-todo-toggle="${i}" style="width:18px;height:18px;border-radius:4px;border:1.5px solid ${t.done?'var(--g)':'var(--gd)'};
          background:${t.done?'rgba(var(--gr),var(--gg),var(--gb),.2)':'transparent'};
          cursor:pointer;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:10px;">
          ${t.done?'✓':''}
        </div>
        <div style="flex:1;font-size:11px;color:${t.done?'var(--gd)':'rgba(255,255,255,.8)'};
          text-decoration:${t.done?'line-through':'none'};">${t.text}</div>
        <span data-todo-del="${i}" style="font-size:10px;color:var(--gd);cursor:pointer;opacity:.4;padding:2px 4px;">✕</span>`;
      list.appendChild(d);
    });
    list.querySelectorAll('[data-todo-toggle]').forEach(btn=>{
      btn.onclick=e=>{e.stopPropagation();const t=load();t[parseInt(btn.dataset.todoToggle)].done=!t[parseInt(btn.dataset.todoToggle)].done;save(t);renderTodos();if(!t[parseInt(btn.dataset.todoToggle)].done)beep(1);};
    });
    list.querySelectorAll('[data-todo-del]').forEach(btn=>{
      btn.onclick=e=>{e.stopPropagation();const t=load();t.splice(parseInt(btn.dataset.todoDel),1);save(t);renderTodos();};
    });
  }

  document.addEventListener('click',e=>{
    if(e.target.closest('#todo-add')){
      e.stopPropagation();
      const inp=document.getElementById('todo-inp');
      const text=(inp?.value||'').trim(); if(!text)return;
      const t=load(); t.push({text,done:false});
      save(t); inp.value=''; renderTodos();
    }
    if(e.target.closest('#todo-clear-done')){
      e.stopPropagation();
      const t=load().filter(i=>!i.done); save(t); renderTodos();
    }
  });

  window._sakuPageInit['todo']=renderTodos;
  PAGE_LABELS['todo']='▌ TO-DO LIST';
  COMMANDS['saku-todo']={desc:'รายการสิ่งที่ต้องทำ · To-Do List'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-todo'){goTo('todo');setTimeout(renderTodos,200);return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// COUNTDOWN TO DATE — saku-countdown
// ═══════════════════════════════════════════════════════
(function(){
  const KEY='saku_countdowns';
  function load(){try{return JSON.parse(localStorage.getItem(KEY)||'[]');}catch{return[];}}
  function save(d){localStorage.setItem(KEY,JSON.stringify(d));}

  if(!$('page-countdown')){
    const pg=document.createElement('div');
    pg.id='page-countdown';pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ COUNTDOWN</div>
      <div style="display:flex;gap:6px;margin-bottom:4px;flex-wrap:wrap;">
        <input id="cd-label" class="mus-url-input" placeholder="ชื่อเหตุการณ์..." style="flex:2;min-width:100px;"/>
        <input type="date" id="cd-date" style="flex:2;min-width:100px;background:rgba(0,0,0,.3);border:1px solid var(--gd);border-radius:4px;color:var(--g);font-family:var(--f2);font-size:11px;padding:4px 6px;outline:none;"/>
        <button id="cd-add" class="sbtn" style="font-size:10px;padding:3px 8px;">ADD</button>
      </div>
      <div id="cd-list" style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:8px;margin-top:8px;"></div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  function renderCountdowns(){
    const list=document.getElementById('cd-list'); if(!list)return;
    const items=load().map(i=>{
      const target=new Date(i.date); const now=getNow();
      const diff=target-now; const past=diff<0;
      const abs=Math.abs(diff);
      const d=Math.floor(abs/86400000), h=Math.floor((abs%86400000)/3600000);
      const m=Math.floor((abs%3600000)/60000);
      return{...i,d,h,m,past,total:Math.floor(abs/86400000)};
    }).sort((a,b)=>a.total-b.total);
    list.innerHTML='';
    if(!items.length){list.innerHTML='<div style="font-size:11px;color:var(--gd);opacity:.4;letter-spacing:2px;">ไม่มี countdown</div>';return;}
    items.forEach((item,i)=>{
      const d2=document.createElement('div');
      const col=item.past?'var(--gd)':'var(--g)';
      d2.style.cssText=`padding:10px;background:rgba(0,0,0,.2);border:1px solid ${item.past?'var(--gd)':'var(--gm)'};border-radius:6px;`;
      d2.innerHTML=`
        <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
          <span style="font-size:12px;color:${col};font-weight:bold;">${item.label||item.date}</span>
          <span data-cd-del="${i}" style="cursor:pointer;font-size:10px;color:var(--gd);opacity:.4;">✕</span>
        </div>
        <div style="display:flex;gap:8px;text-align:center;">
          ${['d','h','m'].map((u,j)=>`
            <div style="flex:1;background:rgba(0,0,0,.3);border-radius:4px;padding:4px;">
              <div style="font-size:1.4em;font-weight:bold;color:${col};text-shadow:0 0 10px ${col};">${[item.d,item.h,item.m][j]}</div>
              <div style="font-size:8px;color:var(--gd);">${['วัน','ชั่วโมง','นาที'][j]}</div>
            </div>`).join('')}
        </div>
        <div style="font-size:9px;color:var(--gd);margin-top:4px;text-align:center;">${item.past?'ผ่านไปแล้ว '+item.total+' วัน':'อีก '+item.total+' วัน · '+item.date}</div>`;
      list.appendChild(d2);
    });
    list.querySelectorAll('[data-cd-del]').forEach(btn=>{
      btn.onclick=e=>{e.stopPropagation();const it=load();it.splice(parseInt(btn.dataset.cdDel),1);save(it);renderCountdowns();};
    });
  }

  document.addEventListener('click',e=>{
    if(e.target.closest('#cd-add')){
      e.stopPropagation();
      const label=(document.getElementById('cd-label')||{}).value||'';
      const date=(document.getElementById('cd-date')||{}).value||'';
      if(!date)return;
      const it=load(); it.push({label,date});
      save(it); document.getElementById('cd-label').value='';
      renderCountdowns(); showToast('📅 '+label+' added');
    }
  });

  clearInterval(window._cdIv);
  window._cdIv=setInterval(()=>{if(curPage==='countdown')renderCountdowns();},60000);

  window._sakuPageInit['countdown']=renderCountdowns;
  PAGE_LABELS['countdown']='▌ COUNTDOWN';
  COMMANDS['saku-countdown']={desc:'นับถอยหลัง · Countdown to Date'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-countdown'){goTo('countdown');setTimeout(renderCountdowns,200);return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// BMI CALCULATOR — saku-bmi
// ═══════════════════════════════════════════════════════
(function(){
  if(!$('page-bmi')){
    const pg=document.createElement('div');
    pg.id='page-bmi';pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ BMI CALCULATOR</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">
        <div><div style="font-size:9px;color:var(--gd);letter-spacing:2px;margin-bottom:4px;">น้ำหนัก (kg)</div>
          <input id="bmi-weight" class="mus-url-input" type="number" placeholder="65" style="width:100%;box-sizing:border-box;font-size:1.4em;text-align:center;"/></div>
        <div><div style="font-size:9px;color:var(--gd);letter-spacing:2px;margin-bottom:4px;">ส่วนสูง (cm)</div>
          <input id="bmi-height" class="mus-url-input" type="number" placeholder="170" style="width:100%;box-sizing:border-box;font-size:1.4em;text-align:center;"/></div>
      </div>
      <div style="text-align:center;margin:8px 0;">
        <div id="bmi-value" style="font-size:3em;font-weight:bold;color:var(--g);text-shadow:0 0 16px var(--g);letter-spacing:3px;">--</div>
        <div id="bmi-category" style="font-size:12px;font-weight:bold;margin-top:4px;letter-spacing:3px;"></div>
      </div>
      <div style="height:8px;background:linear-gradient(to right,#44aaff,#44dd88,#ffdd44,#ff8844,#ff4444);border-radius:4px;margin-bottom:4px;position:relative;">
        <div id="bmi-marker" style="position:absolute;top:-4px;width:4px;height:16px;background:#fff;border-radius:2px;transform:translateX(-50%);transition:left .5s ease;"></div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:8px;color:var(--gd);margin-bottom:12px;">
        <span>16</span><span>18.5</span><span>25</span><span>30</span><span>40+</span>
      </div>
      <div id="bmi-advice" style="font-size:10px;color:var(--gd);text-align:center;padding:8px;background:rgba(0,0,0,.2);border:1px solid var(--gd);border-radius:5px;min-height:30px;line-height:1.5;"></div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  function calcBMI(){
    const w=parseFloat((document.getElementById('bmi-weight')||{}).value||0);
    const h=parseFloat((document.getElementById('bmi-height')||{}).value||0)/100;
    if(!w||!h)return;
    const bmi=w/(h*h);
    const el=document.getElementById('bmi-value');
    const cat=document.getElementById('bmi-category');
    const adv=document.getElementById('bmi-advice');
    const marker=document.getElementById('bmi-marker');
    let category,color,advice;
    if(bmi<16){category='Severely Underweight';color='#44aaff';advice='น้ำหนักน้อยมาก ควรปรึกษาแพทย์';}
    else if(bmi<18.5){category='Underweight';color='#66bbff';advice='น้ำหนักน้อยกว่าเกณฑ์ ควรเพิ่มการรับแคลอรี่';}
    else if(bmi<25){category='Normal ✓';color='#44dd88';advice='น้ำหนักปกติ ดูแลรักษาไว้นะครับ!';}
    else if(bmi<30){category='Overweight';color='#ffdd44';advice='น้ำหนักเกินเล็กน้อย ออกกำลังกายสม่ำเสมอ';}
    else if(bmi<35){category='Obese Class I';color='#ff8844';advice='อ้วนระดับ 1 ควรปรึกษาแพทย์และควบคุมอาหาร';}
    else{category='Obese Class II+';color='#ff4444';advice='อ้วนมาก ควรปรึกษาแพทย์โดยด่วน';}
    if(el){el.textContent=bmi.toFixed(1);el.style.color=color;el.style.textShadow=`0 0 16px ${color}`;}
    if(cat){cat.textContent=category;cat.style.color=color;}
    if(adv)adv.textContent=advice;
    const pct=Math.max(0,Math.min(100,(bmi-16)/24*100));
    if(marker)marker.style.left=pct+'%';
  }

  document.addEventListener('input',e=>{if(e.target.closest('#bmi-weight')||e.target.closest('#bmi-height'))calcBMI();});
  PAGE_LABELS['bmi']='▌ BMI CALCULATOR';
  COMMANDS['saku-bmi']={desc:'คำนวณ BMI · Body Mass Index'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-bmi'){goTo('bmi');return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();

// ═══════════════════════════════════════════════════════
// PASSWORD GENERATOR — saku-password
// ═══════════════════════════════════════════════════════
(function(){
  if(!$('page-password')){
    const pg=document.createElement('div');
    pg.id='page-password';pg.className='page hidden';
    pg.innerHTML=`
      <div class="view-label">▌ PASSWORD GEN</div>
      <div style="margin-bottom:8px;">
        <div style="display:flex;justify-content:space-between;font-size:9px;color:var(--gd);letter-spacing:2px;margin-bottom:4px;">
          <span>ความยาว</span><span id="pw-len-label">16</span>
        </div>
        <input type="range" id="pw-len" min="8" max="64" value="16" style="width:100%;accent-color:var(--g);"/>
      </div>
      <div style="display:flex;flex-direction:column;gap:5px;margin-bottom:10px;" id="pw-opts">
        <label style="display:flex;align-items:center;gap:8px;font-size:11px;cursor:pointer;">
          <input type="checkbox" id="pw-upper" checked style="accent-color:var(--g);"/> ตัวพิมพ์ใหญ่ ABC
        </label>
        <label style="display:flex;align-items:center;gap:8px;font-size:11px;cursor:pointer;">
          <input type="checkbox" id="pw-lower" checked style="accent-color:var(--g);"/> ตัวพิมพ์เล็ก abc
        </label>
        <label style="display:flex;align-items:center;gap:8px;font-size:11px;cursor:pointer;">
          <input type="checkbox" id="pw-num" checked style="accent-color:var(--g);"/> ตัวเลข 0-9
        </label>
        <label style="display:flex;align-items:center;gap:8px;font-size:11px;cursor:pointer;">
          <input type="checkbox" id="pw-sym" style="accent-color:var(--g);"/> อักขระพิเศษ !@#$
        </label>
      </div>
      <div id="pw-result" style="background:rgba(0,0,0,.3);border:1px solid var(--gd);border-radius:4px;padding:8px;font-family:var(--f2);font-size:12px;color:var(--g);word-break:break-all;min-height:40px;letter-spacing:2px;text-align:center;cursor:pointer;" title="กดเพื่อ copy"></div>
      <div id="pw-strength" style="text-align:center;font-size:10px;margin-top:4px;letter-spacing:2px;"></div>
      <div style="display:flex;gap:6px;margin-top:8px;">
        <button id="pw-gen" class="sbtn" style="flex:1;font-size:12px;letter-spacing:3px;">GENERATE</button>
        <button id="pw-copy" class="sbtn" style="font-size:10px;padding:3px 10px;">COPY</button>
      </div>
      <div id="pw-history" style="margin-top:8px;display:flex;flex-direction:column;gap:3px;flex:1;overflow-y:auto;"></div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>`;
    document.getElementById('pages').appendChild(pg);
  }

  let pwHistory=[];

  function genPassword(){
    const len=parseInt((document.getElementById('pw-len')||{}).value||16);
    const upper=document.getElementById('pw-upper')?.checked;
    const lower=document.getElementById('pw-lower')?.checked;
    const num=document.getElementById('pw-num')?.checked;
    const sym=document.getElementById('pw-sym')?.checked;
    let chars='';
    if(upper)chars+='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if(lower)chars+='abcdefghijklmnopqrstuvwxyz';
    if(num)chars+='0123456789';
    if(sym)chars+='!@#$%^&*()-_=+[]{}|;:,.<>?';
    if(!chars)chars='abcdefghijklmnopqrstuvwxyz0123456789';
    let pw='';
    const arr=new Uint8Array(len);
    crypto.getRandomValues(arr);
    arr.forEach(b=>pw+=chars[b%chars.length]);
    const el=document.getElementById('pw-result');
    if(el)el.textContent=pw;
    // strength
    let score=0;
    if(pw.length>=12)score++;if(pw.length>=20)score++;
    if(/[A-Z]/.test(pw))score++;if(/[a-z]/.test(pw))score++;
    if(/[0-9]/.test(pw))score++;if(/[^A-Za-z0-9]/.test(pw))score++;
    const levels=[{t:'WEAK',c:'#ff4444'},{t:'FAIR',c:'#ff8844'},{t:'GOOD',c:'#ffdd44'},{t:'STRONG',c:'#44dd88'},{t:'VERY STRONG',c:'#44ffaa'}];
    const lvl=levels[Math.min(4,Math.floor(score*4/6))];
    const st=document.getElementById('pw-strength');
    if(st){st.textContent=lvl.t;st.style.color=lvl.c;}
    pwHistory.unshift(pw); if(pwHistory.length>5)pwHistory.pop();
    const hist=document.getElementById('pw-history');
    if(hist){hist.innerHTML='';pwHistory.slice(1).forEach(p=>{const d=document.createElement('div');d.style.cssText='font-size:9px;color:var(--gd);opacity:.5;font-family:var(--f2);cursor:pointer;padding:2px 4px;border-radius:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';d.textContent=p;d.onclick=()=>{navigator.clipboard?.writeText(p);showToast('Copied!')};hist.appendChild(d);});}
    return pw;
  }

  document.addEventListener('click',e=>{
    if(e.target.closest('#pw-gen')){e.stopPropagation();genPassword();}
    if(e.target.closest('#pw-copy')||e.target.closest('#pw-result')){
      e.stopPropagation();
      const pw=(document.getElementById('pw-result')||{}).textContent||'';
      if(pw){navigator.clipboard?.writeText(pw);showToast('🔑 Copied!');}
    }
  });
  document.addEventListener('input',e=>{
    if(e.target.closest('#pw-len')){const l=document.getElementById('pw-len-label');if(l)l.textContent=e.target.value;}
  });

  window._sakuPageInit['password']=genPassword;
  PAGE_LABELS['password']='▌ PASSWORD GEN';
  COMMANDS['saku-password']={desc:'สร้างรหัสผ่าน · Password Generator'};
  const orig=window._sakuRunCommand;
  window._sakuRunCommand=function(cmd){
    if(cmd==='saku-password'){goTo('password');setTimeout(genPassword,200);return;}
    if(orig)orig(cmd);else runCommand(cmd);
  };
})();



// ── STARTUP: apply saved config so colors/settings work from the start ──
(function(){
  try {
    if(typeof applyConfig==='function') applyConfig();
  } catch(e) { console.warn('applyConfig error:', e); }
  // auto-save cfg on any interaction
  document.addEventListener('click', ()=>{
    try { localStorage.setItem('saku_cfg', JSON.stringify(cfg)); } catch(e){}
  }, {passive:true});
})();

// ── MENU SEARCH — filter items as you type
(function(){
  function filterMenu(q){
    document.querySelectorAll('.mitem').forEach(item=>{
      const text=item.textContent.toLowerCase();
      item.style.display=(!q||text.includes(q))?'':'none';
    });
    document.querySelectorAll('.menu-cat-label').forEach(lbl=>{
      lbl.style.display=q?'none':'';
    });
  }
  function clearSearch(){
    const s=document.getElementById('menu-search');
    const w=s&&s.closest('.menu-search-wrap');
    if(s){s.value='';if(w)w.classList.remove('has-text');filterMenu('');}
  }
  document.addEventListener('input',function(e){
    const inp=e.target.closest('#menu-search');
    if(!inp)return;
    const q=inp.value.toLowerCase().trim();
    const wrap=inp.closest('.menu-search-wrap');
    if(wrap) wrap.classList.toggle('has-text',q.length>0);
    filterMenu(q);
  });
  document.addEventListener('click',function(e){
    if(e.target.closest('#menu-search-clear')){e.stopPropagation();clearSearch();return;}
    if(e.target.closest('[data-go="menu"]')){setTimeout(clearSearch,200);}
  });
})();

// ═══════════════════════════════════════════════════════
// MUSIC PLAYER — drag-drop MP3 & playback
// ═══════════════════════════════════════════════════════
(function(){
  let audioCtx = null, audioSource = null, gainNode = null, currentAudio = null;

  // Create music player page
  const musicPageHTML = `
    <div class="page hidden" id="page-music">
      <div class="view-label">♫ MUSIC PLAYER</div>
      <div id="music-drop-zone" style="border:2px dashed var(--gd);border-radius:8px;padding:20px;text-align:center;margin:10px 0;cursor:pointer;background:rgba(0,0,0,.2);transition:all .3s;">
        <div style="font-size:24px;margin-bottom:8px;">🎵</div>
        <div style="font-size:12px;color:var(--g);margin-bottom:4px;">Drag MP3 here</div>
        <div style="font-size:9px;color:var(--gd);opacity:.7;">or click to select</div>
        <input id="music-file-input" type="file" accept="audio/mp3,audio/*" style="display:none;"/>
      </div>
      <div id="music-info" style="display:none;padding:10px;background:rgba(0,0,0,.2);border:1px solid var(--gd);border-radius:6px;margin:8px 0;">
        <div id="music-filename" style="font-size:11px;color:var(--g);margin-bottom:4px;word-break:break-all;">-</div>
        <div id="music-duration" style="font-size:10px;color:var(--gd);">0:00</div>
      </div>
      <div id="music-controls" style="display:none;margin:8px 0;">
        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <button id="music-play" class="sbtn" style="flex:1;font-size:12px;">▶ PLAY</button>
          <button id="music-pause" class="sbtn" style="flex:1;font-size:12px;display:none;">⏸ PAUSE</button>
          <button id="music-stop" class="sbtn" style="flex:1;font-size:12px;">■ STOP</button>
        </div>
        <div style="margin-bottom:8px;">
          <div style="font-size:9px;color:var(--gd);margin-bottom:4px;">Volume</div>
          <input id="music-volume" type="range" min="0" max="100" value="70" style="width:100%;accent-color:var(--g);"/>
        </div>
        <div style="height:6px;background:rgba(0,0,0,.3);border-radius:3px;overflow:hidden;margin-bottom:8px;">
          <div id="music-progress" style="height:100%;width:0%;background:var(--g);transition:width .1s;"></div>
        </div>
        <div id="music-time" style="text-align:center;font-size:10px;color:var(--gd);">0:00 / 0:00</div>
      </div>
      <div class="sbtn back" data-go="menu">◄ MENU</div>
    </div>
  `;

  // Insert page into DOM
  if(!$('page-music')) {
    const pg = document.createElement('div');
    pg.innerHTML = musicPageHTML;
    document.getElementById('pages').appendChild(pg.firstElementChild);
  }

  const dropZone = $('music-drop-zone');
  const fileInput = $('music-file-input');
  const playBtn = $('music-play');
  const pauseBtn = $('music-pause');
  const stopBtn = $('music-stop');
  const volumeSlider = $('music-volume');
  const infoDiv = $('music-info');
  const controlsDiv = $('music-controls');

  function formatTime(sec) {
    if(isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function loadAudioFile(file) {
    if(!file || !file.type.includes('audio')) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      const arrayBuffer = e.target.result;
      if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      
      audioCtx.decodeAudioData(arrayBuffer, (buffer) => {
        currentAudio = buffer;
        const filename = $('music-filename');
        if(filename) filename.textContent = file.name;
        const duration = $('music-duration');
        if(duration) duration.textContent = formatTime(buffer.duration);
        
        infoDiv.style.display = 'block';
        controlsDiv.style.display = 'block';
        dropZone.style.borderColor = 'var(--g)';
        showToast('♫ Loaded: ' + file.name);
      });
    };
    reader.readAsArrayBuffer(file);
  }

  function playAudio() {
    if(!currentAudio) return;
    if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if(!gainNode) {
      gainNode = audioCtx.createGain();
      gainNode.connect(audioCtx.destination);
    }
    
    const source = audioCtx.createBufferSource();
    source.buffer = currentAudio;
    source.connect(gainNode);
    source.start(0);
    
    gainNode.gain.value = (volumeSlider?.value || 70) / 100;
    
    playBtn.style.display = 'none';
    pauseBtn.style.display = '';
    
    // Update progress
    const startTime = audioCtx.currentTime;
    const progressInterval = setInterval(() => {
      const elapsed = audioCtx.currentTime - startTime;
      const progress = (elapsed / currentAudio.duration) * 100;
      const progressEl = $('music-progress');
      const timeEl = $('music-time');
      if(progressEl) progressEl.style.width = Math.min(100, progress) + '%';
      if(timeEl) timeEl.textContent = formatTime(elapsed) + ' / ' + formatTime(currentAudio.duration);
      
      if(elapsed >= currentAudio.duration) {
        clearInterval(progressInterval);
        playBtn.style.display = '';
        pauseBtn.style.display = 'none';
      }
    }, 100);
  }

  function stopAudio() {
    if(audioCtx) audioCtx.close();
    audioCtx = null;
    gainNode = null;
    currentAudio = null;
    playBtn.style.display = '';
    pauseBtn.style.display = 'none';
    const progressEl = $('music-progress');
    if(progressEl) progressEl.style.width = '0%';
    const timeEl = $('music-time');
    if(timeEl) timeEl.textContent = '0:00 / 0:00';
  }

  // Drag-drop handlers
  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.style.background = 'rgba(var(--gr),var(--gg),var(--gb),.1)';
  });
  dropZone.addEventListener('dragleave', () => {
    dropZone.style.background = 'rgba(0,0,0,.2)';
  });
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.style.background = 'rgba(0,0,0,.2)';
    const files = e.dataTransfer.files;
    if(files.length > 0) loadAudioFile(files[0]);
  });
  dropZone.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', (e) => {
    if(e.target.files.length > 0) loadAudioFile(e.target.files[0]);
  });

  // Buttons
  playBtn.addEventListener('click', (e) => { e.stopPropagation(); playAudio(); });
  pauseBtn.addEventListener('click', (e) => { e.stopPropagation(); stopAudio(); });
  stopBtn.addEventListener('click', (e) => { e.stopPropagation(); stopAudio(); });
  volumeSlider.addEventListener('input', (e) => {
    if(gainNode) gainNode.gain.value = e.target.value / 100;
  });

  PAGE_LABELS['music'] = '♫ MUSIC PLAYER';
  COMMANDS['saku-music'] = {desc: 'Player เพลง MP3 · Music Player'};
  const orig = window._sakuRunCommand;
  window._sakuRunCommand = function(cmd){
    if(cmd === 'saku-music'){ goTo('music'); return; }
    if(orig) orig(cmd); else runCommand(cmd);
  };
})();