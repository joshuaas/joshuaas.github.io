// Diagrams are drawn from parameters. No network requests or animation libraries.
const figures={
 'xc-steps':['Point, curve and integral over [a, b]','工作点、性能曲线与区间积分'],
 'xc-agents':['Fixed weights, different decision parameters','固定模型权重，改变决策参数'],
 'xc-ranking':['UtilityBench · Model rankings under different refusal costs','UtilityBench · 拒答代价变化时的模型排名'],
 'xc-utility':['UtilityAUC · Utility as a function of response retention','UtilityAUC · 响应保留比例与效用'],
 'kd-token-risk':['Token-level risk in dialogue, mathematics and code','对话、数学与代码中的词元风险热图'],
 'kd-hybrid':['Hybrid and soft supervision on Qwen2.5 7B → 3B','Qwen2.5 7B → 3B 的混合监督与软监督对比'],
 'kd-abkd':['ABKD · Sensitivity to α and β on CIFAR-100 and Dolly','ABKD · CIFAR-100 与 Dolly 上的 α、β 敏感性']
};
function researchBanner(){
 return `<div class="banner research-banner">${silk()}<div class="wrap">
  <div><h1 class="name">${t(...meta.research)}</h1><p>${t('Theory of efficient and trustworthy large language models','高效可信大模型理论')}</p></div>
  <nav class="shortcuts" aria-label="${t('Research areas','研究方向导航')}"><a href="${url('research',{topic:'xcurve'})}" data-section="xcurve">${icon('curve')}XCurve${icon('down')}</a><a href="${url('research',{topic:'efficiency'})}" data-section="efficiency">${icon('branch')}${t('Approximating OPD','离线逼近 OPD')}${icon('down')}</a></nav>
 </div></div>`;
}
function figRef(key){
 return `<button type="button" class="more fig-ref" data-figure="${key}">${icon('expand')}${t('Original diagram','报告原图')}</button>`;
}
const figureDimensions={
 'xc-utility':[3216,744],'xc-ranking':[1652,806],
 'kd-token-risk':[2316,776],'kd-hybrid':[2326,504],'kd-abkd':[2638,670]
};
function figCard(key){
 const [width,height]=figureDimensions[key];
 const caption=t(...figures[key]);
 return `<figure class="figure"><button type="button" data-figure="${key}" aria-label="${t('Enlarge','放大查看')} · ${caption}"><img loading="lazy" width="${width}" height="${height}" src="${asset('research/'+key+'.png')}" alt="${caption}"><i>${icon('expand')}</i></button><figcaption>${caption}</figcaption></figure>`;
}
function readMore(pubs){
 return `<details class="references"><summary>${icon('book')}${t('Related papers','相关论文')} (${pubs.length})${icon('down')}</summary>${pubs.map(p=>`<div class="related"><span>${p.venue} ${p.year}</span>${ext(p.pdf,escapeText(p.title))}</div>`).join('')}</details>`;
}
function paperLinks(record){
 return `<div class="actions">${ext(record.pdf||record.url,icon(record.pdf?'file':'globe')+(record.pdf?t('Paper','论文'):t('Project','项目主页')),'act')}${ext(record.code,icon('github')+'GitHub','act')}</div>`;
}
function playback(id){
 return `<button type="button" class="play-demo" data-play="${id}" aria-label="${t('Play animation','播放动画')}">${icon('play')}</button>`;
}
function graphGrid(){
 return `<path class="gridline" d="M41 20H316M41 61H316M41 102H316M110 20V143M179 20V143M248 20V143M316 20V143"/><path class="axis" d="M41 16V143H321"/>`;
}
// One operating point, then a sweep, then the integral. The fixed point never follows the sweep.
function rocStage(i,title,desc){
 const curve='M41 143 C132.667 20 224.333 20 316 20';
 const area=curve+' V143 H41Z';
 const samples=Array.from({length:9},(_,k)=>`<circle class="sample" cx="${41+27.5*(k+1)}" cy="${20+123*(.9-k*.1)**3}" r="3.6"/>`).join('');
 const dot=`<circle r="11" opacity=".15"/><circle r="5.5" stroke="var(--panel)" stroke-width="2"/>`;
 const fixed=`<g class="point" transform="translate(123.5,62.189)">${dot}<text x="14" y="-9">τ₀</text></g>`;
 const sweep=`<defs><clipPath id="traced"><rect width="275" x="41" height="150" class="sweep"/></clipPath></defs>
    <g clip-path="url(#traced)"><path class="curve" d="${curve}"/>${samples}</g>
    <g class="point moving" transform="translate(316,20)">${dot}</g>`;
 const integral=`<defs><clipPath id="integrated"><rect width="275" height="150" x="41" class="area-scan"/></clipPath>
    <linearGradient id="under-curve" x2=".12" y2="1"><stop stop-color="currentColor" stop-opacity=".61"/><stop offset="1" stop-color="currentColor" stop-opacity=".13"/></linearGradient></defs>
    <path d="${area}" fill="currentColor" opacity=".09"/><path d="${area}" fill="url(#under-curve)" clip-path="url(#integrated)"/>
    <path class="curve" d="${curve}"/><text x="188" y="105" text-anchor="middle" class="integral">∫ y dx</text>`;
 return `<article class="frame plot-${i}" data-plot="${i}">
  <h3><b>0${i}</b>${title}</h3>
  <svg class="chart" viewBox="0 0 350 174" aria-hidden="true">
   ${graphGrid()}<text x="4" y="14">TPR</text><text x="294" y="163">FPR</text><text x="25" y="156">0</text>
   ${[fixed,sweep,integral][i-1]}
  </svg>
  <output class="reading" aria-live="off">${['τ₀ = 0.70','τ = 0.00','AUC = 0.750'][i-1]}</output><p>${desc}</p></article>`;
}
function xcurveLab(){
 return `<section class="panel lab xcurve" id="xcurve">
  <div class="lab-head"><div><span class="kicker">${icon('curve')}${t('Trustworthy models · Decision-invariant optimization','可信大模型 · 决策不变优化')}</span><h2>XCurve</h2></div>${paperLinks(ABOUT.research[0])}</div>
  <h3 class="question">${t('How can we train for a decision we have yet to make?','部署时的决策条件尚未确定，训练时应该优化什么？')}</h3>
  <div class="argument">
   <p>${t('A content moderation team can review far fewer alerts at night than during the day. Raising the alert threshold cuts false alarms, but it also lets more violations slip through. A score at one threshold reflects both the model’s ability to rank cases and the team’s staffing decision.','同一套内容审核系统，白天有充足的人手复核，夜间只能处理少量告警。提高告警阈值能减少误报，也会漏掉更多违规内容。只看某个阈值下的成绩，就把模型区分样本的能力与当天的人力安排混在了一起。')}</p>
   <p>${t('XCurve separates model quality from the choice of a single threshold. We hold the model fixed, vary the decision parameter and trace a curve of attainable trade-offs. Its area gives us an objective we can optimize before deployment. For the night shift, we could train specifically on the low false alarm region.','XCurve 的核心是决策不变优化。我们固定模型，改变决策参数，画出两项性能之间的权衡，再把曲线下的面积作为训练目标。这样，学习算法无需绑定某个预设阈值。如果夜间只能容忍极少的误报，还可以专门优化低误报区间的面积。')}</p>
  </div>
  <div class="triptych" id="roc">
   ${rocStage(1,t('One fixed point','固定一个点'),t('At this threshold, 30% of negatives trigger an alert and 65.7% of positives are detected.','固定阈值后，误报率为 30%，检出率为 65.7%。这只描述一个决策条件。'))}
   ${rocStage(2,t('Trace the curve','扫出一条曲线'),t('Lower the threshold from 1 to 0. Each new pair of false alarm and detection rates adds a point to the ROC curve.','从 1 到 0 逐渐降低阈值，一组组误报率与检出率在平面上描出 ROC 曲线。'))}
   ${rocStage(3,t('Measure the area','计算曲线下面积'),t('Integrate detection rate over the full false alarm range. The shaded area summarizes all these choices.','沿误报率这条横轴，对检出率积分。整片阴影把各工作点的表现汇总为一个数。'))}
  </div>
  <div class="demo-control">${playback('roc')}<label for="roc-range">${t('Walkthrough','动画进度')}</label><input id="roc-range" type="range" min="0" max="100" step=".01" value="100"><button class="replay" type="button" data-replay aria-label="${t('Replay from the beginning','从头播放')}">${icon('restart')}</button>${figRef('xc-steps')}</div>
  <small class="formula">${t('Illustrative ROC','示意曲线')} · ${t('False positive rate','误报率')} FPR = 1 − τ &nbsp;·&nbsp; ${t('True positive rate','检出率')} TPR = 1 − τ³</small>
  <p class="takeaway">${t('The ranking interpretation matters here. An AUC of 0.75 means that a randomly chosen positive outranks a randomly chosen negative 75% of the time, counting a tie as half a win. This tells us something about the scoring model before a threshold is chosen.','为什么可以这样训练？ROC 曲线下的面积还有一个排序解释。AUC 为 0.75 表示，随机取一对正、负样本，正样本排在负样本前面的概率是 75%（同分按一半计）。即使不知道将来会选哪个阈值，也能学习这种排序能力。')}</p>
 </section>`;
}
function policyPanel(type,label,title,description,symbol,min,max,step,v,chart){
 return `<article class="frame policy" id="${type}">
  <span>${label}</span><h3>${title}</h3>
  <svg class="chart" viewBox="0 0 350 178" aria-hidden="true">${chart}</svg>
  <label><b>${symbol}</b><input type="range" min="${min}" max="${max}" step="${step}" value="${v}" aria-label="${title}"><output>${v}</output></label>
  <p>${description}</p>
 </article>`;
}
function distributions(){
 return [0,1].map(j=>{
  let d='M41 143';
  for(let i=0;i<=100;i++)d+=`L${41+2.75*i} ${(143-115*Math.exp(-.5*((i-(j?69:32))/14)**2)).toFixed(2)}`;
  return `<path stroke="${j?'currentColor':'var(--soft)'}" stroke-width="2.4" fill="${j?'currentColor':'var(--soft)'}" fill-opacity=".16" d="${d}"/>`;
 }).join('');
}
function agentTree(){
 const levels=[[90],[44,136],[23,65,115,157],[33,78,143],[54,122],[90]];
 return levels.map((row,i)=>`<g class="tree-level" data-depth="${i}">
 ${!i?'':row.map((y,k)=>levels[i-1].map((p,j)=>{
  if(Math.abs(p-y)>47)return '';
  return `<path d="M${24+(i-1)*60} ${p}l60 ${y-p}" stroke="currentColor" stroke-width="2" fill="none" stroke-dasharray="${i>2&&j!==k?'4 4':'none'}"/>`;
 }).join('')).join('')}
 ${row.map(y=>`<circle cx="${24+i*60}" cy="${y}" r="8" stroke="var(--panel)" stroke-width="2" fill="currentColor"/>`).join('')}</g>`).join('');
}
function policyLab(){
 return `<section class="panel lab policies" id="agents">
  <div class="lab-head"><h2>${t('XCurve for LLMs and agents','LLM 与智能体时代的 XCurve')}</h2><div class="demo-links">${figRef('xc-agents')}${playback('policies')}</div></div>
  <div class="argument">
   <p>${t('A classifier applies a threshold to a score it has already produced. In a language model, the decision rule also shapes what comes next. Temperature changes which word is sampled. That word becomes context for every later prediction. For an agent, a larger budget can make an extra search or verification step possible.','分类器先给出分数，阈值决定如何使用这个分数。语言模型的决策还会改变下一步所面对的问题。温度影响采样到哪个词，这个词又会成为后续预测的条件。对智能体而言，多一点预算，可能就多一次搜索、验证或纠错的机会。')}</p>
   <p>${t('Which model is better if one solves more tasks on the first try and the other improves faster with more attempts? A leaderboard at one budget can hide that reversal. We can hold the weights fixed, plot task success against inference cost and compare areas over the cost range a service can afford.','一个模型首次作答的成功率更高，另一个模型在多次尝试后提升更快，究竟该选谁？只在一个预算下排名，就可能看不到二者优势的反转。沿用 XCurve 的思路，可以固定权重，画出任务成功率随推理成本变化的曲线，再比较实际可承受的成本区间内的面积。')}</p>
  </div>
  <div class="triptych" id="policies">
   ${policyPanel('threshold',t('Classifier','判别模型'),t('Decision threshold','分类阈值'),t('Move the cutoff between the negative and positive score distributions.','移动分数阈值，观察正负两类分布中哪些样本会被判为正例。'),'τ',.1,.9,.01,.54,graphGrid()+distributions()+`<path class="cut" d="M0 12V144" stroke="var(--apricot)" stroke-width="3" stroke-dasharray="5 4"/><text x="78" y="164">${t('Negative','负类')}</text><text x="217" y="164">${t('Positive','正类')}</text>`)}
   ${policyPanel('temperature',t('Language model','语言模型'),t('Sampling temperature','采样温度'),t('Raise T to spread probability across more candidate tokens.','升高温度，概率质量从最有把握的词元分散到更多候选词元。'),'T',.2,2,.01,.75,graphGrid()+Array.from({length:5},(_,i)=>`<rect class="prob" x="${57+i*54}" rx="6" width="30" fill="currentColor" opacity="${1-i*.12}"/><text x="${62+i*54}" y="163">w${i+1}</text>`).join(''))}
   ${policyPanel('budget',t('Agent','智能体'),t('Reasoning budget','推理预算'),t('More steps let the agent explore deeper branches at a higher inference cost.','预算越大，智能体可以探索越深的分支，同时也会增加推理成本。'),'B',1,5,1,3,agentTree())}
  </div>
  <small class="formula">${t('These diagrams illustrate what each parameter controls. Drag a slider to explore it.','以上为参数作用示意。拖动滑块可单独调整每个参数。')}</small>
 </section>`;
}


