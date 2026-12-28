/* The original course title is a single sprite, including individually animated fragments.
   Values are in source pixels: x, y, w, h, pivot, offset, sprite coordinates. */
const fragments=[
 [10,41,60,58,30,28,-14,-34,660,0],
 [99,49,61,73,30,36,-10,-25,722,0],
 [87,92,65,68,31,34,-9,-18,785,0],
 [164,105,69,76,34,37,-8,-23,852,0],
 [238,45,51,50,25,24,-6,-36,923,0],
 [292,27,71,94,37,48,5,-29,660,78],
 [497,65,66,49,31,25,11,-26,733,78],
 [565,44,51,73,25,36,12,-32,801,78],
 [522,113,46,47,22,22,9,-19,854,78],
 [584,73,70,64,35,32,15,-28,902,78]
];
function courseLogo(){
 const pc=(n,base)=>(100*n/base).toFixed(8)+'%';
 const parts=fragments.map(([x,y,w,h,px,py,dx,dy,sx,sy],i)=>`<div class="logo-fragment logo-sprite fragment-${i+1}" style="left:${pc(x,660)};top:${pc(y,540)};width:${pc(w,660)};height:${pc(h,540)};transform-origin:${pc(px,w)} ${pc(py,h)};--fragment-x:${pc(dx,w)};--fragment-y:${pc(dy,h)};--sprite-width:${pc(1000,w)};--sprite-height:${pc(900,h)};--sprite-x:${pc(sx,1000-w)};--sprite-y:${pc(sy,900-h)}"></div>`).join('');
 return `<div class="hero-art"><div class="course-logo" role="img" aria-label="机器学习的理论极小值 / The Theoretical Minimum"><div class="logo-emblem" aria-hidden="true"><div class="logo-float"><div class="logo-body logo-sprite" style="--sprite-width:151.51515152%;--sprite-height:166.66666667%;--sprite-x:0%;--sprite-y:0%"></div>${parts}</div></div><div class="logo-wordmark" aria-hidden="true"><div class="logo-wordmark-art logo-sprite" style="--sprite-width:100%;--sprite-height:250%;--sprite-x:0%;--sprite-y:100%"></div></div></div></div>`;
}
function courseBands(){
 // The two families of contour lines frame the original animated course emblem.
 const lines=Array.from({length:15},(_,i)=>
   `<path d="M-10 ${298+i*3} C212 ${435-i*9} 222 ${115+i*14} 421 ${161+i*6} S735 ${352-i*6} 835 ${108-i*11}"/>`).join('');
 return `<svg class="course-bands" viewBox="0 0 820 360" preserveAspectRatio="none" aria-hidden="true" fill="none">
 <defs><linearGradient id="course-band"><stop stop-color="var(--strand1)" stop-opacity="0"/><stop offset=".35" stop-color="var(--strand2)"/><stop offset=".72" stop-color="var(--strand3)"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>
 <g stroke="url(#course-band)">${lines}</g></svg>`;
}
function courseOverview(){
 const [math,min,science,goals]=COURSE.overview;
 const quote=escapeText(min.quote).replace(/\b(not|everything important|everything|but)\b/g,word=>`<strong class="quote-${['not','everything'].includes(word)?'red':'blue'}">${word}</strong>`);
 const tabs=['computing','other'];
 return `<section id="overview" class="overview-section section-space" aria-labelledby="overview-title">
 <div class="course-heading shell"><h2 id="overview-title">${icon('book')}${COURSE.overviewTitle}</h2></div>
 <div class="course-stack feature-stack shell">
 <article class="course-card feature-panel feature-mathematics" id="overview-card-mathematics" aria-label="${math.title}"><div class="feature-copy">
 <h3>数学基础<span>串讲</span></h3><div class="feature-description">${math.rows.map(([a,b,c])=>`<p><strong>${a}</strong>${b}${c?`<span class="detail-note">${c}</span>`:''}</p>`).join('')}</div></div><div class="feature-visual">${courseDrawing.geometry}</div></article>
 <article class="course-card feature-panel feature-minimum" id="overview-card-minimum" aria-label="${min.title}"><div class="feature-copy"><h3>${min.title}</h3><figure class="minimum-quote"><blockquote lang="en"><p>${quote}</p></blockquote><figcaption><cite>${min.credit}</cite></figcaption></figure></div></article>
 <article class="course-card feature-panel feature-science" id="overview-card-science" aria-label="AI+SCI"><div class="feature-copy"><h3>AI <span class="science-plus">+</span> SCI</h3>
 <p class="science-intro">${escapeText(science.rows[0].join(' '))}</p><div class="science-directions">${science.rows.slice(1).map(([a,b])=>`<p><strong>${a}</strong><span>${b}</span></p>`).join('')}</div><div class="science-examples">${science.examples.map(item=>`<p>${item}</p>`).join('')}</div></div>
 <div class="feature-visual">${courseDrawing.science}</div></article></div>
 <div class="shell"><div class="goal-tabs" data-tabset data-initial-tab="1"><div class="goal-header"><h3>${goals.title}</h3>
 <div class="tablist goal-tablist" role="tablist" aria-label="按专业查看课程目标">${tabs.map((k,i)=>`<button type="button" role="tab" id="goal-tab-${k}" aria-controls="goal-${k}" aria-selected="${!!i}" tabindex="${i?0:-1}" data-action="goal">${goals.tabs[i].label}</button>`).join('')}</div></div><div class="goal-panels">${tabs.map((k,i)=>`<div class="goal-panel" id="goal-${k}" role="tabpanel" aria-labelledby="goal-tab-${k}" tabindex="0" data-active="${!!i}" aria-hidden="${!i}"${i?'':' inert'}><p>${goals.tabs[i].text}</p></div>`).join('')}</div></div></div></section>`;
}
function curriculum(){
 const keys=['foundations','supervised','models','strategies','unsupervised','agents'];
 const forGroup=title=>COURSE.lessons.filter(l=>l.group===title);
 const desc=l=>`<p class="chapter-description">${escapeText(l.summary).replaceAll('\n','<br> ')}</p>`;
 const number=l=>`<span class="chapter-number">${l.number}</span>`;
 function download(l,link){
   const label=link.label.replace(/↓$/,''),extra=label.startsWith('附加材料');
   const file=decodeURIComponent(link.url.split('/').pop());
   const detail=extra?'附加材料':label;
   const fullTitle=({'06':'深度学习基础篇','07':'深度学习进阶篇','10':'无监督学习基础篇'})[l.number]||l.title;
   const title=`下载${fullTitle}${detail}：${file.replace(/\.pdf$/i,'')}`;
   return `<a ${extra?'class="chapter-additional-download" ':''}href="${escapeText(link.url)}" download="${escapeText(file)}" aria-label="${escapeText(title)}" target="_blank" rel="noopener"><span class="download-label">${escapeText(label)}</span><svg class="download-arrow" aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v10m-4-4 4 4 4-4M3 13v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3"/></svg></a>`;
 }
 const modules=COURSE.groups.map((group,i)=>{
   const key=keys[i],lessons=forGroup(group),isSingle=lessons.length===1;
   return `<article id="curriculum-card-${key}" class="course-card module-panel" aria-label="${group}" tabindex="-1">
   <div class="module-visual"><h3>${isSingle?number(lessons[0]):''}<span>${group}</span></h3>${courseDrawing[key]}</div>
   <ul class="module-chapters">${lessons.map(l=>`<li>${isSingle?'':`<h4>${number(l)}<span>${l.title}</span></h4>`}${desc(l)}<div class="chapter-downloads">${l.links.map(link=>download(l,link)).join(' ')}</div></li>`).join('')}</ul>
   </article>`;
 }).join('');
 const outline=COURSE.groups.map(group=>`<div><h3>${group}</h3><ol>${forGroup(group).map(l=>`<li>${number(l)}<div><span>${l.title}</span>${desc(l)}</div></li>`).join('')}</ol></div>`).join('');
 const jumps=keys.map((key,i)=>{
   const lessons=forGroup(COURSE.groups[i]);
   const range=[...new Set([lessons[0].number, lessons[lessons.length-1].number])].join('–');
   return `<a href="#curriculum-card-${key}" data-course-jump="curriculum-card-${key}"><span>${range}</span>${COURSE.groups[i]}</a>`;
 }).join('');
 return `<section id="curriculum" class="curriculum-section section-space" aria-labelledby="curriculum-title"><div class="course-heading shell"><h2 id="curriculum-title">${icon('layers')}${COURSE.materialsTitle}</h2><span>${COURSE.groups.length} 个模块 · ${COURSE.lessons.length} 章</span></div>
 <nav class="course-index shell" aria-label="按模块跳转">${jumps}</nav>
 <div class="course-stack module-stack shell">${modules}</div><div class="shell"><details class="complete-outline"><summary>查看完整大纲 <span aria-hidden="true">+</span></summary><div class="outline-groups">${outline}</div></details></div></section>`;
}
function teaching(){
 return `<main id="main" class="teaching-content" lang="zh-CN">
 <section class="course-hero shell" aria-labelledby="course-title">
 ${courseBands()}<div class="course-intro">
 <p class="instructor">${icon('cap')}${COURSE.byline}</p>
 <h1 id="course-title">${COURSE.title.replace('机器学习方法','<span>机器学习方法</span>')}</h1>
 <div class="course-actions"><a class="pill-link" href="#curriculum" data-course-jump="curriculum">${COURSE.materialsTitle}${icon('down')}</a><a class="text-link" href="#overview" data-course-jump="overview">${COURSE.overviewTitle}${icon('down')}</a><a class="text-link" href="#mindmap" data-course-jump="mindmap">思维导图${icon('down')}</a></div>
 </div>${courseLogo()}</section>${courseOverview()}${courseMap()}${curriculum()}</main>`;
}
