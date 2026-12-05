const MY_CAUGHT_ART='assets/ai-glasses-caught-strip.png';
export function MYAICaughtTimeline(elapsed,reduceMotion=false){
 const duration=reduceMotion?2200:9200;
 const time=Math.max(0,Number(elapsed)||0);
 const phase=reduceMotion?'verdict':time<2800?'exam':time<4600?'suspicion':time<7000?'caught':'verdict';
 return {phase,frame:phase==='exam'?0:phase==='suspicion'?1:2,done:time>=duration,progress:Math.min(1,time/duration)};
}
function MYCaughtNode(tag,className,text){const node=document.createElement(tag);node.className=className;if(text!==undefined)node.textContent=text;return node;}
function MYCaughtImage(){return new Promise(resolve=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>resolve(null);image.src=MY_CAUGHT_ART;});}
export async function MYPlayAIGlassesCaught(reduceMotion=false){
 reduceMotion=reduceMotion||window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const image=await MYCaughtImage();if(!image)return;
 return new Promise(resolve=>{
  const dialog=MYCaughtNode('dialog','ai-caught-film');dialog.setAttribute('aria-label','AI 안경 부정행위 적발 연출');
  if(reduceMotion)dialog.classList.add('reduce-motion');
  const canvas=MYCaughtNode('canvas','ai-caught-canvas');canvas.setAttribute('role','img');canvas.setAttribute('aria-label','시험 중 AI 안경을 쓴 학생을 발견한 감독관');
  const shade=MYCaughtNode('div','ai-caught-shade'),badge=MYCaughtNode('div','ai-caught-badge','시험 중');
  const speech=MYCaughtNode('div','ai-caught-speech');speech.setAttribute('role','status');
  const stamp=MYCaughtNode('div','ai-caught-verdict');stamp.append(MYCaughtNode('span','ai-caught-alert','!'),MYCaughtNode('h2','','부정행위 적발!'),MYCaughtNode('p','','AI 안경 사용이 확인되었습니다.'));
  const scan=MYCaughtNode('div','ai-caught-scan');scan.setAttribute('aria-hidden','true');
  const skip=MYCaughtNode('button','ai-caught-skip','연출 건너뛰기');skip.type='button';
  const track=MYCaughtNode('div','ai-caught-track'),fill=MYCaughtNode('span','');track.setAttribute('aria-hidden','true');track.append(fill);
  dialog.append(canvas,shade,scan,badge,speech,stamp,skip,track);document.body.append(dialog);
  const ctx=canvas.getContext('2d');let done=false,animation,start,elapsed=0,currentPhase='',watchdog;
  function MYDraw(){
   const frame=MYAICaughtTimeline(elapsed,reduceMotion),ratio=Math.min(2,window.devicePixelRatio||1),width=Math.max(1,Math.round(dialog.clientWidth*ratio)),height=Math.max(1,Math.round(dialog.clientHeight*ratio));
   if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
   const sw=image.naturalWidth,sh=image.naturalHeight/3,sy=frame.frame*sh;
   ctx.clearRect(0,0,width,height);ctx.fillStyle='#152520';ctx.fillRect(0,0,width,height);
   const cover=Math.max((width+40)/sw,(height+40)/sh);ctx.save();ctx.filter='blur('+20*ratio+'px)';ctx.globalAlpha=.4;ctx.drawImage(image,0,sy,sw,sh,(width-sw*cover)/2,(height-sh*cover)/2,sw*cover,sh*cover);ctx.restore();
   const fit=Math.min(width/sw,height/sh),dw=sw*fit,dh=sh*fit,x=(width-dw)/2,y=(height-dh)/2;
   const zoom=reduceMotion?1:frame.phase==='exam'?1+Math.min(elapsed/2800,1)*.015:frame.phase==='suspicion'?1.025:1;
   ctx.save();ctx.beginPath();ctx.rect(x,y,dw,dh);ctx.clip();ctx.imageSmoothingEnabled=false;ctx.drawImage(image,0,sy,sw,sh,x-(dw*zoom-dw)/2,y-(dh*zoom-dh)/2,dw*zoom,dh*zoom);ctx.restore();
   dialog.style.setProperty('--scene-top',y/ratio+'px');dialog.style.setProperty('--scene-height',dh/ratio+'px');
   if(currentPhase!==frame.phase){currentPhase=frame.phase;dialog.dataset.phase=frame.phase;badge.textContent=frame.phase==='exam'?'시험 중':frame.phase==='suspicion'?'감독관의 시선':frame.phase==='caught'?'사용 확인':'부정행위';speech.textContent=frame.phase==='suspicion'?'“학생, 잠깐만요.”':frame.phase==='caught'?'“그 안경, 벗어보세요.”':'';}
   fill.style.transform='scaleX('+frame.progress+')';
  }
  const resize=new ResizeObserver(()=>{if(!done)MYDraw();});
  function MYFinish(){if(done)return;done=true;clearTimeout(watchdog);cancelAnimationFrame(animation);resize.disconnect();dialog.close();dialog.remove();resolve();}
  function MYTick(time){if(done)return;start??=time;elapsed=time-start;MYDraw();if(MYAICaughtTimeline(elapsed,reduceMotion).done){MYFinish();return;}animation=requestAnimationFrame(MYTick);}
  skip.addEventListener('click',MYFinish);dialog.addEventListener('cancel',event=>{event.preventDefault();MYFinish();});
  dialog.showModal();MYDraw();resize.observe(dialog);animation=requestAnimationFrame(MYTick);watchdog=setTimeout(MYFinish,15000);skip.focus({preventScroll:true});
 });
}