function utilityLab(){
 return `<section class="panel lab utility" id="utility">
  <div class="lab-head"><h2>UtilityBench</h2></div>
  <div class="split">
   <div><h3>${t('When should a model abstain?','模型何时应该拒答？')}</h3>
   <p>${t('UtilityBench pairs 7,500 answerable questions with 7,500 that call for abstention. A correct answer or a justified refusal earns one point. Mistakes and unnecessary refusals carry different costs.','UtilityBench 包含 7,500 道可回答问题和 7,500 道应拒答问题。答对和合理拒答都得 1 分，答错和无谓拒答则承担不同代价。')}</p>
   <p>${t('Rank the responses, retain the top fraction τ and replace the rest with refusals. Plot mean utility against τ. Normalizing the area between shared reference bounds gives UtilityAUC.','按分数排序，保留前 τ 比例的原始响应，将其余响应替换为拒答。以保留比例为横轴、平均效用为纵轴，计算曲线面积，再用共同上下界归一化，得到 UtilityAUC。')}</p>
   ${figCard('xc-utility')}</div>
   <div class="frame costs">
    <h3>${t('Answerable question','可回答问题')}</h3>
    <p>${t('What probability of being correct makes answering worthwhile?','候选答案的正确概率达到多少时，作答更划算？')}</p>
    ${[['loss',t('Wrong answer','错答代价'),'L',9,20],['refuse',t('Unnecessary refusal','无谓拒答代价'),'Cᵣ',2,5]].map(([id,label,variable,value,max])=>`<label>${label} · ${variable}<input type="range" id="${id}" min="${id==='loss'?5:0}" max="${max}" value="${value}"><output>${value}</output></label>`).join('')}
    <div class="decision"><span>${t('Answer if','作答条件')} &nbsp; p ≥ </span><output id="required">70%</output></div>
    <div class="decision-bar"></div>
    <div class="legend"><span>${t('Abstain','拒答')}</span><span>${t('Answer','作答')}</span></div>
    <small class="formula">p ≥ (L − Cᵣ) / (1 + L)</small>
   </div>
  </div>
  <div class="split ranking">
   <div><h3>${t('Same answers, different rankings','回答不变，为什么排名变了？')}</h3>
   <p>${t('In UtilityBench we kept every response and score fixed, then changed only the cost of needless refusals. Rankings stayed fairly stable between 0.5 and 4 and shifted visibly at 8. Follow one color across the chart to see a model move.','在 UtilityBench 实验中，我们固定所有模型的回答与分数，只改变无谓拒答的代价。代价从 0.5 增至 4 时，排名总体稳定，增至 8 时开始明显重排。沿同一种颜色从左向右看，就能看到一个模型的名次如何变化。')}</p>
   <p>${t('If a human can easily take over, caution costs little. When review capacity is scarce, repeatedly handing back answerable questions can make the same model less useful.','人工接手很方便时，谨慎拒答的代价较低。当人工复核资源紧张时，把本可回答的问题频繁推给人，反而会降低系统的实际效用。')}</p></div>
   ${figCard('xc-ranking')}
  </div>
 </section>`;
}
// The same example links the error, the online feedback and the offline alternative.
function kdRoute(step){
 const offline=step===2,online=step===1;
 const join=(shape,color,order)=>`<path class="kd-edge kd-${color}" style="--order:${order}" d="${shape}" pathLength="1"/>`;
 const node=(col,row,content,order,kind='',note='')=>`<div class="kd-node kd-${kind}${col===7?' kd-end':''}${col===3?' kd-sign':''}" style="grid-column:${col};grid-row:${row};--order:${order}"><b>${content}</b>${note?`<small>${note}</small>`:''}</div>`;
 const yes=t('Over budget','超出预算'),no=t('Within budget','预算够用');
 const score=online?t('Scored','教师评分'):'';
 const alternative=offline?t('24 plus 3 gives 27. Both “over budget” and “2 over” are valid wordings.','24 加 3 得 27，“超出预算”和“超出 2 元”两种表述都对。'):t('24 plus 3 gives 27, over budget. Subtracting 3 by mistake gives 21, within budget.','24 加 3 得 27，超出预算。误减 3 得 21，就会得出预算够用的错误结论。');
 return `<div class="kd-fork kd-scene-${step}" role="img" aria-label="${alternative}">
  <svg viewBox="0 0 100 100" preserveAspectRatio="none">
   ${offline?
    join('M8 50H31','ref',1)+join('M31 50H54','ref',3)+join('M54 50 C69 50 64 25 85 25','alt',5)+join('M54 50 C69 50 64 75 85 75','alt',5):
    join('M8 50 C18 50 18 25 31 25','ref',1)+join('M31 25H54','ref',3)+join('M54 25H85','ref',5)+join('M8 50 C18 50 18 75 31 75','err',1)+join('M31 75H54','err',3)+join('M54 75H85','err',5)}
  </svg>
  ${node(1,'1/3','¥24',0,'start',score)}
  ${node(3,offline?'1/3':1,'+ 3',2,'ref',offline?'Bridge':'')}
  ${node(5,offline?'1/3':1,'¥27',4,'ref')}
  ${node(7,1,yes,6,offline?'alt':'ref',offline?'Garden':t('Correct','正确'))}
  ${offline?node(7,2,t('¥2 over','超出 2 元'),6,'alt','Garden'):
    node(3,2,'− 3',2,'err',score)+node(5,2,'¥21',4,'err',score)+node(7,2,no,6,'err',score||t('Incorrect','错误'))}
 </div>`;
}
function kdStory(){
 const scenes=[
  [t('A wrong turn','一步之差'),t('One sign changes the answer','错一个符号，结论就反了'),
   t('The student must add the fee. If it writes “−”, the next calculation uses that sign. Even when the arithmetic is correct, the student concludes that ¥25 is enough.','手续费应当加上去。如果学生模型先写了“−”，下一步就会沿着这条思路做减法。即使减法算对了，它也会得出“25 元够用”的错误结论。')],
  [t('Online OPD','在线 OPD'),t('The teacher follows the student','跟着学生实际走过的路教'),
   t('In on-policy distillation (OPD), the student writes a solution. The teacher scores each next choice given what the student has written, even on the lower path. Training must repeatedly generate new solutions.','在线同策略蒸馏（OPD）让学生自己写解题过程。哪怕学生走到下方的错误分支，教师也会根据它已经写下的内容，评价下一步的选择。训练中需要反复生成新的解题过程。')],
  [t('Offline training','离线逼近'),t('Fix the sign, allow different wording','严控加减号，放宽措辞'),
   t('Reuse the teacher’s solution. At a critical choice (Bridge), a hard label reinforces “+”. Where several phrasings work (Garden), soft labels preserve those options. The student can train without generating fresh solutions.','反复使用教师预先写好的题解。关键分叉（Bridge）用硬标签强化“+”这个选择。措辞灵活处（Garden）用软标签保留多种合理表达。训练时学生无需反复生成题解。')]
 ];
 return `<div class="kd-story" id="trajectory" data-stage="0">
  <div class="kd-steps" role="group" aria-label="${t('Distillation walkthrough','蒸馏过程演示')}">
   ${scenes.map(([label],i)=>`<button type="button" data-kd-step="${i}" aria-pressed="${!i}" aria-controls="kd-scene-${i}"><span>0${i+1}</span>${label}</button>`).join('')}
   <button type="button" class="kd-play" aria-label="${t('Play walkthrough','播放演示')}">${icon('play')}</button>
  </div>
  <div class="kd-scenes">
   ${scenes.map(([,title,explanation],i)=>`<div class="kd-scene" id="kd-scene-${i}" aria-hidden="${!!i}">
    <div class="kd-example"><div class="kd-prompt">${t('A ticket costs ¥24 plus a ¥3 fee. Is ¥25 enough?','票价 24 元，另收 3 元手续费。带 25 元够吗？')}</div>
      ${kdRoute(i)}
    </div>
    <div class="kd-tell"><h3>${title}</h3><p>${explanation}</p></div>
   </div>`).join('')}
  </div>
 </div>`;
}
function kdBench(){
 const results=[
  [t('Offline','离线'),t('Soft','软监督'),23.3],
  [t('Offline','离线'),t('Hybrid','混合监督'),26.3],
  [t('Online','在线'),t('Soft','软监督'),27.4],
  [t('Online','在线'),t('Hybrid','混合监督'),27.8]
 ];
 return `<div class="kd-results">
   <div><h3>${t('How much time did training save?','每步训练节省多少时间？')}</h3>
    <div class="kd-speed"><strong>9.7×</strong>${t('faster per step in the reported experiment','报告实验中的单步加速比')}</div>
    ${[['OPD',147.83],['Bridge–Garden',15.24]].map(([name,time])=>`<div class="kd-bar">${name}<i aria-hidden="true"><span style="width:${100*time/147.83}%"></span></i><b>${time} s</b></div>`).join('')}
    <small>${t('Step times depend on hardware and training configuration.','单步耗时随硬件和训练配置而变化。')}</small>
   </div>
   <div><h3>${t('How close did the student get?','离线效果离在线还有多远？')}</h3>
    <p>${t('On Llama 8B → 1B, mixing labels lifted the offline average by 3.0 points, to within 1.1 points of online soft supervision.','在 Llama 8B → 1B 实验中，混合监督使离线平均分提高 3.0 分，与在线软监督相差 1.1 分。')}</p>
    ${results.map(([mode,target,value])=>`<div class="kd-bar">${mode} · ${target}<i aria-hidden="true"><span style="width:${value}%"></span></i><b>${value}</b></div>`).join('')}
    <small>${t('Mean score across BBH, MMLU, ARC-C and ThmQA.','取 BBH、MMLU、ARC-C 和 ThmQA 四项任务的平均分。')}</small>
   </div>
  </div>`;
}
function distillationLab(){
 const bg=PAPERS.find(p=>keyOf(p)==='Wang2026bridgegarden');
 return `<section class="panel lab distill" id="efficiency">
  <div class="lab-head"><div><span class="kicker">${icon('branch')}${t('Efficient language models','高效大模型')}</span>
   <h2>${t('Approximating OPD with offline training','用离线训练逼近 OPD 的效果')}</h2></div></div>
  <p class="lede">${t('In on-policy distillation (OPD), the teacher gives feedback on the student’s own reasoning. Generating fresh solutions throughout training makes that feedback expensive. How close can we get to OPD’s performance using only solutions prepared in advance by the teacher? We use hard labels where a mistake would change the reasoning path and soft labels where several continuations work equally well.','同策略蒸馏（OPD）让教师针对学生自己生成的推理过程给出反馈，代价是训练中需要反复采样。只用教师预先生成的题解，能否逼近 OPD 的效果？我们的思路是根据每一步对后续推理的影响来分配监督信号。一步走错就会改变推理路径的地方，用硬标签明确目标。允许多种正确续写的地方，用软标签保留选择空间。')}</p>
  ${kdStory()}
  <div class="lab-head kd-paper"><div><span class="kicker">ICML 2026</span><h3>${t('Why mixing hard and soft labels works','为什么硬标签和软标签能互补？')}</h3></div>${paperLinks(bg)}</div>
  <p>${t('The Bridge–Garden analysis measures how much a choice at a given position affects later errors. This local risk sensitivity, κ(s), helps explain why mixing hard and soft labels can reduce exposure bias, the gap between learning from the teacher’s text and continuing from the student’s own text.','Bridge–Garden 用局部风险敏感度 κ(s) 衡量某个位置的选择会在多大程度上影响后续错误。学生训练时读的是教师写的内容，推理时接着自己写的内容往下生成，这种差异会带来曝光偏差。我们的分析解释了为什么混合两类标签有助于减小这一偏差。')}</p>
  ${kdBench()}
  <div class="gallery kd-figs">
   <div>${figCard('kd-token-risk')}<p>${t('Darker reds mark choices with more downstream impact, such as the meeting time, a number or an operator.','图中越红的位置，对后续影响越大，例如会议时间、代入的数值和程序里的运算符。')}</p></div>
   <div>${figCard('kd-hybrid')}<p>${t('On Qwen2.5 7B → 3B, hybrid supervision increased training error by 0.022 but reduced exposure bias from 0.050 to 0.018. Average accuracy rose by about 1.7 percentage points.','在 Qwen2.5 7B → 3B 实验中，混合监督的训练误差增加了 0.022，曝光偏差却从 0.050 降至 0.018，平均准确率提高约 1.7 个百分点。')}</p></div>
  </div>
 </section>`;
}
function mountDistill(signal){
 const demo=document.getElementById('trajectory');
 if(!demo)return;
 const controls=[...demo.querySelectorAll('[data-kd-step]')];
 const panels=[...demo.querySelectorAll('.kd-scene')];
 const toggle=demo.querySelector('.kd-play');
 const durations=[9500,12000,12000];
 let step=0,elapsed=0,playing=!reduced.matches,inView=false,last=0,frame=0;
 function show(i){
  step=i;elapsed=0;
  demo.dataset.stage=i;
  controls.forEach((button,k)=>{
   button.setAttribute('aria-pressed',String(i===k));
   panels[k].setAttribute('aria-hidden',String(i!==k));
  });
  controls[i].style.setProperty('--kd-progress',0);
 }
 function advance(time){
  elapsed+=Math.max(0,Math.min(125,time-last));last=time;
  if(elapsed>=durations[step])show((step+1)%controls.length);
  controls[step].style.setProperty('--kd-progress',elapsed/durations[step]);
  frame=requestAnimationFrame(advance);
 }
 function update(){
  cancelAnimationFrame(frame);
  const active=playing&&inView&&!document.hidden;
  if(active)demo.classList.add('kd-running');
  demo.classList.toggle('kd-paused',!active);
  toggle.innerHTML=icon(playing?'pause':'play');
  toggle.title=playing?t('Pause walkthrough','暂停演示'):t('Play walkthrough','播放演示');
  toggle.setAttribute('aria-label',toggle.title);
  if(active){last=performance.now();frame=requestAnimationFrame(advance)}
 }
 function choose(i){playing=false;demo.classList.remove('kd-running');show(i);update()}
 controls.forEach((button,i)=>{
  button.addEventListener('click',()=>choose(i),{signal});
  button.addEventListener('keydown',event=>{
   if(!['ArrowLeft','ArrowRight','End','Home'].includes(event.key))return;
   event.preventDefault();
   const n=controls.length;
   const target=event.key==='Home'?0:event.key==='End'?n-1:(i+n+(event.key==='ArrowRight'?1:-1))%n;
   controls[target].focus();choose(target);
  },{signal});
 });
 toggle.addEventListener('click',()=>{playing=!playing;update()},{signal});
 reduced.addEventListener('change',()=>{playing=!reduced.matches;update()},{signal});
 document.addEventListener('visibilitychange',update,{signal});
 let observer;
 if('IntersectionObserver' in window){
  observer=new IntersectionObserver(entries=>{
   if(signal.aborted)return;
   inView=entries.some(entry=>entry.isIntersecting&&entry.intersectionRatio>=.25);update();
  },{threshold:.25});
  observer.observe(demo);
 }else inView=true;
 signal.addEventListener('abort',()=>{observer?.disconnect();cancelAnimationFrame(frame)},{once:true});
 update();
}
function abkdLab(){
 const byKey=k=>PAPERS.find(p=>keyOf(p)===k);
 return `<section class="panel lab" id="abkd">
  <div class="lab-head"><div><span class="kicker">ICML 2025 · Oral <span class="percentage">${byKey('wang2025abkd').rate}</span></span><h2>${t('Which predictions deserve more attention?','蒸馏时，哪些预测更值得关注？')}</h2></div>${paperLinks(byKey('wang2025abkd'))}</div>
  <div class="split"><div><p>${t('A student may struggle with some predictions and already be confident about others. How should it divide its effort between them? In ABKD, the α–β divergence lets us tune the emphasis on difficulty with α and on the student’s confidence with β.','有些预测学生还经常出错，另一些预测它已经很有把握。两者之间，学习精力该怎么分配？在 ABKD 中，我们用 α–β 散度分别调节对预测难度（α）和学生置信度（β）的关注程度。')}</p>
  <p>${t('On Dolly, the orange curve for α = 0.2 reaches a higher ROUGE-L score than the purple curve for α = 1.0. The best setting depends on the task.','图中 Dolly 数据集的橙线（α = 0.2）比紫线（α = 1.0）达到更高的 ROUGE-L 分数。合适的参数取决于任务。')}</p>
  ${readMore(['Wang2026bridgegarden','li2026topa','wang2025abkd'].map(byKey))}</div>${figCard('kd-abkd')}</div>
 </section>`;
}
function research(){
 return `<div class="stack topics">${xcurveLab()}${policyLab()}${utilityLab()}${distillationLab()}${abkdLab()}</div>
 ${imageDialog()}`;
}


