const navigation={
  home:['Home','首页'],publications:['Publications','论文'],research:['Research','研究方向'],awards:['Awards','荣誉'],services:['Services','学术服务'],teaching:['Teaching','教学'],students:['Students','学生'],talk:['Talks','报告']
};
const meta={...navigation,services:['Academic Service','学术服务'],awards:['Honors & Awards','荣誉与奖励'],talk:['Invited Talks','学术报告'],news:['News','最新动态'],cv:['Biography','个人简介']};
const person=ABOUT.profile;
const profiles={mail:'mailto:'+person.email,cap:'https://scholar.google.com/citations?user=1FsGR3IAAAAJ',github:'https://github.com/joshuaas',orcid:'https://orcid.org/0000-0002-4409-4999'};
const escapeText=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ext=(url,txt,cls='')=>`<a href="${escapeText(url)}" class="${cls}" ${url.startsWith('mailto:')?'':'target="_blank" rel="noopener noreferrer"'}>${txt}</a>`;
let light=true,z=false, page='home',root='./',offline=false,onefile=false,query=new URLSearchParams();
const asset=f=>typeof embeddedAssets==='undefined'?root+'assets/'+f:embeddedAssets[f];
const t=(en,cn)=>z?cn:en;
function url(key,params={}){
  const args=new URLSearchParams(params);
  if(z)args.set('lang','zh');if(!light)args.set('theme','dark');
  const q=args.size?'?'+args:'';
  return onefile?'#'+key+q:root+(key==='home'?'':key+'/')+(offline?'index.html':'')+q;
}
function modeButton(){
 return '<button type="button" class="theme" data-action="theme" aria-label="'+t('Toggle light and dark mode','切换浅色与深色')+'">'+icon('sun')+icon('moon')+'</button>';
}
const navIcons={home:'home',publications:'book',research:'research',awards:'trophy',services:'layers',teaching:'cap',students:'people',talk:'talk'};
function header(){
return `<a href="#main" class="skip">${t('Skip to content','跳到正文')}</a>
<header class="mast"><div class="bar">
<a class="brand" aria-label="${t('Zhiyong Yang · Home','杨智勇 · 首页')}" href="${url('home')}">${insignia}</a>
<nav class="menu" id="menu" aria-label="${t('Main navigation','主导航')}">${Object.entries(navigation).map(([k,s],i)=>`<a data-nav="${k}" style="--index:${i}" href="${url(k)}" ${(k===page||(k==='home'&&['news','cv'].includes(page)))?'aria-current="page"':''}>${icon(navIcons[k])}<span>${t(...s)}</span></a>`).join('')}<i class="marker" aria-hidden="true"></i><i class="tracker" aria-hidden="true"></i></nav>
<div class="tools"><button class="lang" data-action="language" aria-label="${t('切换到中文','Switch to English')}">${icon('globe')}${t('中文','EN')}</button><button class="motion" type="button" data-action="motion" aria-label="${t('Pause animations','暂停动画')}">${icon('pause')}</button>${modeButton()}<button class="toggle" data-action="menu" aria-controls="menu" aria-expanded="false" aria-label="${t('Menu','导航')}">${icon('menu')}</button></div></div></header>`;
}
function footer(){
return `<button type="button" class="back-top" data-action="top" aria-label="${t('Back to top','回到顶部')}" hidden>${icon('down')}</button><footer class="wrap"><small>© 2026 ${t('Zhiyong Yang','杨智勇')}</small><div>${ext(person.url,t('UCAS profile','国科大个人主页'))}<span></span>${ext(profiles.mail,person.email)}</div></footer>`;
}
function hero(){
return `<section class="hero">${silk()}
<div class="wrap stage">
<div class="identity">
<h1><span class="name">${t('Zhiyong ','')}<b>${t('Yang','杨智勇')}<svg class="name-stroke" viewBox="0 0 188 21" aria-hidden="true" fill="none"><path d="M3 17Q67 1 184 6" stroke="url(#inkline)" stroke-width="5" stroke-linecap="round"/><path d="M40 18Q99 5 162 9" stroke="url(#inkline)" stroke-width="2" stroke-linecap="round"/></svg></b></span><span class="alias" lang="${t('zh-CN','en')}">${t('杨智勇','Zhiyong Yang')}</span></h1>
<div class="role">${t('Associate Professor','副教授')}<i></i>${t('Ph.D. Supervisor','博士生导师')}</div>
<div class="institute">${ext(person.schoolURL,t('School of Computer Science and Technology','计算机科学与技术学院'))}${ext(person.universityURL,t('University of Chinese Academy of Sciences','中国科学院大学'))}</div>
<div class="social" aria-label="${t('Academic profiles','学术主页')}">${Object.entries({mail:t('Email','邮箱'),cap:'Google Scholar',github:'GitHub',orcid:'ORCID'}).map(([key,label])=>ext(profiles[key],icon(key==='cap'?'scholar':key)+label,'social-link '+key)).join('')}</div>
</div>
<figure class="photo-frame"><span aria-hidden="true" class="orbit"></span><img src="${asset('zhiyong-yang.jpg')}" alt="${t('Zhiyong Yang','杨智勇')}" width="940" height="940" fetchpriority="high"></figure>
</div></section>`;
}
function sectionTitle(ic,title,link='',label=''){
return `<div class="panel-title"><h2><span class="tile">${icon(ic)}</span>${title}</h2>${link?`<a class="more" href="${link}">${label||t('View all','查看全部')}${icon('arrow')}</a>`:''}</div>`;
}
function bioText(){
 const supervisor=ext(person.advisor.url,t('Qingming Huang','黄庆明教授'),'inline');
 const primary=`<a class="inline" href="${url('research')}">${t('the theory of efficient and trustworthy LLMs','高效可信大模型理论')}</a>`;
 const x=`<a class="inline" href="${url('research',{topic:'xcurve'})}">XCurve</a>`;
 const txt=t(`<p>My research focuses on ${primary}. I use ${x} to evaluate models across decision settings. I also study how to <a class="inline" href="${url('research',{topic:'efficiency'})}">approximate on-policy distillation with offline training</a>.</p><p>I earned my Ph.D. at the Institute of Information Engineering, CAS, in 2021 under the supervision of Prof. ${supervisor}.</p>`,`<p>我的研究方向是${primary}。我研究如何用 ${x} 衡量模型在不同决策条件下的表现，以及如何通过<a class="inline" href="${url('research',{topic:'efficiency'})}">离线训练逼近同策略蒸馏（OPD）的效果</a>。</p><p>2021 年，我在中国科学院信息工程研究所获得博士学位，师从${supervisor}。</p>`);
 return txt;
}
function bio(){
 return `<section class="panel bio">${sectionTitle('person',t('About Me','个人简介'),url('cv'),t('Full bio','详细介绍'))}<div class="prose">${bioText()}</div><a class="recruit" href="${profiles.mail}">${icon('cap')}<span>${t('I welcome inquiries from prospective Ph.D. and M.S. students.','欢迎对机器学习感兴趣的同学联系我，申请硕士或博士研究生。')}</span></a></section>`;
}
// Designate the newest entries by position so adding news automatically moves the effects.
const fireworks={count:3,stagger:540,repeat:13500,sparks:23};
function newsList(records){
  return `<ol class="timeline">${records.map(r=>{
    const idx=ABOUT.news.indexOf(r);
    const monthOnly=/^[A-Z][a-z]{2} \d{4}$/.test(r.date);
    const day=monthOnly?r.date.replace(' ',' 1, '):r.date;
    const date=new Date(day+' 00:00:00 GMT').toISOString().slice(0,monthOnly?7:10);
    let txt=escapeText(t(r.text,LOCALE.news[idx])).replace(/Transactions on Machine Learning Research/g,'TMLR').replace(/\b(ICML 2027|ICLR 2027|NeurIPS \d{4}|ICML \d{4}|CVPR \d{4}|IEEE TPAMI|AAAI|TMLR|Information Fusion|Neural Networks)\b/g,'<strong>$1</strong>');
    if(r.filter)txt=`<a href="${escapeText(url('publications',r.filter))}">${txt}</a>`;
    const hot=idx>=0&&idx<fireworks.count;
    return `<li${hot?' class="celebrate"':''}>${hot?`<button class="spark" type="button" data-spark="${idx}" aria-label="${t('Replay fireworks','重放烟花')} · ${r.date}">${icon('sparkle')}<canvas width="160" height="160" aria-hidden="true"></canvas></button>`:''}<time datetime="${date}">${t(r.date,date.replaceAll('-','.'))}</time><div>${txt}</div></li>`;
  }).join('')}</ol>`;
}
const keyOf=p=>p.bib.substring(p.bib.indexOf('{')+1,p.bib.indexOf(','));
const selectionKeys=new Set(['yang2026dirmixe','Qin2026gooddiffusion','wang2025abkd','li2024size','yang2023auc-oriented','yang2023revisiting','wang2023unified','yang2022optimizing','bao2022minority','wang2022openauc','yang2021learning','yang2021all','yang2020task','jiang2019dm2c']);
function featureRank(p){
 if(p.venue==='TPAMI')return 0;
 const group=p.award==='Long Talk'?'Oral':p.award;
 const rank=['ICML Oral','NeurIPS Oral','ICML Spotlight','NeurIPS Spotlight'].indexOf(p.venue+' '+group);
 return rank<0?5:rank+1;
}
const selected=PAPERS.filter(p=>selectionKeys.has(keyOf(p))).sort((a,b)=>featureRank(a)-featureRank(b)||b.year-a.year);
const venueMark={TPAMI:'IF 18.6',IJCV:'IF 11.6',TIP:'IF 11.041'};
function home(){
return `${hero()}<div class="wrap page-main"><div class="pair">${bio()}<section class="panel news">${sectionTitle('news',t('Latest News','最新动态'),url('news'))}${newsList(ABOUT.news.slice(0,5))}</section></div>
<section class="panel selected" id="selected">${sectionTitle('book',t('Selected Papers','代表性论文'),url('publications'),t('All publications','全部论文'))}<div id="featured">${selected.map(paper).join('')}</div></section></div>`;
}
function authorList(p){
  const names=p.authors.split(/,\s*/);
  const name=n=>n==='Zhiyong Yang'?`<strong>${n}</strong>`:escapeText(n);
  if(names.length<=4||names.indexOf('Zhiyong Yang')>=3)return names.map(name).join(', ');
  const shown=names.slice(0,3);
  return `${shown.map(name).join(', ')}<span class="hidden-authors" hidden>, ${names.slice(3).map(name).join(', ')}</span> <button class="rest" type="button" data-action="authors" aria-expanded="false" data-expand="${t(`+${names.length-3} more`,`另 ${names.length-3} 人`)}">${t(`+${names.length-3} more`,`另 ${names.length-3} 人`)}</button>`;
}
const rateInfo={
 hao2021learning:['179 / 1,942 reviewed submissions','179 / 1,942 篇送审稿件','https://ir.cwi.nl/pub/31197/31197.pdf#page=7'],
 xu2020likes:['453 / 7,737 submissions','453 / 7,737 篇投稿','https://www2.cs.uh.edu/~fyan/Doc/Feng_CV.pdf#page=9'],
 bao2019collaborative:['88 regular oral slots / 936 submissions, excluding the Best Paper session','88 个常规长报告 / 936 篇投稿，不含最佳论文场次','https://2019.acmmm.org/wp-content/uploads/2019/10/ACMMM19-Booklet_final-0810.pdf#page=69'],
 jiang2019duet:['159 flash slots / 936 submissions · P3D-07','159 个短报告 / 936 篇投稿 · P3D-07','https://2019.acmmm.org/wp-content/uploads/2019/10/ACMMM19-Booklet_final-0810.pdf#page=63'],
 li2024size:['Includes Oral and Spotlight','含 Oral 与 Spotlight','https://aip.riken.jp/news/icml2024/']
};
function awardBadge(p){
 const info=rateInfo[keyOf(p)];
 const note=info?t(...info):t('Rate reported on the original homepage','原主页所列比例');
 const title=escapeText(`${p.venue} ${p.year} · ${p.award} ${p.rate} · ${note}`);
 const source=info?info[2]:'https://joshuaas.github.io/publications/#'+keyOf(p);
 return `<a class="distinction" href="${source}" rel="noopener noreferrer" target="_blank" aria-label="${title}" title="${title}"><span>${escapeText(p.award)}</span>${p.rate?`<strong class="percentage">${escapeText(p.rate)}</strong>`:''}</a>`;
}
function paper(p){
 const id=PAPERS.indexOf(p);
 const stamp=p.accepted?t('Accepted','已录用'):venueMark[p.venue]||'CCF-A';
 const links=[['pdf',/\.pdf(?:$|[?#])|arxiv\.org\/pdf/.test(p.pdf)?'PDF':t('Paper','论文'),'file'],['code',t('Code','代码'),'github'],['project',t('Project','项目主页'),'globe'],['rednote',t('Rednote','小红书'),'link']];
 return `<article id="${keyOf(p)}" class="paper tone-${p.venue==='TPAMI'?'indigo':p.venue==='ICML'?'blue':p.venue==='NeurIPS'?'pink':p.type==='Journal'?'iris':'rose'}" lang="en"><div class="stamp"><div class="venue ${p.type.toLowerCase()}">${escapeText(p.venue==='MM'?'ACM MM':p.venue)}</div><span class="stamp-year" title="${p.accepted?stamp:t('Classification or impact factor as listed on the original homepage','沿用原主页标注的分级或影响因子')}">${stamp}</span>${p.award?awardBadge(p):`<span class="edition">${p.year}</span>`}</div>
 <div class="paper-info"><h3>${ext(p.pdf,escapeText(p.title))}</h3><div class="authors">${authorList(p)}</div><div class="source">${escapeText(p.fullVenue)}, <span>${p.year}</span></div>
 <div class="actions"><button class="act bib" type="button" data-action="bib" aria-controls="cite-${id}" aria-expanded="false">${icon('quote')}BibTeX</button>${links.map(([k,s,ic])=>p[k]?ext(p[k],icon(ic)+s,'act'):'').join('')}</div>
 <div class="citation" id="cite-${id}" hidden><button type="button" class="act copy" data-action="copy" data-id="${id}">${icon('copy')}${t('Copy','复制')}</button><pre><code>${escapeText(p.bib)}</code></pre></div></div></article>`;
}
function filters(){
 const select=(id,label,values)=>`<label class="select"><select aria-label="${label}" id="${id}"><option value="">${label}</option>${values.map(v=>`<option ${query.get(id)===String(v)?'selected':''} value="${v}">${v==='MM'?'ACM MM':v}</option>`).join('')}</select>${icon('down')}</label>`;
 const groups=[['',t('All','全部')],['Journal',t('Journals','期刊')],['Conference',t('Conferences','会议')],['Featured',t('Selected','代表作')]];
 return `<div class="filters"><div class="tabs" role="group" aria-label="${t('Publication type','论文类型')}">${groups.map(([v,label])=>`<button data-action="type" data-type="${v}" aria-pressed="${(query.get('type')||'')===v}">${label}</button>`).join('')}</div><div class="filter-tools"><label class="field">${icon('search')}<input id="q" type="search" autocomplete="off" placeholder="${t('Title, author or keyword','题名、作者或关键词')}" aria-label="${t('Search publications','搜索论文')}" value="${escapeText(query.get('q'))}"></label>${select('year',t('All years','全部年份'),[...new Set(PAPERS.map(p=>p.year))])}${select('venue',t('All venues','全部刊会'),[...new Set(PAPERS.map(p=>p.venue))].sort())}</div></div>`;
}
function results(){
 const type=query.get('type'),year=query.get('year'),venue=query.get('venue'),q=(query.get('q')||'').trim().toLowerCase().split(/\s+/);
 const list=(type==='Featured'?selected:PAPERS).filter(p=>(!type||(type==='Featured'?selected.includes(p):p.type===type))&&(!year||p.year==year)&&(!venue||p.venue===venue)&&q.every(term=>[p.title,p.authors,p.venue,p.fullVenue,p.year,p.award].join(' ').toLowerCase().includes(term)));
 let group='';
 const rows=list.map(p=>{let year='';if(type!=='Featured'&&group!==p.year){group=p.year;year=`<h2 class="divider">${group}</h2>`}return year+paper(p)}).join('');
 return `<div class="result-header"><span role="status">${t(`${list.length} publication${list.length!==1?'s':''}`,`共 ${list.length} 篇论文`)}</span>${(year||venue||type||q[0])?`<button data-action="reset" class="more">${t('Reset filters','重置筛选')}</button>`:''}</div>${rows||`<div class="empty">${t('No matching publications. Try a different title or author.','未找到匹配的论文，请更换题名或作者。')}</div>`}`;
}
function publications(){return `<section class="panel archive">${filters()}<div id="results">${results()}</div></section>`}
function banner(){if(page==='research')return researchBanner();return `<div class="banner">${silk()}<div class="wrap"><h1 class="name">${t(...meta[page])}</h1>${page==='publications'?ext(profiles.cap,icon('cap')+'Google Scholar','act'):''}</div></div>`}
function archiveNews(){
 return `<div class="pair archive-news">${[2026,2025].map(y=>`<div class="panel">${sectionTitle('calendar',y)}${newsList(ABOUT.news.filter(r=>r.date.endsWith(y)))}</div>`).join('')}</div>`;
}
function biography(){
  const cv=[[t('2023–present','2023 年至今'),t('Associate Professor','副教授'),t('School of Computer Science and Technology, UCAS','中国科学院大学计算机科学与技术学院')],['2021–2023',t('Postdoctoral Researcher','博士后'),t('School of Computer Science and Technology, UCAS','中国科学院大学计算机科学与技术学院')],['2021',t('Ph.D. in Cybersecurity','网络空间安全博士'),t(person.education[0].institution,'中国科学院信息工程研究所')],['2017',t('M.Sc. in Computer Science','计算机科学硕士'),t(person.education[1].institution,'北京科技大学')]];
  return `<div class="stack"><div class="panel"><h2>${t('Zhiyong Yang · 杨智勇','杨智勇 · Zhiyong Yang')}</h2><div class="prose">${bioText()}</div><div class="actions">${ext(person.url,icon('globe')+t('UCAS profile','国科大个人主页'),'act')}${ext(profiles.cap,icon('cap')+'Google Scholar','act')}</div></div><div class="panel"><h2>${t('Education & Appointments','教育与工作经历')}</h2>${cv.map(([year,title,org])=>row(year,title,org)).join('')}</div><div class="pair"><div class="panel"><h2>${t('Collaborators','合作学者')}</h2><div class="cloud">${ABOUT.collaborators.map(x=>ext(x.url,x.name,'inline')).join('')}</div></div><div class="panel"><h2>${t('Prospective Students','招生信息')}</h2><p>${t('I welcome applications from students interested in the theory and practice of machine learning. Please email me to discuss a master’s or Ph.D. project.','欢迎对机器学习理论与方法感兴趣的同学申请硕士或博士研究生。可通过邮件与我交流研究兴趣。')}</p>${ext(profiles.mail,icon('mail')+person.email,'act')}</div></div></div>`;
}
function row(tag,title,sub='',action=''){
return `<div class="entry"><span class="tag">${tag}</span><div class="detail"><h3>${title}</h3>${sub?`<p>${sub}</p>`:''}</div>${action}</div>`;
}
function awards(){
return `<section class="panel">${ABOUT.awards.map((a,i)=>{const title=t(a.title,LOCALE.awards[i]);return row(a.date.slice(-4),a.url?ext(a.url,title,'inline'):title,t(a.zh,a.title),icon('trophy'))}).join('')}</section>`;
}
// One shared light sweep and pair of twinkles for each highlighted role and individual award.
function glint(content,kind,n){
 return `<span class="glint ${kind}" style="--lag:${-(n*1.13%5.8).toFixed(2)}s">${content}<i class="glint-stars" aria-hidden="true"></i></span>`;
}
function services(){
 const dict={'Area Editor':'领域编辑','Action Editor':'责任编辑','Associate Editor':'副编辑','Reviewer':'审稿人','Senior Area Chair':'高级领域主席','Area Chair':'领域主席','PC Member':'程序委员会委员','Senior PC Member':'高级程序委员会委员'};
 const featured=new Set(['Senior Area Chair','Area Editor','Action Editor','Associate Editor']);
 const block=(title,list)=>`<section class="panel"><h2>${title}</h2>${list.map((a,i)=>{
  const role=escapeText(t(a.role,dict[a.role]));
  const heading=featured.has(a.role)?glint(`<span>${role}</span>`,'role-mark',2*i+(a.name?1:0)):role;
  return row(a.short,heading,a.name||a.years);
 }).join('')}</section>`;
 return `<div class="pair services">${block(t('Conferences','会议服务'),ABOUT.services.conferences)}${block(t('Journals','期刊服务'),ABOUT.services.journals)}</div>`;
}
function studentCard(s,alum,index){
 const en=LOCALE.students[s.name]||s.name;
 const name=escapeText(t(en,s.name));
 const alternate=en===s.name?'':` <small>${escapeText(t(s.name,en))}</small>`;
 const role=alum?t(s.roleEn,s.role):t(s.role,({'Ph.D.':'博士研究生','M.Sc.':'硕士研究生'})[s.role]||'');
 const photo=s.avatar?`<img src="${asset(s.avatar)}" alt="" loading="lazy">`:`<span class="initials" aria-hidden="true">${escapeText(en.split(' ').map(u=>u[0]).join(''))}</span>`;
 const rows=alum?s.awards.map((award,n)=>`<li>${glint(icon('trophy')+`<span>${escapeText(t(...award))}</span>`,'award-mark',index*2+n)}</li>`)
  :Object.entries(s.papers).map(([venue,count])=>`<li><span>${escapeText(venue)}</span><b>× ${count}</b></li>`);
 const label=alum?t('Awards','获奖情况'):t('Publications','论文发表');
 const list=rows.length?`<ul aria-label="${label}" class="${alum?'award-lines':'student-papers'}">${rows.join('')}</ul>`:'';
 return `<article>${photo}<div class="student-name"><h3>${name}${alternate}</h3>${role?`<p>${escapeText(role)}</p>`:''}</div>${list}</article>`;
}
function students(){
 return `<div class="stack">${['current','alumni'].map((group,i)=>`<section class="panel people"><h2>${i?t('Co-Supervised Graduates','协助指导毕业生'):t('(Co-)Supervised Current Students','（协助）指导在读学生')}</h2><div class="people-grid ${group}">${ABOUT.students[group].map((s,j)=>studentCard(s,i,j)).join('')}</div></section>`).join('')}</div>`;
}
function talks(){
 return `<div class="talk-grid">${ABOUT.talks.map((d,i)=>{
  const label=t(d.title,LOCALE.talks[i]),file=asset('talks/'+d.image.split('/').pop());
  const link=d.url===d.image?file:d.url;
  const action=t(d.type,({Video:'视频',Event:'活动',Poster:'海报',Slides:'幻灯片'})[d.type]);
  const button=icon(d.type==='Video'?'play':d.type==='Event'?'link':'file')+action;
  return `<article class="panel talk-card">
    <button type="button" class="poster" data-enlarge aria-label="${t('Enlarge','放大查看')} · ${escapeText(label)}"><img src="${file}" alt="${escapeText(label)}" loading="lazy"><span>${icon('expand')}</span></button>
    <div class="talk-meta">${d.venue} · ${d.year} ${d.award?`<span>${d.award.replace(/([\d.]+%)/,'<b class="percentage">$1</b>')}</span>`:''}</div>
    <h3>${link===file?label:ext(link,label)}</h3>
    <div class="actions">${link===file?`<button type="button" class="act" data-enlarge>${button}</button>`:ext(link,button,'act')}</div>
  </article>`;
 }).join('')}</div>${imageDialog()}`;
}
function imageDialog(){
 return `<dialog id="lightbox" aria-labelledby="fig-name"><div><h3 id="fig-name"></h3><button autofocus aria-label="${t('Close','关闭')}">${icon('close')}</button></div><img alt=""></dialog>`;
}
const pages={home,publications,news:archiveNews,research,awards,students,services,teaching,talk:talks,cv:biography};
function render(){if(page==='teaching')return header()+teaching()+footer();return `${header()}<main id="main">${page==='home'?home():`${banner()}<div class="wrap sub">${pages[page]()}</div>`}</main>${footer()}`}
