const $=id=>document.getElementById(id);
const mount=$('site');
onefile=document.documentElement.hasAttribute('data-single');
offline=location.protocol==='file:';
document.documentElement.classList.toggle('sprite-mask',!offline||onefile);

const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
const reduced=new EventTarget();
let motionChoice;
try{motionChoice=sessionStorage.getItem('zy-motion')}catch{}
function renderMotion(){
 document.documentElement.dataset.motion=reduced.matches?'off':'on';
 const button=document.querySelector('.motion');
 if(!button)return;
 button.title=reduced.matches?t('Enable animations','开启动画'):t('Pause animations','暂停动画');
 button.setAttribute('aria-label',button.title);
 button.innerHTML=icon(reduced.matches?'play':'pause');
}
function updateMotion(){
 reduced.matches=motionChoice?motionChoice==='off':motionPreference.matches;
 renderMotion();
 reduced.dispatchEvent(new Event('change'));
}
motionPreference.addEventListener('change',updateMotion);
updateMotion();
// Keep shared head assets anchored to the entry document after pushState.
if(!onefile){
 const favicon=document.querySelector('link[rel="icon"]');
 favicon.setAttribute('href',favicon.href);
}
// On file: URLs Chromium may require a full document navigation. Preserve the
// previous dock position for that one transition, as on the single-page preview.
let entryDock;
if(offline&&!onefile)try{
 const transfer=JSON.parse(sessionStorage.getItem('zy-dock')||'null');
 sessionStorage.removeItem('zy-dock');
 if(transfer?.url===location.href&&Date.now()-transfer.at<10000)entryDock=transfer;
}catch{}
const siteRoot=new URL(document.body.dataset.page==='home'?'./':'../',location.href);
let viewScope,watchPapers;
function moveRail(el,target,from){
 if(!target)return;
 let rail=el.querySelector('.rail');
 const place=(x,w)=>{rail.style.setProperty('--rx',x+'px');rail.style.setProperty('--rw',w+'px')};
 if(!rail){
   rail=document.createElement('span');rail.className='rail';rail.ariaHidden='true';el.append(rail);
   if(from){place(...from);rail.getBoundingClientRect()}
 }
 place(target.offsetLeft,target.offsetWidth);
}
function resetRail(el){moveRail(el,el.querySelector('[aria-current],[aria-pressed="true"]'))}
function prepareRails(){
 for(const el of document.querySelectorAll('.tabs')){
  const on=el.querySelector('[aria-current],[aria-pressed="true"]');
  moveRail(el,on);
  el.onpointerover=e=>{const a=e.target.closest('a,button');if(a&&e.pointerType!=='touch')moveRail(el,a)};
  el.onpointerleave=()=>resetRail(el);
  el.onfocusin=e=>moveRail(el,e.target);
  el.onfocusout=()=>resetRail(el);
 }
}
function positionRails(){
 document.querySelectorAll('.tabs').forEach(resetRail);
 const nav=$('menu');
 if(nav)nav.style.setProperty('--active-y',nav.querySelector('[aria-current]').offsetTop+'px');
}
function mountDock(prev,signal){
 if(entryDock){prev=entryDock;entryDock=null}
 const nav=$('menu'),active=nav.querySelector('[aria-current]'),marker=nav.querySelector('.marker');
 const y=active.offsetTop;
 const bar=nav.closest('.mast');
 nav.style.setProperty('--active-y',y+'px');
 nav.style.setProperty('--hover-y',y+'px');
 if(!prev){
  bar.classList.add('enter');
  setTimeout(()=>bar.classList.remove('enter'),900);
 }
 const track=a=>{
  if(!a)return;
  nav.style.setProperty('--hover-y',a.offsetTop+'px');
  nav.classList.toggle('tracking',a!==active);
 };
 nav.addEventListener('pointerover',e=>track(e.target.closest('a')),{signal});
 nav.addEventListener('pointerleave',()=>track(active),{signal});
 nav.addEventListener('focusin',e=>track(e.target.closest('a')),{signal});
 nav.addEventListener('focusout',()=>track(active),{signal});
 nav.addEventListener('keydown',e=>{
  const links=Array.from(nav.querySelectorAll('a')),i=links.indexOf(e.target);
  const to={ArrowDown:(i+1)%links.length,ArrowUp:(i+links.length-1)%links.length,Home:0,End:links.length-1};
  if(Object.hasOwn(to,e.key)){e.preventDefault();links[to[e.key]].focus()}
 },{signal});
 if(!prev||reduced.matches||!marker.animate)return;
 const from=prev.y,delta=y-from,dir=Math.sign(delta);
 if(!delta)return;
 const shift=n=>`translateY(${n}px)`;
 marker.animate([{transform:shift(from)},{transform:shift(from+delta*.47)+' scale(.94,1.32)',offset:.39},{transform:shift(y+dir*5)+' scale(1.02,.92)',offset:.77},{transform:shift(y)}],{duration:510,easing:'cubic-bezier(.25,.62,.2,1)'});
 active.querySelector('svg').animate([{transform:'scale(.68) rotate(-25deg)'},{transform:'scale(1.28) rotate(9deg)'},{transform:'scale(1) rotate(0)'}],{duration:470,easing:'ease-out'});
 active.animate([{color:'var(--body)'},{color:'var(--solid-ink)'}],{duration:310});
 if(prev.page!==page){
  $('main').style.setProperty('--shift',dir*22+'px');
  $('main').classList.add('switching');
 }
}
function mountFireworks(signal){
 const triggers=document.querySelectorAll('.spark');
 if(!triggers.length)return;
 const tasks=new Set();
 const later=(fn,delay)=>{const handle=setTimeout(()=>{tasks.delete(handle);fn()},delay);tasks.add(handle)};
 const effects=new Map();
 function burst(button){
  if(reduced.matches||signal.aborted||document.hidden)return;
  const canvas=button.querySelector('canvas'),ctx=canvas.getContext('2d');
  if(!ctx)return;
  const theme=getComputedStyle(button);
  const colors=[1,2,3,4].map(i=>theme.getPropertyValue('--burst'+i).trim());
  const start=performance.now(),a=Math.random()*Math.PI;
  const bits=Array.from({length:fireworks.sparks},(_,i)=>{
   const angle=a+2*Math.PI*(i+Math.random()*.6)/fireworks.sparks;
   const r=26+Math.random()*35;
   return {vx:r*Math.cos(angle),vy:r*Math.sin(angle),color:colors[i%colors.length],delay:Math.random()*.09};
  });
  cancelAnimationFrame(effects.get(button));
  const draw=now=>{
   if(signal.aborted)return;
   const u=(now-start)/1300;
   ctx.clearRect(0,0,160,160);ctx.lineCap='round';
   if(u>=1||reduced.matches){effects.delete(button);return}
   if(u<.23){
    const y=80+62*(1-u/.23)**2;
    ctx.globalAlpha=.87;ctx.strokeStyle=colors[0];ctx.lineWidth=4;
    ctx.beginPath();ctx.moveTo(80,y);ctx.lineTo(80,y+16);ctx.stroke();
   }else{
    for(const p of bits){
     const t=(u-.23-p.delay)/.68;
     if(t<0||t>1)continue;
     const f=1-(1-t)**3,g=Math.max(0,f-.25*(1-t));
     ctx.strokeStyle=p.color;ctx.globalAlpha=Math.min(1,2.2*(1-t));ctx.lineWidth=1.5+2.7*(1-t);
     ctx.beginPath();ctx.moveTo(80+p.vx*g,80+p.vy*g+19*t*t);
     ctx.lineTo(80+p.vx*f,80+p.vy*f+21*t*t);ctx.stroke();
    }
   }
   effects.set(button,requestAnimationFrame(draw));
  };
  effects.set(button,requestAnimationFrame(draw));
 }
 const onScreen=new Set();
 function cascade(){
  if(!reduced.matches&&!document.hidden){
   for(const b of onScreen)later(()=>{if(onScreen.has(b))burst(b)},Number(b.dataset.spark)*fireworks.stagger);
  }
  if(fireworks.repeat>0)later(cascade,fireworks.repeat);
 }
 const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{
  for(const item of entries){
   const b=item.target;
   if(item.isIntersecting){
    onScreen.add(b);later(()=>{if(onScreen.has(b))burst(b)},260+Number(b.dataset.spark)*fireworks.stagger);
   }else onScreen.delete(b);
  }
 }):null;
 for(const b of triggers){
  if(observer)observer.observe(b);else onScreen.add(b);
  const row=b.closest('li');
  row.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')burst(b)},{signal});
  row.addEventListener('click',()=>burst(b),{signal});
  b.addEventListener('focus',()=>burst(b),{signal});
 }
 reduced.addEventListener('change',()=>{if(!reduced.matches)for(const b of onScreen)later(()=>burst(b),Number(b.dataset.spark)*fireworks.stagger)},{signal});
 if(!observer)cascade();else if(fireworks.repeat>0)later(cascade,fireworks.repeat);
 signal.addEventListener('abort',()=>{
  observer?.disconnect();tasks.forEach(h=>clearTimeout(h));effects.forEach(id=>cancelAnimationFrame(id));
 },{once:true});
}
window.addEventListener('resize',positionRails);
function observePapers(){
 watchPapers?.disconnect();
 if(reduced.matches||!('IntersectionObserver' in window))return;
 watchPapers=new IntersectionObserver(items=>{
  for(const item of items)if(item.isIntersecting){item.target.classList.add('seen');watchPapers.unobserve(item.target)}
 });
 document.querySelectorAll('.paper').forEach(p=>watchPapers.observe(p));
}
function localRoute(a){
 const href=a.getAttribute('href');
 if(!href||a.target||a.hasAttribute('download'))return;
 if(onefile)return href.startsWith('#')&&Object.hasOwn(pages,href.slice(1).split('?')[0]);
 return !href.startsWith('#')&&a.href.startsWith(siteRoot.href)&&!!pathKey(new URL(a.href));
}
function pathKey(u){
 const dir=u.pathname.slice(siteRoot.pathname.length).replace(/index\.html$/,'').replace(/\/$/,'')||'home';
 return Object.hasOwn(pages,dir)?dir:null;
}
function jumpToAnchor(){
 const hash=onefile?'':location.hash.slice(1);
 const alias={decision:'xcurve',curves:'xcurve'};
 const target=hash||query.get('topic');
 const section=$(Object.hasOwn(alias,target)?alias[target]:target);
 if(section&&$('main').contains(section))section.scrollIntoView({block:'start'});
}

