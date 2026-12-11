const MY_QUOTES=['지금 내도 되긴 하는데… 기능 하나만 더 넣어볼까?','오늘 쉬려고 했는데… 추가 수당도 준다네.','진짜 마지막으로 한 번만 더 실행해 보고 잘까?','남은 범위를 다 볼 수 있을까?','같이 공부하면 좀 더 잘될까?','아무도 안 하네… 내가 맡아볼까?','오늘 배운 내용, 어떻게 복습하지?','눈이 마주쳤다… 내가 풀어볼까?','듣고 싶은 강의에 자리가 남아 있을까?','갑자기 회의라니… 어디까지 준비하지?','오늘이 마지막인데… 잠깐 다녀올까?','미뤄둔 공부, 이번 주말에 끝낼 수 있을까?'];
import {MYGetCampusFilm} from './MYCampusCinematicData.js';
import {MYPlayCampusFilm,MYLoadCampusArt} from './MYCampusFilmPlayer.js';
function MYNode(tag,cls,text){const n=document.createElement(tag);n.className=cls;if(text!==undefined)n.textContent=text;return n;}
export function MYChooseCampusEvent(event){
 MYLoadCampusArt(MYGetCampusFilm({eventId:event.id,choice:'A',success:true})?.asset);
 return new Promise(resolve=>{
  const dialog=MYNode('dialog','campus-choice-dialog');dialog.setAttribute('aria-label',event.title);
  const title=MYNode('h2','campus-choice-title',event.title),canvas=MYNode('canvas','campus-choice-art');canvas.width=640;canvas.height=280;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',event.title+' 상황 그림');
  const quote=MYNode('p','campus-choice-quote','“'+MY_QUOTES[event.id-1]+'”'),choices=MYNode('div','campus-choice-buttons');
  let chosen=false;
  for(const key of ['A','B']){const button=MYNode('button','campus-choice-button option-'+key);button.type='button';button.append(MYNode('b','',key),MYNode('span','',event.options[key].label));button.onclick=()=>{if(chosen)return;chosen=true;dialog.close();dialog.remove();resolve(key);};choices.append(button);}
  dialog.append(title,canvas,quote,choices);dialog.addEventListener('cancel',e=>e.preventDefault());document.body.append(dialog);dialog.showModal();
  const ctx=canvas.getContext('2d');ctx.fillStyle='#fff8e9';ctx.fillRect(0,0,640,280);const img=new Image();img.onload=()=>{if(!dialog.isConnected)return;const w=img.naturalWidth/4,h=img.naturalHeight/3,i=event.id-1;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(img,(i%4)*w,Math.floor(i/4)*h,w,h,180,0,280,280);};img.onerror=()=>{canvas.hidden=true;};img.src='assets/campus-events.png';
 });
}
export async function MYShowCampusResult(result,options={}){
 const film=MYGetCampusFilm(result),reduced=options.reduceMotion===true||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const releaseFilm=await MYPlayCampusFilm(result,film,reduced);
 try{return await MYShowCampusOutcome(result,film,reduced,releaseFilm);}finally{releaseFilm();}
}

function MYShowCampusOutcome(result,film,reduced,onReady){
 return new Promise(resolve=>{
  const dialog=MYNode('dialog','campus-choice-dialog campus-outcome-dialog');dialog.dataset.verdict=result.success?'success':'failure';dialog.dataset.phase='result';
  dialog.setAttribute('aria-label','선택 결과 '+(result.success?'성공':'실패'));if(reduced)dialog.classList.add('campus-motion-reduced');
  const event=MYNode('p','campus-outcome-event',result.title+' · '+result.choice+' 선택'),heading=MYNode('h2','campus-outcome-verdict'),symbol=MYNode('span','campus-outcome-symbol',result.success?'✓':'×');symbol.setAttribute('aria-hidden','true');heading.append(symbol,MYNode('strong','',result.success?'성공!':'실패!'));
  const caption=MYNode('p','campus-outcome-caption',film?.caption||(result.success?'선택한 행동이 잘 풀렸다!':'생각대로 되지 않았다.')),grid=MYNode('div','campus-outcome-grid');
  for(const [key,label] of [['health','체력'],['intelligence','지능'],['stress','스트레스'],['money','소지금']]){
   const value=result.delta[key];if(!value)continue;
   const good=key==='stress'?value<0:value>0,card=MYNode('div','campus-outcome-card '+(good?'benefit':'cost')),img=MYNode('img','');img.src='assets/icon-'+key+'.png';img.alt='';
   const copy=MYNode('div','');copy.append(MYNode('span','',label),MYNode('strong','',(value>0?'+':'')+value.toLocaleString('ko-KR')+(key==='money'?'원':'')));card.append(img,copy);grid.append(card);
  }
  if(!grid.childNodes.length)grid.append(MYNode('p','campus-no-change','능력치 변화 없음'));
  dialog.append(event,heading,caption,grid);const message=result.message||'';
  if(message.includes('다음 주 활동 효율'))dialog.append(MYNode('p','campus-outcome-penalty','다음 주 공부·알바 획득량 20% 감소'));
  if(message.includes('다음 주 공부 효율'))dialog.append(MYNode('p','campus-outcome-penalty','다음 주 공부 지능 획득량 20% 감소'));
  const confirm=MYNode('button','campus-result-confirm','계속하기');confirm.type='button';let done=false;
  function MYFinish(){if(done)return;done=true;dialog.close();dialog.remove();resolve();}
  confirm.onclick=MYFinish;dialog.addEventListener('cancel',e=>{e.preventDefault();MYFinish();});dialog.append(confirm);document.body.append(dialog);dialog.showModal();onReady?.();confirm.focus();
 });
}
