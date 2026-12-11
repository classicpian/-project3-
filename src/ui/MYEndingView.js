import {MY_CERT_IDS} from '../logic/MYShopService.js';
import {MYPlayAIGlassesCaught} from './MYAIGlassesCaughtView.js';
import {MYPlayEndingPrelude} from './MYEndingPrelude.js';
export const MY_ENDING_SCENES={
 BIG_TECH:{file:'ending-big_tech.png',tone:'gold',chapter:'완성한 나의 커리어',lines:['기다리던 최종 합격 통보를 받았다.','대기업 개발자로 첫 출근을 했다.']},
 SME:{file:'ending-sme.png',tone:'green',chapter:'꾸준함의 결실',lines:['IT 기업에 합격했다.','개발팀에 합류해 첫 업무를 시작했다.']},
 STARTUP:{file:'ending-founder.png',tone:'gold',chapter:'나만의 첫 서비스',lines:['쌓아 온 경험으로 나만의 서비스를 만들었다.','1인 개발과 스타트업이라는 새로운 도전을 시작했다.']},
 GRAD_SCHOOL:{file:'ending-grad_school.png',tone:'blue',chapter:'끝나지 않은 탐구',lines:['졸업 후 대학원 진학을 선택했다.','컴퓨터공학 연구실에서 연구를 시작했다.']},
 UNEMPLOYED:{file:'ending-unemployed.png',tone:'rust',chapter:'다음 도약을 위한 준비',lines:['졸업 후 나의 진로를 다시 돌아봤다.','부족한 역량을 채우며 다음 도전을 준비한다.']},
 BANKRUPT:{file:'ending-bankrupt.png',tone:'rust',chapter:'멈춰 버린 대학 생활',lines:['학비 또는 월세를 납부할 돈이 부족했다.','생활비를 감당하지 못해 학업을 중단했다.']},
 BURNOUT:{file:'ending-burnout.png',tone:'rust',chapter:'잠시 멈춰야 할 때',lines:['몸과 마음이 더 이상 버티지 못했다.','학업을 멈추고 회복을 위한 시간을 갖기로 했다.']},
 EXPELLED_CHEATING:{file:'ending-EXPELLED_CHEATING.png',tone:'rust',chapter:'돌이킬 수 없는 선택',lines:['시험 중 AI 안경 사용이 적발됐다.','부정행위로 퇴학 처분을 받았다.']}
};
for(const [legacy,current]of Object.entries({big_tech:'BIG_TECH',sme:'SME',startup:'STARTUP',founder:'STARTUP',grad_school:'GRAD_SCHOOL',unemployed:'UNEMPLOYED',bankrupt:'BANKRUPT'}))MY_ENDING_SCENES[legacy]=MY_ENDING_SCENES[current];
const MY_ENDING_RULE_LABELS={BIG_TECH:['학점 4.5','대회 수상 4회','자격증 7종','토익 900점'],STARTUP:['대회 수상 1회','수상·자격증 합계 2','소지금 300만 원'],GRAD_SCHOOL:['학점 3.8','지능 1,600'],SME:['학점 3.0','수상·자격증 1개 또는 토익 750점']};