function readRoute(){
 let key=onefile?'home':pathKey(location)||document.body.dataset.page;
 let terms=location.search;
 if(onefile){
  const parts=location.hash.slice(1).split('?');
  if(Object.hasOwn(pages,parts[0])) key=parts[0];
  terms=parts[1]||'';
 }
 page=key;document.body.dataset.page=page;root=page==='home'||onefile?'./':'../';
 query=new URLSearchParams(terms);
 z=query.get('lang')==='zh';
 light=query.get('theme')!=='dark';
}
let courseObserver;
function showBackToTop(){
 const button=document.querySelector('.back-top');
 if(button)button.hidden=scrollY<Math.max(innerHeight*.55,440);
}
window.addEventListener('scroll',showBackToTop,{passive:true});
function mountView(last){
 showBackToTop();renderMotion();
 viewScope?.abort();viewScope=new AbortController();
 mountDock(last,viewScope.signal);prepareRails();observePapers();mountFireworks(viewScope.signal);
 document.fonts.ready.then(positionRails);
 if(page==='research')mountResearch(viewScope.signal);
 applyTheme();
 document.documentElement.classList.toggle('course-ready',page==='teaching');
 document.body.classList.toggle('teaching-page',page==='teaching');
 document.documentElement.classList.remove('hero-offscreen');
 if(courseObserver)courseObserver.disconnect();
 if(page!=='teaching')return;
 mountCourseMap(viewScope.signal);
 const cards=document.querySelectorAll('.course-card,.course-hero');
 if(!('IntersectionObserver' in window)){cards.forEach(c=>c.classList.add('art-in-view'));return}
 courseObserver=new IntersectionObserver(changes=>{
  for(const item of changes){
   if(item.target.classList.contains('course-hero'))document.documentElement.classList.toggle('hero-offscreen',!item.isIntersecting);
   else item.target.classList.toggle('art-in-view',item.isIntersecting);
  }
 },{rootMargin:'120px 0px',threshold:0});
 cards.forEach(c=>courseObserver.observe(c));
}
function switchGoal(selected){
 document.querySelectorAll('.goal-tablist button').forEach(btn=>{
  const on=btn===selected, panel=$(btn.getAttribute('aria-controls'));
  btn.setAttribute('aria-selected',String(on));btn.tabIndex=on?0:-1;
  panel.dataset.active=String(on);panel.setAttribute('aria-hidden',String(!on));panel.inert=!on;
 });
}
function applyTheme(){
 document.documentElement.setAttribute('data-theme',light?'light':'dark');
 const mark=light?'zy.svg':'zy-night.svg';
 const iconLink=document.querySelector('link[rel="icon"]');
 const src=onefile?asset(mark):new URL('assets/'+mark,siteRoot).href;
 if(iconLink.href!==src)iconLink.href=src;
 document.querySelector('meta[name="theme-color"]').content=light?'#faf9ff':'#242323';
}
function changeMode(){
 light=!light;
 if(light)query.delete('theme');else query.set('theme','dark');
 syncURL();
 applyTheme();
 document.querySelectorAll('#site a[href]').forEach(a=>{
   const h=a.getAttribute('href');
   if(!localRoute(a))return;
   const [base,qs]=h.split('?'),args=new URLSearchParams(qs||'');
   if(light)args.delete('theme');else args.set('theme','dark');
   a.setAttribute('href',base+(args.size?'?'+args:''));
 });
}
function refresh(){
 document.documentElement.lang=z?'zh-CN':'en';
 document.title=(page==='home'?'':t(...meta[page])+' · ')+t('Zhiyong Yang | 杨智勇 · UCAS','杨智勇 | Zhiyong Yang · 中国科学院大学');
 const nav=$('menu'),prev=nav?.querySelector('[aria-current]');
 const origin=viewScope&&prev?{y:prev.offsetTop,page:prev.dataset.nav}:null;
 mount.innerHTML=render();mountView(origin);
}
function syncURL(push=false){
 let q=query.toString();
 let dest=(onefile?'#'+page:location.pathname)+(q?'?'+q:'')+(onefile?'':location.hash);
 try{history[push?'pushState':'replaceState'](null,'',dest)}catch{}
}
function changeFilter(key,value){
 if(value)query.set(key,value);else query.delete(key);
 query.delete('p');
 syncURL();
 if(key==='type')document.querySelectorAll('[data-type]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.type===value));
 $('results').innerHTML=results();
 positionRails();observePapers();
}
function menu(open){
 const nav=$('menu'),btn=document.querySelector('.toggle');
 nav.classList.toggle('open',open);btn.setAttribute('aria-expanded',String(open));btn.innerHTML=icon(open?'close':'menu');
}
async function copyBib(el){
 const value=PAPERS[Number(el.dataset.id)].bib;
 let ok=false;
 try{await navigator.clipboard.writeText(value);ok=true}catch{
 const range=document.createRange();range.selectNodeContents(el.nextElementSibling);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);
 try{ok=document.execCommand('copy');if(ok)sel.removeAllRanges()}catch{}
 }
 el.innerHTML=ok?icon('check')+t('Copied','已复制'):t('Select & copy','请手动复制');
 setTimeout(()=>{el.innerHTML=icon('copy')+t('Copy','复制')},2000);
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('button'),nav=$('menu');
 const box=$('lightbox');
 if(box&&(e.target===box||btn?.closest('dialog'))){box.close();return}
 if(box&&btn?.matches('[data-figure],[data-enlarge]')){
  const key=btn.dataset.figure,img=box.querySelector('img');
  const poster=btn.closest('.talk-card')?.querySelector('img');
  img.src=poster?poster.src:asset('research/'+key+'.png');
  $('fig-name').textContent=img.alt=poster?poster.alt:t(...figures[key]);
  box.showModal();return;
 }
 if(nav?.classList.contains('open')&&!e.target.closest('.toggle'))menu(false);
 const a=e.target.closest('a');
 if(a&&localRoute(a)&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.shiftKey&&e.button===0){
   // If the file origin can't change paths, use the static document normally.
   try{history.pushState(null,'',a.href)}catch{
    const current=nav.querySelector('[aria-current]');
    if(offline&&current)try{
      sessionStorage.setItem('zy-dock',JSON.stringify({at:Date.now(),url:a.href,y:current.offsetTop,page:current.dataset.nav}));
    }catch{}
    return;
   }
   e.preventDefault();navigate(true);return;
 }
 const jump=e.target.closest('[data-course-jump]');
 if(jump){e.preventDefault();const dest=jump.dataset.courseJump;
   if(!onefile){try{history.replaceState(null,'','#'+dest)}catch{}}
   $(dest).scrollIntoView({behavior:reduced.matches?'instant':'smooth'});return;
 }
 if(onefile&&e.target.closest('.skip,.course-skip-link')){e.preventDefault();$('main').scrollIntoView();return}
 if(!btn)return;
 const {action,type}=btn.dataset;
 if(action==='theme')changeMode();
 if(action==='motion'){
  motionChoice=reduced.matches?'on':'off';
  try{sessionStorage.setItem('zy-motion',motionChoice)}catch{}
  updateMotion();observePapers();
 }
 if(action==='top'){window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});document.querySelector('.brand').focus({preventScroll:true})}
 if(action==='goal')switchGoal(btn);
 if(action==='menu')menu(!nav.classList.contains('open'));
 if(action==='language'){
   z=!z;
   if(z)query.set('lang','zh');else query.delete('lang');
   syncURL();refresh();
 }
 if(action==='authors'){
  const extra=btn.previousElementSibling;extra.hidden=!extra.hidden;
  btn.setAttribute('aria-expanded',String(!extra.hidden));btn.textContent=extra.hidden?btn.dataset.expand:t('Show less','收起');
 }
 if(action==='bib'){
  const box=$(btn.getAttribute('aria-controls'));box.hidden=!box.hidden;btn.setAttribute('aria-expanded',String(!box.hidden));
 }
 if(action==='copy')copyBib(btn);
 if(action==='type')changeFilter('type',type);
 if(action==='reset'){
  query=new URLSearchParams(z?'lang=zh':'');if(!light)query.set('theme','dark');
  syncURL();document.querySelector('.archive').innerHTML=filters()+'<div id="results">'+results()+'</div>';
  prepareRails();observePapers();
 }
});
document.addEventListener('input',e=>{if(e.target.id==='q')changeFilter('q',e.target.value)});
document.addEventListener('change',e=>{if(['year','venue'].includes(e.target.id))changeFilter(e.target.id,e.target.value)});
document.addEventListener('keydown',e=>{
 if(e.target.matches?.('.goal-tablist button')&&['Home','End','ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();const tabs=[...document.querySelectorAll('.goal-tablist button')];
  const idx=e.key==='Home'?0:e.key==='End'?tabs.length-1:(tabs.indexOf(e.target)+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
  switchGoal(tabs[idx]);tabs[idx].focus();return;
 }
 if(e.key==='Escape'&&$('menu').classList.contains('open')){menu(false);document.querySelector('.toggle').focus()}});
function navigate(forward=false){
 readRoute();refresh();
 if(forward){
   window.scrollTo({top:0,behavior:'instant'});
   $('main').tabIndex=-1;$('main').focus({preventScroll:true});
 }
 jumpToAnchor();
}
window.addEventListener('popstate',()=>navigate());
readRoute();
if(z||offline||query.size||onefile||!mount.firstElementChild)refresh();else mountView();
jumpToAnchor();
