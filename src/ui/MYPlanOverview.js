import {MYCalendar,MYCalendarYearForTurn} from '../logic/MYCalendar.js';
import {MYEconomyService,MY_ECONOMY_RULES} from '../logic/MYEconomyService.js';
export const MY_PLAN_TEMPLATE_KEY='COMGONG_MONTH_PLAN_TEMPLATE_V1';
const MY_ACTION_IDS=new Set(['study','work','leisure','rest']);
export function MYReadSavedPlan(storage){
 try{const data=JSON.parse(storage.getItem(MY_PLAN_TEMPLATE_KEY));return data?.version===1&&Array.isArray(data.activities)&&data.activities.length===4&&data.activities.every(id=>id===null||MY_ACTION_IDS.has(id))&&data.activities.some(Boolean)?data:null;}catch{return null;}
}
export function MYStoreSavedPlan(storage,activities){
 if(!Array.isArray(activities)||activities.length!==4||!activities.every(id=>id===null||MY_ACTION_IDS.has(id))||!activities.some(Boolean))return {ok:false,message:'저장할 계획을 확인해주세요.'};
 try{storage.setItem(MY_PLAN_TEMPLATE_KEY,JSON.stringify({version:1,activities:[...activities]}));return {ok:true};}catch{return {ok:false,message:'붙여넣기용 계획을 저장할 공간이 부족합니다.'};}
}
export function MYPasteSavedPlan(draft,saved,currentWeek){
 if(!Array.isArray(draft)||draft.length!==4||!Number.isInteger(currentWeek)||currentWeek<0||currentWeek>3||!saved||saved.version!==1||!Array.isArray(saved.activities)||saved.activities.length!==4||!saved.activities.every(id=>id===null||MY_ACTION_IDS.has(id)))throw new Error('저장된 계획이 올바르지 않습니다.');
 return draft.map((id,index)=>index<currentWeek?id:saved.activities[index]??id);
}
export function MYUpcomingPayments(state){
 const week=state.completedWeeks,raw=state.bState||{},player=state.player||{},leave=raw.militaryLeave;
 if(week>=192)return {rent:null,tuition:null,total:0,shortage:0};
 const now=new MYCalendar(week).MYGetDate(),today=Date.UTC(MYCalendarYearForTurn(week,leave),now.month-1,(now.weekInMonth-1)*7+1);
 const paidRent=new Set(raw.paymentRecords?.rent||[]),paidTuition=new Set(raw.paymentRecords?.tuition||[]),economy=new MYEconomyService();let rent=null,tuition=null;
 for(let turn=week;turn<192&&(!rent||!tuition);turn++){
  const date=new MYCalendar(turn).MYGetDate(),year=MYCalendarYearForTurn(turn,leave);
  if(!rent&&!paidRent.has(date.academicYear+'-'+date.month)){
   const day=new Date(Date.UTC(year,date.month,0)).getUTCDate(),stamp=Date.UTC(year,date.month-1,day),supported=['diamond','gold'].includes(player.spoon?.id);
   rent={type:'rent',label:'월세',year,month:date.month,day,days:Math.max(0,Math.round((stamp-today)/86400000)),base:MY_ECONOMY_RULES.monthlyRent,amount:supported?0:MY_ECONOMY_RULES.monthlyRent,supported,estimated:false};
  }
  if(!tuition&&[3,9].includes(date.month)&&date.weekInMonth===1&&!paidTuition.has(date.semesterId)){
   const prior=date.month===9?date.academicYear+'-1':date.academicYear>1?(date.academicYear-1)+'-2':null;
   const grade=(raw.academicRecords||[]).find(record=>record.semesterId===prior)?.gradePoint;
   const supported=['diamond','silver'].includes(player.spoon?.id),scholarship=economy.MYCalculateScholarship(grade??null),stamp=Date.UTC(year,date.month-1,1);
   tuition={type:'tuition',label:'학비',semesterId:date.semesterId,year,month:date.month,day:1,days:Math.max(0,Math.round((stamp-today)/86400000)),base:MY_ECONOMY_RULES.baseTuition,amount:supported?0:Math.max(0,MY_ECONOMY_RULES.baseTuition-scholarship),supported,scholarship,estimated:!supported&&prior!==null&&grade===undefined};
  }
 }
 const total=(rent?.amount||0)+(tuition?.amount||0);return {rent,tuition,total,shortage:Math.max(0,total-(player.money||0))};
}
function MYNode(tag,className,text){const node=document.createElement(tag);node.className=className;if(text!==undefined)node.textContent=text;return node;}
function MYIcon(id){const icon=MYNode('img','');icon.src='assets/icon-'+id+'.png';icon.alt='';return icon;}
const MYMoney=amount=>Number(amount).toLocaleString('ko-KR')+'원';
export function MYRenderPlanOverview(root,state){
 root.replaceChildren();const p=state.player,stats=MYNode('section','plan-current-stats');stats.append(MYNode('h3','','현재 상태'));
 const grid=MYNode('div','plan-stat-grid');for(const [id,label,value,max]of [['health','체력',p.health,p.maxHealth],['intelligence','지능',p.intelligence,0],['stress','스트레스',p.stress,100],['money','소지금',p.money,0]]){
  const card=MYNode('div','plan-stat');card.append(MYIcon(id),MYNode('span','',label),MYNode('strong','',id==='money'?MYMoney(value):Number(value).toLocaleString('ko-KR')+(max?' / '+max:'')));
  if(max){const progress=MYNode('progress','');progress.max=max;progress.value=value;progress.setAttribute('aria-label',label);card.append(progress);}grid.append(card);
 }stats.append(grid);root.append(stats);
 const payment=MYUpcomingPayments(state),section=MYNode('section','plan-payments');section.append(MYNode('h3','','다가오는 납부'));
 const table=MYNode('table','plan-payment-table');table.setAttribute('aria-label','다음 월세와 학비 납부 일정');const head=MYNode('thead',''),hr=MYNode('tr','');for(const label of ['구분','납부일 · 남은 날','내가 낼 금액'])hr.append(MYNode('th','',label));head.append(hr);table.append(head);const body=MYNode('tbody','');
 for(const item of [payment.rent,payment.tuition]){const row=MYNode('tr','');if(!item){const cell=MYNode('td','plan-no-payment','졸업 전 추가 납부 없음');cell.colSpan=3;row.append(cell);body.append(row);continue;}
  const name=MYNode('td','plan-payment-name');name.append(MYIcon('money'),MYNode('strong','',item.label));const when=MYNode('td','');when.append(MYNode('strong','',item.year+'. '+item.month+'. '+item.day),MYNode('span','plan-payment-days',item.days===0?'오늘 납부':'D−'+item.days));const amount=MYNode('td','plan-payment-amount');amount.append(MYNode('strong','',(item.estimated?'약 ':'')+MYMoney(item.amount)));row.append(name,when,amount);body.append(row);
 }table.append(body);section.append(table);
 const reserve=MYNode('div','plan-reserve'+(payment.shortage?' is-short':''));reserve.append(MYNode('span','','다음 월세·학비 준비금'),MYNode('strong','',MYMoney(payment.total)),MYNode('small','',payment.shortage?'현재 소지금보다 '+MYMoney(payment.shortage)+' 부족':'현재 소지금으로 준비 가능'));section.append(reserve);root.append(section);
}