// Controllers are scoped to this visit so changing languages or pages stops all animation.
function mountResearch(signal){
 const main=$('main');
 const dom=(parent,s)=>parent.querySelector(s);
 mountDistill(signal);
 const walk=$('roc'),progress=$('roc-range'),sweep=dom(walk,'.sweep'),point=dom(walk,'.moving'),area=dom(walk,'.area-scan');
 const readout=dom(walk,'.plot-2 .reading');
 const duration=11400;
 function paintROC(){
  const v=Number(progress.value),clamp=x=>Math.max(0,Math.min(1,x));
  const x=clamp((v-13)/42),y=1-(1-x)**3,filled=clamp((v-57)/27);
  const phase=v<13?'1':v<57?'2':'3';
  if(walk.dataset.phase!==phase)walk.dataset.phase=phase;
  sweep.setAttribute('width',275*x);
  point.setAttribute('transform',`translate(${41+275*x},${143-123*y})`);
  readout.value='τ = '+(1-x).toFixed(2);
  area.setAttribute('width',275*filled);
 }
 function paintPolicies(){
  for(const el of $('policies').children){
   const v=Number(dom(el,'input').value);
   dom(el,'output').value=el.id==='budget'?v:v.toFixed(2);
   if(el.id==='threshold')dom(el,'.cut').setAttribute('transform',`translate(${41+275*v},0)`);
   if(el.id==='temperature'){
    const weights=[1.9,1.3,1,.5,.1].map(x=>Math.exp(x/v));
    const sum=weights.reduce((a,b)=>a+b,0);
    el.querySelectorAll('.prob').forEach((bar,i)=>{
     const height=123*weights[i]/sum;
     bar.setAttribute('height',height);bar.setAttribute('y',143-height);
    });
   }
   if(el.id==='budget')el.querySelectorAll('.tree-level').forEach(g=>g.classList.toggle('pending',+g.dataset.depth>v));
  }
 }
 function paintUtility(){
  const l=+$('loss').value,c=+$('refuse').value,cut=(l-c)/(1+l);
  $('loss').nextElementSibling.value=l;$('refuse').nextElementSibling.value=c;
  $('required').value=(cut*100).toFixed(1).replace(/\.0$/,'')+'%';
  dom(main,'.decision-bar').style.setProperty('--cut',cut*100+'%');
 }
 const active=new Set(),controllers={};
 let timer=0;
 function tick(now){
  timer=requestAnimationFrame(tick);
  for(const id of active){
   const ctrl=controllers[id];
   if(!ctrl.playing)continue;
   ctrl.time+=Math.max(0,Math.min(110,now-ctrl.last));
   ctrl.last=now;
   ctrl.draw(ctrl.time);
  }
 }
 function schedule(){
  cancelAnimationFrame(timer);
  if([...active].some(id=>controllers[id].playing))timer=requestAnimationFrame(tick);
 }
 function play(id,running){
  const control=controllers[id];
  control.playing=running;control.last=performance.now();
  control.button.innerHTML=icon(running?'pause':'play');
  control.button.setAttribute('aria-label',running?t('Pause animation','暂停动画'):t('Play animation','播放动画'));
  schedule();
 }
 const cycle=time=>(1-Math.cos(2*Math.PI*time))/2;
 function setInput(parent,n){dom($(parent),'input').value=n}
 function register(id,draw,initial=0){
  const button=dom(main,`[data-play="${id}"]`);
  controllers[id]={button,draw,time:initial};
  play(id,!reduced.matches);
 }
 register('roc',time=>{
  progress.value=(time%duration)/duration*100;paintROC();
 });
 if(!reduced.matches)progress.value=0;
 register('policies',time=>{
  setInput('threshold',.22+.56*cycle(time/6700));
  setInput('temperature',.23+1.75*cycle(time/8400));
  setInput('budget',1+Math.round(4*cycle(time/9200)));paintPolicies();
 },2700);

 const demos=Object.keys(controllers);
 let observer;
 if('IntersectionObserver' in window){
  observer=new IntersectionObserver(entries=>{
   for(const entry of entries){
    const id=entry.target.id;
    if(signal.aborted)return;
    if(entry.isIntersecting){controllers[id].last=performance.now();active.add(id)}
    else active.delete(id);
   }
   schedule();
  });
  for(const id of demos)observer.observe($(id));
 }else{demos.forEach(id=>active.add(id));schedule()}
 paintROC();paintPolicies();paintUtility();
 main.addEventListener('input',e=>{
  if(e.target.id==='roc-range'){play('roc',false);controllers.roc.time=+progress.value*duration/100;paintROC()}
  if(e.target.closest('#policies')){play('policies',false);paintPolicies()}
  if(e.target.closest('.costs'))paintUtility();
 },{signal});
 main.addEventListener('pointerdown',e=>{
  if(e.target.matches('#roc-range'))play('roc',false);
  if(e.target.matches('#policies input'))play('policies',false);
 },{signal});
 main.addEventListener('click',e=>{
  const btn=e.target.closest('button,a');
  if(!btn)return;
  const {play:id,section}=btn.dataset;
  if(section&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
   e.preventDefault();e.stopPropagation();
   query.set('topic',section);
   if(!onefile&&location.hash)history.replaceState(null,'',location.pathname+location.search);
   syncURL(true);
   $(section).scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
  }
  if(id)play(id,!controllers[id].playing);

  if(btn.hasAttribute('data-replay')){
   controllers.roc.time=0;progress.value=0;paintROC();play('roc',true);
  }
 },{signal});
 reduced.addEventListener('change',()=>{demos.forEach(id=>play(id,!reduced.matches));if(reduced.matches){progress.value=100;paintROC()}},{signal});
 signal.addEventListener('abort',()=>{observer?.disconnect();cancelAnimationFrame(timer)},{once:true});
}
