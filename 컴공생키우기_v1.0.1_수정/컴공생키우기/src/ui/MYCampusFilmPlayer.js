function MYElement(tag,cls,text){const n=document.createElement(tag);n.className=cls;if(text!==undefined)n.textContent=text;return n;}
const MY_ART_CACHE=new Map();

export function MYCampusTileBounds(width,height,index){
 const column=index%3,row=Math.floor(index/3),left=Math.round(column*width/3),top=Math.round(row*height/2);
 return {x:left+1,y:top+1,width:Math.round((column+1)*width/3)-left-2,height:Math.round((row+1)*height/2)-top-2};
}
export function MYCampusFit(width,height,sourceWidth,sourceHeight){
 const scale=Math.min(width/sourceWidth,height/sourceHeight);
 return {x:(width-sourceWidth*scale)/2,y:(height-sourceHeight*scale)/2,width:sourceWidth*scale,height:sourceHeight*scale};
}
export function MYCampusFilmPhase(elapsed,reduced=false){return elapsed>=(reduced?350:4600)?'complete':elapsed>=(reduced?0:2800)?'outcome':'action';}

export function MYLoadCampusArt(url){
 if(!url)return Promise.resolve(null);if(MY_ART_CACHE.has(url))return MY_ART_CACHE.get(url);
 const task=new Promise(resolve=>{const img=new Image();let settled=false;const timer=setTimeout(()=>MYReady(null),5000);
  function MYReady(value){if(settled)return;settled=true;clearTimeout(timer);resolve(value);}
  img.onload=async()=>{try{await img.decode();MYReady(img);}catch{MYReady(img.naturalWidth?img:null);}};img.onerror=()=>MYReady(null);img.src=url;
 });
 MY_ART_CACHE.set(url,task);while(MY_ART_CACHE.size>3)MY_ART_CACHE.delete(MY_ART_CACHE.keys().next().value);
 task.then(image=>{if(!image&&MY_ART_CACHE.get(url)===task)MY_ART_CACHE.delete(url);});return task;
}

// 두 장면을 시작 전에 준비하고, 재생 중에는 불투명도만 바꾼다.
export async function MYPlayCampusFilm(result,film,reduced=false){
 const art=await MYLoadCampusArt(film?.asset);
 return new Promise(resolve=>{
  const dialog=MYElement('dialog','campus-fullscreen-film');dialog.dataset.phase='action';dialog.setAttribute('aria-label','선택 이벤트 전체 화면 연출');
  const action=MYElement('canvas','campus-fullscreen-canvas campus-scene-action'),outcome=MYElement('canvas','campus-fullscreen-canvas campus-scene-outcome');
  action.setAttribute('role','img');action.setAttribute('aria-label',result.title+' 행동 장면');outcome.setAttribute('role','img');outcome.setAttribute('aria-label',(film?.caption||result.title)+' 결과 장면');outcome.setAttribute('aria-hidden','true');
  const title=MYElement('h2','campus-fullscreen-title',result.title),skip=MYElement('button','campus-fullscreen-skip','연출 건너뛰기');skip.type='button';
  const dialogue=MYElement('div','campus-film-dialogue'),speaker=MYElement('span','campus-film-speaker','속마음'),quote=MYElement('span','campus-film-quote','“'),speech=MYElement('p','campus-film-speech',film?.dialogue||film?.action||'한번 해보자.');quote.setAttribute('aria-hidden','true');dialogue.append(speaker,quote,speech);
  const verdict=MYElement('div','campus-fullscreen-verdict');verdict.setAttribute('aria-hidden','true');verdict.append(MYElement('span','',result.success?'✓':'×'),MYElement('strong','',result.success?'성공!':'실패!'));
  const status=MYElement('p','campus-film-live');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
  dialog.append(action,outcome,title,verdict,dialogue,skip,status);if(reduced)dialog.classList.add('campus-motion-reduced');
  let done=false,disposed=false,frame=0,start=null,lastPhase='action',lastWidth=0,lastHeight=0;
  function MYDispose(){if(disposed)return;disposed=true;cancelAnimationFrame(frame);observer.disconnect();dialog.close();dialog.remove();}
  function MYFinish(){if(done)return;done=true;cancelAnimationFrame(frame);observer.disconnect();resolve(MYDispose);}
  skip.onclick=MYFinish;dialog.addEventListener('cancel',e=>{e.preventDefault();MYFinish();});
  function MYRenderScene(canvas,tile,width,height){
   canvas.width=width;canvas.height=height;const ctx=canvas.getContext('2d',{alpha:false});ctx.fillStyle='#142723';ctx.fillRect(0,0,width,height);if(!art||!film)return;
   const source=MYCampusTileBounds(art.naturalWidth,art.naturalHeight,tile),background=document.createElement('canvas');background.width=Math.min(640,width);background.height=Math.max(1,Math.round(background.width*height/width));
   const bg=background.getContext('2d',{alpha:false}),scale=Math.max(background.width/source.width,background.height/source.height)*1.12;bg.imageSmoothingEnabled=true;bg.imageSmoothingQuality='high';bg.fillStyle='#142723';bg.fillRect(0,0,background.width,background.height);bg.filter='blur(14px)';bg.drawImage(art,source.x,source.y,source.width,source.height,(background.width-source.width*scale)/2,(background.height-source.height*scale)/2,source.width*scale,source.height*scale);
   ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(background,0,0,width,height);ctx.fillStyle='#0b151966';ctx.fillRect(0,0,width,height);
   const fit=MYCampusFit(width,height,source.width,source.height);ctx.drawImage(art,source.x,source.y,source.width,source.height,Math.round(fit.x),Math.round(fit.y),Math.round(fit.width),Math.round(fit.height));
  }
  function MYResize(){
   const ratio=Math.min(devicePixelRatio||1,2,2560/Math.max(1,innerWidth)),width=Math.max(1,Math.round(innerWidth*ratio)),height=Math.max(1,Math.round(innerHeight*ratio));if(width===lastWidth&&height===lastHeight)return;lastWidth=width;lastHeight=height;
   MYRenderScene(action,film?.anticipationTile||0,width,height);MYRenderScene(outcome,film?.outcomeTile||0,width,height);
  }
  const observer=new ResizeObserver(MYResize);MYResize();document.body.append(dialog);dialog.showModal();observer.observe(dialog);
  function MYTick(now){
   if(done)return;if(start===null)start=now;const phase=MYCampusFilmPhase(now-start,reduced);
   if(phase==='complete'){MYFinish();return;}
   if(phase!==lastPhase){lastPhase=phase;dialog.dataset.phase=phase;dialog.dataset.verdict=result.success?'success':'failure';outcome.setAttribute('aria-hidden','false');action.setAttribute('aria-hidden','true');verdict.setAttribute('aria-hidden','false');speech.textContent=film?.reaction||film?.caption||'';status.textContent=(result.success?'성공! ':'실패! ')+speech.textContent;}
   frame=requestAnimationFrame(MYTick);
  }
  frame=requestAnimationFrame(MYTick);
 });
}
