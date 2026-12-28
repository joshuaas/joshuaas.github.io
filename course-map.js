// The SVG shares the supplied figure's coordinate system. Each path follows
// the connections in the figure, including the two arrows pointing to the left.
const mapRoutes=[
 {title:'统计决策',note:'科研表格数据中，分类预测样本类别，回归预测连续数值。两者都可以从期望损失最小化出发。',
  chapters:[['foundations','01–03'],['supervised','04–05']],
  rects:[[108,350,1505,340],[2643,350,1507,340]],lines:['M1600 572H1863','M2392 572H2642']},
 {title:'神经网络',note:'从突触传递到加权求和，从神经元放电到非线性激活。图神经网络还能用来预测分子性质。',
  chapters:[['models','06–07']],rects:[[108,710,1505,480],[2643,710,1507,325],[2643,1056,1507,552]],
  lines:['M2656 880H2392','M1864 880H1614','M1600 1081Q1660 1081 1660 1130V1232Q1660 1292 1720 1292H1810','M2446 1292C2540 1292 2530 1259 2589 1259H2642','M2446 1456C2540 1456 2530 1490 2589 1490H2642']},
 {title:'模型集成',note:'多个模型如何互补？Bagging 通过重采样和平均降低方差，Boosting 则逐步拟合前面模型留下的误差。',
  chapters:[['strategies','08–09']],rects:[[108,1207,1505,395]],lines:['M1600 1440H1808']},
 {title:'扩散生成',note:'非平衡热力学启发了扩散模型的加噪与逆向生成过程，流体力学则提供了从连续性方程理解概率流的视角。',
  chapters:[['unsupervised','10–11']],rects:[[108,1624,1505,393],[2643,1632,1507,385]],lines:['M2656 1922H2392','M1864 1922H1614']},
 {title:'科研智能体',note:'大模型拆解任务、调用工具，再依据反馈调整方案，帮助研究者从提出假设走向实验推演与机理发现。',
  chapters:[['agents','12']],rects:[[108,2030,1505,323],[2643,2030,1507,323]],lines:['M1600 2208H1864','M2392 2208H2642']}
];
function mapCaption(i){
 const route=mapRoutes[i];
 const links=route.chapters.map(([key,range])=>`<a href="#curriculum-card-${key}" data-course-jump="curriculum-card-${key}">第 ${range} 章${icon('down')}</a>`).join('');
 return `<p>${route.note}</p><div>${links}</div>`;
}
function courseMap(){
 const buttons=mapRoutes.map((r,i)=>`<button type="button" data-route="${i}" aria-pressed="${!i}" aria-controls="map-note"><span>0${i+1}</span>${r.title}</button>`).join('');
 const lines=mapRoutes.map((route,i)=>`<g data-lane="${i}" class="${i?'':'is-current'}">
  ${route.rects.map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="52" pathLength="100"/>`).join('')}
  ${route.lines.map((path,n)=>`<path d="${path}" pathLength="100" style="--wait:${n*.37}s"/>`).join('')}
 </g>`).join('');
 return `<section class="section-space shell" id="mindmap" aria-labelledby="map-title">
  <div class="course-heading"><h2 id="map-title">${icon('branch')}课程思维导图</h2>
  <div class="map-actions"><button type="button" data-map-play>${icon('pause')}暂停</button><button type="button" data-map-open>${icon('expand')}放大原图</button></div></div>
  <figure class="course-card map-card">
   <button class="map-canvas" type="button" data-map-open aria-label="放大查看科学研究中的机器学习方法课程思维导图" aria-haspopup="dialog">
    <img src="${asset('course-map.webp')}" alt="科学问题与学习任务的双向联系，涵盖统计决策、神经网络、模型集成、扩散生成和科研智能体" width="3200" height="1800" loading="eager" decoding="async">
    <span class="map-status" role="status" hidden></span>
    <svg class="map-lanes" viewBox="0 0 4256 2394" aria-hidden="true" fill="none">
     <defs>
      <filter id="map-day" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%"><feColorMatrix values=".1 .9 0 0 0 .58 .42 0 0 0 -.13 .13 1 0 0 0 0 0 1 0"/></filter>
      <filter id="map-night" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%"><feColorMatrix values="-.807 0 0 0 1 -.4 -.27 -.08 0 .93 -.68 .60 -.57 0 .83 0 0 0 1 0"/></filter>
     </defs>${lines}
    </svg>
   </button>
   <figcaption>
    <div class="map-steps" role="group" aria-label="选择导图中的学习主题">${buttons}</div>
    <div id="map-note">${mapCaption(0)}</div>
   </figcaption>
  </figure>
  <dialog id="map-zoom" aria-labelledby="map-zoom-title">
    <div class="zoom-tools"><h3 id="map-zoom-title">课程思维导图</h3>
     <button type="button" data-zoom="out" aria-label="缩小">−</button><button type="button" data-zoom="reset" title="适应窗口" aria-label="适应窗口">100%</button><button type="button" data-zoom="in" aria-label="放大">+</button>
     <button type="button" data-zoom="close" aria-label="关闭" autofocus>${icon('close')}</button></div>
    <div class="map-viewport" tabindex="0" aria-label="放大后可滑动查看细节"><img alt="科学研究中的机器学习方法课程思维导图" draggable="false"></div>
  </dialog>
 </section>`;
}

function mountCourseMap(signal){
 const root=$('mindmap'),figure=root.querySelector('.map-card'),img=figure.querySelector('img');
 const play=root.querySelector('[data-map-play]'),dialog=$('map-zoom'),view=dialog.querySelector('.map-viewport'),full=view.querySelector('img');
 const canvas=figure.querySelector('.map-canvas'),status=canvas.querySelector('.map-status');
 const enlarge=root.querySelector('.map-actions [data-map-open]'),openLabel=canvas.getAttribute('aria-label');
 const on=(el,event,fn)=>el.addEventListener(event,fn,{signal});
 let auto=!reduced.matches,index=0,visible=false,timer;
 function imageState(){
  const ready=img.complete&&img.naturalWidth>0;
  const failed=img.complete&&!ready;
  status.hidden=ready;
  status.textContent=failed?'导图加载失败，点击重试':'正在加载思维导图…';
  canvas.setAttribute('aria-label',ready?openLabel:status.textContent);
  canvas.disabled=!img.complete;
  play.disabled=enlarge.disabled=!ready;
  sync();
 }
 function sync(){
  clearTimeout(timer);
  const running=auto&&visible&&!document.hidden&&!dialog.open&&img.complete&&img.naturalWidth;
  figure.classList.toggle('playing',!!running);
  play.innerHTML=auto?icon('pause')+'暂停':icon('play')+'播放';
  play.setAttribute('aria-label',auto?'暂停导图演示':'播放导图演示');
  if(running)timer=setTimeout(()=>show((index+1)%mapRoutes.length),6300);
 }
 function show(next){
  index=next;
  figure.querySelectorAll('[data-lane]').forEach((el,n)=>el.classList.toggle('is-current',n===index));
  figure.querySelectorAll('[data-route]').forEach((el,n)=>el.setAttribute('aria-pressed',String(n===index)));
  $('map-note').innerHTML=mapCaption(next);
  sync();
 }
 const observe='IntersectionObserver'in window?new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting;sync();
 },{threshold:0}):null;
 if(observe)observe.observe(figure);else visible=true;
 signal.addEventListener('abort',()=>{observe?.disconnect();clearTimeout(timer)},{once:true});
 on(img,'load',imageState);on(img,'error',imageState);
 on(document,'visibilitychange',sync);
 on(reduced,'change',()=>{auto=!reduced.matches;sync()});
 on(figure,'focusin',e=>{if(e.target.closest('#map-note')){auto=false;sync()}});
 on(play,'click',()=>{auto=!auto;sync()});
 on(dialog,'close',sync);
 imageState();

 // Zooming the original file maintains the point under the user's pointer.
 let zoom=1,drag;
 function sizeMap(level,cx=.5,cy=.5){
  zoom=Math.max(1,Math.min(8,level));
  const w=Math.min(view.clientWidth,view.clientHeight*16/9)*zoom;
  full.style.width=w+'px';full.style.height=w*9/16+'px';
  view.scrollLeft=cx*w-view.clientWidth/2;view.scrollTop=cy*w*9/16-view.clientHeight/2;
  dialog.querySelector('[data-zoom=reset]').textContent=Math.round(zoom*100)+'%';
  dialog.querySelector('[data-zoom=out]').disabled=zoom<=1;
  dialog.querySelector('[data-zoom=in]').disabled=zoom>=8;
  view.classList.toggle('pannable',zoom>1);
 }
 function resize(level){
  const frame=view.getBoundingClientRect(),rect=full.getBoundingClientRect();
  sizeMap(level,(frame.left+view.clientWidth/2-rect.left)/rect.width,(frame.top+view.clientHeight/2-rect.top)/rect.height);
 }
 on(window,'resize',()=>{if(dialog.open)resize(zoom)});
 on(root,'click',e=>{
  const btn=e.target.closest('button');
  if(e.target===dialog){dialog.close();return}
  if(!btn)return;
  if(btn.hasAttribute('data-route')){auto=false;show(Number(btn.dataset.route))}
  if(btn.hasAttribute('data-map-open')){
   if(!img.naturalWidth){
    if(img.complete){img.src=img.src;imageState()}
    return;
   }
   const r=img.getBoundingClientRect(),pointed=btn.classList.contains('map-canvas')&&e.detail;
   full.src=img.src;dialog.showModal();sync();
   if(pointed)sizeMap(innerWidth<720?4:2,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);
   else sizeMap(1);
  }
  if(btn.dataset.zoom==='close')dialog.close();
  if(btn.dataset.zoom==='in')resize(zoom*Math.SQRT2);
  if(btn.dataset.zoom==='out')resize(zoom/Math.SQRT2);
  if(btn.dataset.zoom==='reset')sizeMap(1);
 });
 on(view,'pointerdown',e=>{
  if(e.pointerType!=='mouse'||e.button!==0||zoom===1||e.target!==full)return;
  view.setPointerCapture(e.pointerId);
  drag={x:e.clientX+view.scrollLeft,y:e.clientY+view.scrollTop};
 });
 on(view,'pointermove',e=>{if(drag){view.scrollLeft=drag.x-e.clientX;view.scrollTop=drag.y-e.clientY}});
 on(view,'lostpointercapture',()=>{drag=null});
}
