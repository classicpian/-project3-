import {MY_ECONOMY_RULES} from '../logic/MYEconomyService.js';
const MY_PRELUDES={
 BIG_TECH:{file:'ending-big_tech.png',caption:'기다리던 최종 합격 소식이 도착했다.'},
 SME:{file:'ending-sme.png',caption:'첫 사원증을 받고 개발자로 출근한다.'},
 STARTUP:{file:'ending-founder.png',caption:'직접 만든 서비스를 세상에 공개한다.'},
 GRAD_SCHOOL:{file:'ending-grad_school.png',caption:'새로운 연구를 시작할 기회가 열렸다.'},
 UNEMPLOYED:{file:'ending-unemployed.png',caption:'다음 기회를 위해 이력서를 다시 쓴다.'},
 BANKRUPT:{file:'ending-bankrupt.png',caption:'다가온 납부일, 생활을 이어갈 자금이 부족했다.'},
 BURNOUT:{file:'ending-burnout.png',caption:'몸과 마음에 휴식이 필요한 순간이 찾아왔다.'},
};
const MY_LEGACY={big_tech:'BIG_TECH',sme:'SME',startup:'STARTUP',founder:'STARTUP',grad_school:'GRAD_SCHOOL',unemployed:'UNEMPLOYED',bankrupt:'BANKRUPT'};
export function MYEndingPreludeTimeline(id,time,reduceMotion=false){const key=MY_LEGACY[id]||id;if(!MY_PRELUDES[key])return null;const duration=reduceMotion?1200:4400,t=Math.max(0,Number(time)||0);return {id:key,phase:reduceMotion||t>=2700?'resolve':'setup',progress:Math.min(1,t/duration),done:t>=duration};}
function MYNode(tag,className,text){const node=document.createElement(tag);node.className=className;if(text!==undefined)node.textContent=text;return node;}
function MYArt(file){const image=MYNode('img','ep-icon');image.src='assets/'+file;image.alt='';return image;}
function MYSeal(setup,result){const stamp=MYNode('div','ep-seal');stamp.append(MYNode('span','ep-before',setup),MYNode('span','ep-after',result));return stamp;}
export function MYBankruptBill(ending){const reason=ending?.description||'',tuition=reason.includes('학비'),match=reason.match(/(?:학비|월세)\(([\d,]+)원\)/);return {tuition,amount:match?Number(match[1].replaceAll(',','')):tuition?MY_ECONOMY_RULES.baseTuition:MY_ECONOMY_RULES.monthlyRent};}
function MYBuildProp(id,state){
 const wrap=MYNode('div','ep-prop'),name=state.player.name||'플레이어';
 if(id==='BIG_TECH'||id==='GRAD_SCHOOL'){
  const envelope=MYNode('div','ep-envelope'),letter=MYNode('div','ep-letter');letter.append(MYArt(id==='BIG_TECH'?'shop-certificate.svg':'icon-study.png'),MYNode('small','',id==='BIG_TECH'?'채용 결과 안내':'대학원 입학 안내'),MYNode('h2','',id==='BIG_TECH'?'최종 합격 통지서':'대학원 합격 통지서'),MYNode('strong','ep-person',name+' 님'),MYNode('p','',id==='BIG_TECH'?'개발 직군 최종 합격을 축하합니다.':'새로운 연구의 시작을 응원합니다.'),MYSeal('결과 확인 중','합격'));envelope.append(letter,MYNode('div','ep-envelope-flap'));wrap.append(envelope);
 }else if(id==='SME'){
  const badge=MYNode('div','ep-employee');badge.append(MYNode('div','ep-lanyard'),MYNode('small','','DEVELOPMENT TEAM'),MYArt('icon-intelligence.png'),MYNode('h2','',name),MYNode('p','','신입 개발자'),MYSeal('입사 준비','첫 출근'));wrap.append(badge);
 }else if(id==='STARTUP'){
  const terminal=MYNode('div','ep-terminal'),bar=MYNode('div','ep-terminal-bar');bar.append(MYNode('span','','● ● ●'),MYNode('strong','','나의 첫 서비스'));terminal.append(bar,MYNode('p','ep-command','> build project'),MYNode('p','ep-terminal-line','✓ 빌드 완료'),MYNode('p','ep-command','> deploy service'));const progress=MYNode('div','ep-deploy-track');progress.append(MYNode('span',''));terminal.append(progress,MYSeal('배포 중…','서비스 공개!'));wrap.append(terminal);
 }else if(id==='UNEMPLOYED'){
  const pages=MYNode('div','ep-applications');for(const label of ['서류 전형 결과','채용 결과 안내']){const paper=MYNode('div','ep-old-application');paper.append(MYNode('strong','',label),MYNode('span','','불합격'));pages.append(paper);}const resume=MYNode('div','ep-resume');resume.append(MYArt('icon-study.png'),MYNode('h2','','다시 쓰는 이력서'),MYNode('strong','',name),MYNode('div','ep-resume-lines'),MYSeal('진로 돌아보기','다음 도전 준비'));pages.append(resume);wrap.append(pages);
 }else if(id==='BANKRUPT'){
  const {tuition,amount}=MYBankruptBill(state.ending?.find(item=>['BANKRUPT','bankrupt'].includes(item.id))),bill=MYNode('div','ep-bill');bill.append(MYArt('icon-money.png'),MYNode('small','','납부 안내'),MYNode('h2','',tuition?'학비 고지서':'월세 고지서'),MYNode('strong','ep-bill-amount',amount.toLocaleString('ko-KR')+'원'),MYNode('p','','현재 소지금 '+state.player.money.toLocaleString('ko-KR')+'원'),MYSeal('납부일 도래','납부 불가'));wrap.append(bill);
 }else if(id==='BURNOUT'){
  const panel=MYNode('div','ep-burnout-panel');panel.append(MYNode('h2','','한계에 다다른 몸과 마음'));for(const [key,label,value,max]of [['health','체력',state.player.health,state.player.maxHealth],['stress','스트레스',state.player.stress,100]]){const row=MYNode('div','ep-burnout-row');row.append(MYArt('icon-'+key+'.png'),MYNode('span','',label),MYNode('strong','',value+' / '+max));const meter=MYNode('div','ep-burnout-meter '+key),fill=MYNode('span','');fill.style.setProperty('--target',Math.max(0,Math.min(100,value/max*100))+'%');meter.append(fill);row.append(meter);panel.append(row);}panel.append(MYSeal('한계 도달','학업 중단'));wrap.append(panel);
 }
 return wrap;
}
export async function MYPlayEndingPrelude(ending,state,reduceMotion=false){
 const first=MYEndingPreludeTimeline(ending.id,0,reduceMotion);if(!first)return;
 reduceMotion=reduceMotion||window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const rule=MY_PRELUDES[first.id],image=await new Promise(resolve=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>resolve(null);image.src='assets/'+rule.file;});
 return new Promise(resolve=>{
  const dialog=MYNode('dialog','ending-prelude');dialog.dataset.ending=first.id;dialog.dataset.phase='setup';dialog.setAttribute('aria-label',ending.title+' 도입 연출');if(reduceMotion)dialog.classList.add('reduce-motion');
  const canvas=MYNode('canvas','ep-background'),shade=MYNode('div','ep-shade'),caption=MYNode('p','ep-caption',rule.caption),prop=MYBuildProp(first.id,state),skip=MYNode('button','ep-skip','연출 건너뛰기');skip.type='button';dialog.append(canvas,shade,prop,caption,skip);document.body.append(dialog);
  const ctx=canvas.getContext('2d');let done=false,start,animation,elapsed=0,watchdog;
  function MYDraw(){const ratio=Math.min(2,window.devicePixelRatio||1),w=Math.max(1,Math.round(dialog.clientWidth*ratio)),h=Math.max(1,Math.round(dialog.clientHeight*ratio));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}ctx.fillStyle='#18332a';ctx.fillRect(0,0,w,h);if(image){const sw=image.naturalWidth/2,sh=image.naturalHeight,cover=Math.max(w/sw,h/sh);ctx.save();ctx.filter='blur('+2*ratio+'px)';ctx.globalAlpha=.45;ctx.drawImage(image,0,0,sw,sh,(w-sw*cover)/2,(h-sh*cover)/2,sw*cover,sh*cover);ctx.restore();}}
  const observer=new ResizeObserver(()=>{if(!done)MYDraw();});
  function MYFinish(){if(done)return;done=true;cancelAnimationFrame(animation);clearTimeout(watchdog);observer.disconnect();dialog.close();dialog.remove();resolve();}
  function MYTick(time){if(done)return;start??=time;elapsed=time-start;const frame=MYEndingPreludeTimeline(ending.id,elapsed,reduceMotion);dialog.dataset.phase=frame.phase;dialog.style.setProperty('--progress',frame.progress);if(frame.done){MYFinish();return;}animation=requestAnimationFrame(MYTick);}
  skip.addEventListener('click',MYFinish);dialog.addEventListener('cancel',event=>{event.preventDefault();MYFinish();});dialog.showModal();MYDraw();observer.observe(dialog);animation=requestAnimationFrame(MYTick);watchdog=setTimeout(MYFinish,10000);skip.focus({preventScroll:true});
 });
}