function MYNode(tag,cls,text){const node=document.createElement(tag);node.className=cls;if(text!==undefined)node.textContent=text;return node;}
function MYStatIcon(label){const image=MYNode('img','ending-stat-icon');image.src='assets/'+({'학점':'icon-study.png','지능':'icon-intelligence.png','대회 수상':'shop-certificate.svg','자격증':'shop-certificate.svg','토익':'shop-toeic_ticket.svg','소지금':'icon-money.png'}[label]);image.alt='';return image;}
function MYEndingSummary(state){
 const raw=state.bState||{},records=raw.academicRecords||[],awards=raw.awards||[];
 const gpa=records.length?records.reduce((sum,r)=>sum+Number(r.gradePoint),0)/records.length:null;
 const wins=new Set(awards.filter(id=>/^HACKATHON:[1-4]:(5|11)$/.test(id)));
 for(const r of raw.competitionRecords||[])if(r.won)wins.add(r.id);
 const winCount=wins.size+awards.filter(id=>id==='HACKATHON').length;
 return [['학점',gpa===null?'—':gpa.toFixed(2)+' / 4.5'],['지능',Number(state.player.intelligence||0).toLocaleString('ko-KR')],['대회 수상',winCount+'회'],['자격증',new Set(awards.filter(id=>MY_CERT_IDS.includes(id))).size+' / 7종'],['토익',(state.player.toeicScore||0)+'점'],['소지금',state.player.money.toLocaleString('ko-KR')+'원']];
}
function MYPlayTrueEndingAnnouncement(reduceMotion=false){
 return new Promise(resolve=>{
  const dialog=MYNode('dialog','true-ending-announcement');dialog.setAttribute('aria-label','진엔딩 발생');
  if(reduceMotion)dialog.classList.add('reduce-motion');
  const light=MYNode('div','true-ending-light'),card=MYNode('div','true-ending-title');
  card.append(MYNode('span','true-ending-star','✦'),MYNode('small','','TRUE ENDING'),MYNode('h2','','진엔딩 발생!'),MYNode('span','true-ending-line',''));
  const skip=MYNode('button','true-ending-skip','계속');skip.type='button';dialog.append(light,card,skip);document.body.append(dialog);
  let done=false,timer;function MYFinish(){if(done)return;done=true;clearTimeout(timer);dialog.close();dialog.remove();resolve();}
  skip.addEventListener('click',MYFinish);dialog.addEventListener('cancel',event=>{event.preventDefault();MYFinish();});dialog.showModal();timer=setTimeout(MYFinish,reduceMotion?900:2400);
 });
}
export function MYEndingImageLayout(frameWidth,frameHeight,width,height){
 const contain=Math.min(width/frameWidth,height/frameHeight),cover=Math.max((width+32)/frameWidth,(height+32)/frameHeight);
 return {foreground:{x:(width-frameWidth*contain)/2,y:(height-frameHeight*contain)/2,width:frameWidth*contain,height:frameHeight*contain},background:{x:(width-frameWidth*cover)/2,y:(height-frameHeight*cover)/2,width:frameWidth*cover,height:frameHeight*cover}};
}
export async function MYPlayEnding(ending,state,reduceMotion=false,options={}){
 const rule=MY_ENDING_SCENES[ending.id];if(!rule)return Promise.resolve();
 if(ending.id==='EXPELLED_CHEATING'){const nextArt=new Image();nextArt.src='assets/'+rule.file;await MYPlayAIGlassesCaught(reduceMotion);await nextArt.decode?.().catch(()=>{});}
 else await MYPlayEndingPrelude(ending,state,reduceMotion);
 if(ending.id==='BIG_TECH'||ending.id==='big_tech')await MYPlayTrueEndingAnnouncement(reduceMotion);
 return new Promise(resolve=>{
  const dialog=MYNode('dialog','ending-cinematic');dialog.dataset.tone=rule.tone;dialog.setAttribute('aria-label',ending.title+' 엔딩');
  const stage=MYNode('div','ending-cinematic-stage'),canvas=MYNode('canvas','ending-canvas');canvas.width=640;canvas.height=430;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',ending.title+' 장면');
  const curtain=MYNode('div','ending-curtain');curtain.append(MYNode('small','',state.completedWeeks>=192?'GRADUATION':'LAST CHAPTER'),MYNode('strong','',rule.chapter));
  const caption=MYNode('p','ending-story',''),seal=MYNode('div','ending-final-seal');seal.append(MYNode('small','',ending.id==='BIG_TECH'||ending.id==='big_tech'?'TRUE ENDING · 진엔딩':'나의 대학 생활, 그 결말은'),MYNode('h2','',ending.title),MYNode('p','',ending.description.replaceAll('평점','학점')));
  stage.append(canvas,curtain,caption);const panel=MYNode('div','ending-cinematic-panel');panel.append(stage,seal);
  const summary=MYNode('div','ending-final-stats');for(const [label,value]of MYEndingSummary(state)){const item=MYNode('div','');item.append(MYStatIcon(label),MYNode('small','',label),MYNode('strong','',value));summary.append(item);}panel.append(summary);
  const controls=MYNode('div','ending-cinematic-controls'),skip=MYNode('button','','연출 건너뛰기'),confirm=MYNode('button','primary-button',options.confirmLabel||'결과 확인');skip.type=confirm.type='button';confirm.disabled=true;controls.append(skip,confirm);panel.append(controls);dialog.append(panel);document.body.append(dialog);
  let loaded=false,missing=false,done=false,revealed=false,startTime,frame,sceneIndex=0,resizeObserver;const image=new Image(),ctx=canvas.getContext('2d');let watchdog;
  function MYDraw(index,time=0){sceneIndex=index;const ratio=Math.min(2,window.devicePixelRatio||1),width=Math.max(1,Math.round(stage.clientWidth*ratio)),height=Math.max(1,Math.round(stage.clientHeight*ratio));if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}ctx.clearRect(0,0,width,height);ctx.fillStyle='#202b26';ctx.fillRect(0,0,width,height);if(!loaded)return;
   const w=missing?image.naturalWidth:image.naturalWidth/2,h=image.naturalHeight;
   // Fill the edge with a subdued blurred extension while preserving the full scene.
   const layout=MYEndingImageLayout(w,h,width,height),back=layout.background,front=layout.foreground;
   ctx.save();ctx.filter='blur('+16*ratio+'px)';ctx.globalAlpha=.5;ctx.drawImage(image,missing?0:index*w,0,w,h,back.x,back.y,back.width,back.height);ctx.restore();
   ctx.imageSmoothingEnabled=false;ctx.drawImage(image,missing?0:index*w,0,w,h,front.x,front.y,front.width,front.height);
   if(!reduceMotion&&!revealed&&time>2400){ctx.save();if(rule.tone!=='rust'){const colors=['#f2d783','#d4e9be','#f6f0d6'];for(let i=0;i<22;i++){ctx.fillStyle=colors[i%3];ctx.globalAlpha=.6;const x=(i*89+time*.009)%width,y=(i*57+time*.045)%height;ctx.fillRect(x,y,4*ratio,7*ratio);}}else{ctx.strokeStyle='#b6c1c1';ctx.globalAlpha=.18;ctx.lineWidth=ratio;for(let i=0;i<18;i++){const x=(i*83)%width,y=(i*71+time*.09)%height;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-3*ratio,y+12*ratio);ctx.stroke();}}ctx.restore();}
  }
  function MYReveal(){if(done||revealed)return;revealed=true;clearTimeout(watchdog);cancelAnimationFrame(frame);dialog.dataset.phase='result';caption.textContent=rule.lines[1];MYDraw(1);confirm.disabled=false;skip.hidden=true;confirm.focus();}
  function MYTick(time){if(done||revealed)return;startTime??=time;const elapsed=time-startTime;dialog.dataset.phase=elapsed<850?'intro':'story';caption.textContent=elapsed<2400?rule.lines[0]:rule.lines[1];MYDraw(elapsed<2400?0:1,elapsed);if(elapsed>=4800){MYReveal();return;}frame=requestAnimationFrame(MYTick);}
  function MYFinish(){if(done||!revealed)return;done=true;resizeObserver?.disconnect();clearTimeout(watchdog);cancelAnimationFrame(frame);dialog.close();dialog.remove();resolve();}
  image.onload=()=>{if(done)return;loaded=true;MYDraw(revealed?1:0);};image.onerror=()=>{if(missing||done)return;missing=true;image.src='assets/shop-certificate.svg';};image.src='assets/'+rule.file;
  skip.addEventListener('click',MYReveal);confirm.addEventListener('click',MYFinish);dialog.addEventListener('cancel',event=>{event.preventDefault();MYReveal();});dialog.showModal();
  resizeObserver=new ResizeObserver(()=>{if(!done)MYDraw(sceneIndex);});resizeObserver.observe(stage);
  const ready=image.decode?.().catch(()=>{});Promise.resolve(ready).then(()=>{if(done||revealed)return;if(reduceMotion){dialog.classList.add('reduce-motion');MYReveal();}else{frame=requestAnimationFrame(MYTick);watchdog=setTimeout(MYReveal,9000);}});
 });
}
function MYCareerArt(file,label){
 const canvas=MYNode('canvas','career-card-art');canvas.width=600;canvas.height=300;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',label);
 const image=new Image();image.onload=()=>{const c=canvas.getContext('2d'),w=image.naturalWidth/2,h=image.naturalHeight;c.fillStyle='#dce5d4';c.fillRect(0,0,600,300);c.save();c.filter='blur(18px)';c.globalAlpha=.42;c.drawImage(image,0,0,w,h,-20,-70,640,480);c.restore();const scale=Math.min(600/w,300/h),dw=w*scale,dh=h*scale;c.imageSmoothingEnabled=false;c.drawImage(image,0,0,w,h,(600-dw)/2,(300-dh)/2,dw,dh);};image.src='assets/'+file;return canvas;
}
function MYBuildCareerSelection(body,state,reduceMotion,onComplete){
 const dialog=body.closest('dialog');dialog?.classList.add('ending-dialog','career-dialog');body.classList.add('career-selector');
 const heading=dialog?.querySelector('h2');if(heading)heading.textContent='졸업 후 진로 선택';
 const header=MYNode('section','career-heading');header.append(MYNode('span','career-kicker','NEXT CHAPTER'),MYNode('h3','','나의 다음 길은?'),MYNode('p','','지금까지 쌓은 기록으로 새로운 출발을 선택하세요.'));body.append(header);
 const stats=MYNode('div','career-records');for(const [label,value]of MYEndingSummary(state)){const cell=MYNode('div','career-record');cell.append(MYStatIcon(label),MYNode('span','',label),MYNode('strong','',value));stats.append(cell);}body.append(stats);
 const raw=state.bState||{},awards=raw.awards||[],records=raw.academicRecords||[];
 const gpa=records.length?records.reduce((n,r)=>n+Number(r.gradePoint),0)/records.length:0;
 const winIds=new Set(awards.filter(id=>/^HACKATHON:[1-4]:(5|11)$/.test(id)));for(const record of raw.competitionRecords||[])if(record.won)winIds.add(record.id);
 const wins=winIds.size+awards.filter(id=>id==='HACKATHON').length,certs=new Set(awards.filter(id=>MY_CERT_IDS.includes(id))).size,toeic=state.player.toeicScore||0;
 const options=[
  {id:'SME',title:'중소·중견 취업',tag:'취업',copy:'개발팀에서 시작하는 첫 커리어',requirements:[['학점 3.0 이상',gpa>=3],['수상·자격증 1개 또는 토익 750점',wins+certs>=1||toeic>=750]]},
  {id:'STARTUP',title:'1인 개발·스타트업',tag:'창업',copy:'내 아이디어를 서비스로 만드는 도전',requirements:[['대회 수상 1회 이상',wins>=1],['수상·자격증 합계 2개 이상',wins+certs>=2],['소지금 300만 원 이상',state.player.money>=3000000]]},
  {id:'GRAD_SCHOOL',title:'대학원 진학',tag:'연구',copy:'더 깊은 배움과 연구로 이어지는 길',requirements:[['학점 3.8 이상',gpa>=3.8],['지능 1,600 이상',state.player.intelligence>=1600]]},
 ];
 const grid=MYNode('div','career-options');grid.setAttribute('role','group');grid.setAttribute('aria-label','졸업 후 진로');let selected=null,playing=false;
 const footer=MYNode('div','career-confirm-bar'),selection=MYNode('strong','career-selected-label','진로를 선택해주세요'),confirm=MYNode('button','career-confirm','이 진로 선택 →');confirm.type='button';confirm.disabled=true;footer.append(selection,confirm);
 const cards=[];
 for(const option of options){
  const ending=state.ending.find(e=>e.id===option.id),card=MYNode('button','career-option'+(ending?'':' is-locked'));card.type='button';card.dataset.endingId=option.id;card.setAttribute('aria-pressed','false');card.setAttribute('aria-disabled',String(!ending));card.setAttribute('aria-label',option.title+(ending?' 선택':' · 조건 미충족'));
  const art=MYNode('div','career-art-wrap'),badge=MYNode('span','career-state',ending?'선택 가능':'조건 미충족');art.append(MYCareerArt(MY_ENDING_SCENES[option.id].file,option.title+' 장면'),badge);card.append(art);
  const copy=MYNode('div','career-option-copy'),title=MYNode('div','career-option-title');title.append(MYNode('span','career-route-tag',option.tag),MYNode('h3','',option.title));copy.append(title,MYNode('p','career-route-copy',option.copy));
  const rules=MYNode('div','career-requirements');for(const [label,ok]of option.requirements){const row=MYNode('div',ok?'is-met':'is-missing');row.append(MYNode('span','career-check',ok?'✓':'−'),MYNode('span','',label));rules.append(row);}copy.append(rules);card.append(copy);
  card.addEventListener('click',()=>{if(!ending||playing)return;selected=ending;for(const entry of cards){const active=entry.card===card;entry.card.setAttribute('aria-pressed',String(active));entry.badge.textContent=active?'✓ 선택됨':entry.available?'선택 가능':'조건 미충족';}selection.textContent=option.title+' 선택';confirm.disabled=false;});cards.push({card,badge,available:!!ending});grid.append(card);
 }
 confirm.addEventListener('click',async()=>{if(!selected||playing)return;playing=true;confirm.disabled=true;for(const entry of cards)entry.card.disabled=true;try{await MYPlayEnding(selected,state,reduceMotion,{confirmLabel:onComplete?'시작 화면으로':'결과 확인'});await onComplete?.(selected);}finally{playing=false;confirm.disabled=false;for(const entry of cards)entry.card.disabled=false;}});
 body.append(grid,footer);requestAnimationFrame(()=>{body.scrollTop=0;if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}});
}
export function MYBuildEndingMenu(body,state,reduceMotion=false,onComplete=null){
 if(state.completedWeeks>=192&&state.ending.some(e=>['SME','STARTUP','GRAD_SCHOOL'].includes(e.id))){MYBuildCareerSelection(body,state,reduceMotion,onComplete);return;}
 body.closest('dialog')?.classList.add('ending-dialog');
 body.classList.add('ending-gallery');
 const intro=MYNode('section','ending-gallery-intro');intro.append(MYNode('small','',state.completedWeeks>=192?'GRADUATION RECORD':'UNIVERSITY LIFE RECORD'),MYNode('h3','',state.player.name+'의 대학 생활'),MYNode('p','',state.ending.length>1?'지금까지의 기록으로 열린 진로예요. 원하는 결말을 선택해 확인하세요.':'대학 생활의 마지막 장을 확인하세요.'));body.append(intro);
 const stats=MYNode('div','ending-menu-stats');for(const [label,value]of MYEndingSummary(state)){const item=MYNode('div','');item.append(MYStatIcon(label),MYNode('small','',label),MYNode('strong','',value));stats.append(item);}body.append(stats);
 const grid=MYNode('div','ending-choice-grid');let playing=false;
 for(const ending of state.ending){const rule=MY_ENDING_SCENES[ending.id],card=MYNode('article','ending-choice');card.dataset.endingId=ending.id;
  if(rule){const art=MYNode('div','ending-choice-art');art.style.backgroundImage='url("assets/'+rule.file+'")';art.setAttribute('role','img');art.setAttribute('aria-label',ending.title+' 장면');card.append(art);}
  const content=MYNode('div','ending-choice-copy');content.append(MYNode('h3','',ending.title),MYNode('p','',ending.description.replaceAll('평점','학점')));const rules=MY_ENDING_RULE_LABELS[ending.id];if(rules){const chips=MYNode('div','ending-rule-chips');for(const label of rules)chips.append(MYNode('span','',label+' 이상'));content.append(chips);}const button=MYNode('button','','결말 보기');button.type='button';button.addEventListener('click',async()=>{if(playing)return;playing=true;grid.querySelectorAll('button').forEach(node=>node.disabled=true);try{await MYPlayEnding(ending,state,reduceMotion,{confirmLabel:onComplete?'시작 화면으로':'결과 확인'});card.classList.add('is-viewed');button.textContent='다시 보기';await onComplete?.(ending);}finally{playing=false;grid.querySelectorAll('button').forEach(node=>node.disabled=false);}});content.append(button);card.append(content);grid.append(card);
 }
 body.append(grid,MYNode('p','ending-unlock','새 회차의 상점에서 AI 안경이 해금됩니다.'));
 requestAnimationFrame(()=>{body.scrollTop=0;const heading=body.closest('dialog')?.querySelector('h2');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}});
 if(state.ending.length===1&&MY_ENDING_SCENES[state.ending[0].id])queueMicrotask(()=>grid.querySelector('button')?.click());
}
