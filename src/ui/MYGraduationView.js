import { MYLoadCampusArt } from './MYCampusFilmPlayer.js';

const MY_GRADUATE_ENDINGS = new Set(['BIG_TECH','STARTUP','SME','GRAD_SCHOOL','UNEMPLOYED','big_tech','startup','sme','grad_school','founder','unemployed']);
export const MY_GRADUATION_ART = 'assets/graduation-portrait.png';

export function MYCanGraduate(state) {
  return state?.completedWeeks >= 192 && Array.isArray(state.ending)
    && state.ending.some(ending => MY_GRADUATE_ENDINGS.has(ending.id))
    && !state.ending.some(ending => ['BANKRUPT','BURNOUT','bankrupt','EXPELLED_CHEATING'].includes(ending.id));
}

export function MYShouldPlayGraduation(state, meta) {
  return MYCanGraduate(state) && meta?.graduationSeen !== true;
}

function MYNode(tag, className, text) {
  const node=document.createElement(tag);node.className=className;
  if(text!==undefined)node.textContent=text;
  return node;
}

export async function MYPlayGraduation(state, reduced=false) {
  await MYLoadCampusArt(MY_GRADUATION_ART);
  return new Promise(resolve=>{
    const dialog=MYNode('dialog','graduation-cinematic');dialog.dataset.phase='result';
    dialog.setAttribute('aria-label','졸업 기념 화면');
    const image=MYNode('img','graduation-portrait');image.src=MY_GRADUATION_ART;
    image.alt='학사모와 학사복을 입고 활짝 웃으며 기뻐하는 주인공';image.draggable=false;
    const heading=MYNode('div','graduation-heading');heading.append(MYNode('h2','','졸업을 축하합니다'));
    const controls=MYNode('div','graduation-controls'),next=MYNode('button','primary-button','진로 결과 확인');
    next.type='button';controls.append(next);dialog.append(image,heading,controls);
    let done=false;
    function MYFinish(){if(done)return;done=true;dialog.close();dialog.remove();resolve();}
    next.addEventListener('click',MYFinish);
    dialog.addEventListener('cancel',event=>{event.preventDefault();MYFinish();});
    document.body.append(dialog);dialog.showModal();next.focus();
  });
}
