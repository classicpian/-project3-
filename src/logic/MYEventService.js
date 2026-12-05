// src/logic/MYEventService.js

export const MY_SUDDEN_EVENTS = [
  {
    id: 1,
    title: '과제 마감 3시간 전',
    description: '마감이 얼마 남지 않았습니다. 어떻게 처리할까요?',
    options: {
      A: {
        label: '오류만 확인하고 제출한다',
        successRate: 0.85,
        onSuccess: { intelligence: 10 },
        onFailure: { stress: 8 },
      },
      B: {
        label: '새로운 기능까지 추가한다',
        successRate: 0.55,
        onSuccess: { intelligence: 28 },
        onFailure: { health: -20, stress: 20 },
      },
    },
  },
  {
    id: 2,
    title: '알바 대타 요청',
    description: '급하게 알바 대타 요청이 들어왔습니다.',
    options: {
      A: {
        label: '짧은 시간만 맡는다',
        successRate: 0.85,
        onSuccess: { money: 60000 },
        onFailure: { health: -8 },
      },
      B: {
        label: '야간 근무까지 맡는다',
        successRate: 0.55,
        onSuccess: { money: 300000 },
        onFailure: { health: -25, nextWeekAllEfficiencyPenalty: 0.2 },
      },
    },
  },
  {
    id: 3,
    title: '새벽까지 안 풀리는 오류',
    description: '버그가 새벽까지 잡히지 않습니다.',
    options: {
      A: {
        label: '저장하고 잠을 잔다',
        successRate: 0.85,
        onSuccess: { stress: -10 },
        onFailure: { stress: 5 },
      },
      B: {
        label: '해결할 때까지 붙잡는다',
        successRate: 0.55,
        onSuccess: { intelligence: 28 },
        onFailure: { health: -20, stress: 15 },
      },
    },
  },
  {
    id: 4,
    title: '시험 전날, 아직 반도 못 봤다',
    description: '내일이 시험인데 진도가 반도 안 나갔습니다.',
    options: {
      A: {
        label: '핵심 내용만 복습한다',
        successRate: 0.85,
        onSuccess: { intelligence: 10 },
        onFailure: { stress: 8 },
      },
      B: {
        label: '밤새 전 범위를 공부한다',
        successRate: 0.55,
        onSuccess: { intelligence: 32 },
        onFailure: { health: -25, stress: 20 },
      },
    },
  },
  {
    id: 5,
    title: '친구의 시험 공부 제안',
    description: '친구가 함께 시험 공부를 하자고 제안했습니다.',
    options: {
      A: {
        label: '모르는 문제만 서로 확인한다',
        successRate: 0.85,
        onSuccess: { intelligence: 8, stress: -5 },
        onFailure: { stress: 5 },
      },
      B: {
        label: '친구들과 밤샘 스터디를 한다',
        successRate: 0.55,
        onSuccess: { intelligence: 25, stress: -5 },
        onFailure: { health: -20, stress: 15 },
      },
    },
  },
  {
    id: 6,
    title: '팀플 발표 담당 정하기',
    description: '팀플 발표 역할을 정해야 합니다.',
    options: {
      A: {
        label: '준비된 내용 중 일부를 맡는다',
        successRate: 0.85,
        onSuccess: { intelligence: 10 },
        onFailure: { stress: 8 },
      },
      B: {
        label: '전체 발표와 질의응답을 맡는다',
        successRate: 0.55,
        onSuccess: { intelligence: 28 },
        onFailure: { health: -15, stress: 25 },
      },
    },
  },
  {
    id: 7,
    title: '이해 안 되는 수업 내용',
    description: '오늘 수업 내용이 머릿속에 잘 들어오지 않습니다.',
    options: {
      A: {
        label: '예제를 따라 하며 복습한다',
        successRate: 0.85,
        onSuccess: { intelligence: 10 },
        onFailure: { stress: 5 },
      },
      B: {
        label: '직접 응용 프로그램을 만들어본다',
        successRate: 0.55,
        onSuccess: { intelligence: 28 },
        onFailure: { health: -15, stress: 20 },
      },
    },
  },
  {
    id: 8,
    title: '교수님의 질문',
    description: '수업 중 교수님이 돌발 질문을 던지셨습니다.',
    options: {
      A: {
        label: '아는 부분까지만 설명한다',
        successRate: 0.85,
        onSuccess: { intelligence: 8, stress: -5 },
        onFailure: { stress: 8 },
      },
      B: {
        label: '칠판에 나가 전체 풀이에 도전한다',
        successRate: 0.55,
        onSuccess: { intelligence: 26 },
        onFailure: { stress: 25 },
      },
    },
  },
  {
    id: 9,
    title: '수강 신청 직전',
    description: '수강 신청 시간이 다가왔습니다.',
    options: {
      A: {
        label: '여유 있는 시간대의 강의를 신청한다',
        successRate: 0.85,
        onSuccess: { stress: -10 },
        onFailure: { stress: 5 },
      },
      B: {
        label: '인기 강의의 마지막 자리를 노린다',
        successRate: 0.55,
        onSuccess: { stress: -20, intelligence: 10 },
        onFailure: { stress: 20, nextWeekStudyEfficiencyPenalty: 0.2 },
      },
    },
  },
  {
    id: 10,
    title: '갑자기 잡힌 팀플 회의',
    description: '예정에 없던 팀플 회의가 잡혔습니다.',
    options: {
      A: {
        label: '맡은 부분만 정리해 간다',
        successRate: 0.85,
        onSuccess: { intelligence: 10 },
        onFailure: { stress: 8 },
      },
      B: {
        label: '전체 자료와 발표 초안까지 준비한다',
        successRate: 0.55,
        onSuccess: { intelligence: 28 },
        onFailure: { health: -20, stress: 20 },
      },
    },
  },
  {
    id: 11,
    title: '축제 마지막 날',
    description: '캠퍼스 축제의 마지막 날 밤이 찾아왔습니다.',
    options: {
      A: {
        label: '공연 하나만 보고 돌아온다',
        successRate: 0.85,
        onSuccess: { stress: -10 },
        onFailure: { health: -8 },
      },
      B: {
        label: '밤늦게까지 축제를 즐긴다',
        successRate: 0.55,
        onSuccess: { stress: -25 },
        onFailure: { health: -25, stress: 10 },
      },
    },
  },
  {
    id: 12,
    title: '주말에 밀린 공부',
    description: '주말 동안 밀린 공부를 어떻게 정리할까요?',
    options: {
      A: {
        label: '중요한 내용부터 조금씩 정리한다',
        successRate: 0.85,
        onSuccess: { intelligence: 10 },
        onFailure: { stress: 5 },
      },
      B: {
        label: '하루 종일 도서관에서 몰아서 공부한다',
        successRate: 0.55,
        onSuccess: { intelligence: 28 },
        onFailure: { health: -20, stress: 20 },
      },
    },
  },
];

// src/logic/MYEventService.js

export class MYEventService {
  constructor() {
    this.weeksWithoutLeisure = 0; // 여가 미수행 연속 주차
    this.awards = [];             // 대회 수상 및 자격증 기록
    this.eventHistory = [];
    this.nextWeekAllEfficiencyPenalty=0;
    this.nextWeekStudyEfficiencyPenalty=0;
  }

  // 다음 주 활동/공부 효율 배율 조회 및 1주 적용 후 초기화
  MYConsumeNextWeekPenalties() {
    const allActivitiesFactor = Math.max(0.1, 1 - (this.nextWeekAllEfficiencyPenalty || 0));
    const studyFactor = Math.max(0.1, 1 - (this.nextWeekStudyEfficiencyPenalty || 0));
    this.nextWeekAllEfficiencyPenalty = 0;
    this.nextWeekStudyEfficiencyPenalty = 0;
    return { allActivitiesFactor, studyFactor };
  }

  // 12종 캠퍼스 돌발 이벤트 추첨
  MYPickSuddenEvent(triggerChance = 0.3, randomValue = Math.random(), context = {}) {
    if (randomValue >= triggerChance) {
      return null;
    }
    const {date,activityId,week}=context;
    if(!date||date.isGraduated)return null;
    const history=this.eventHistory.filter(e=>e.type==='CAMPUS_SUDDEN_EVENT');
    const seenEventIds=new Set(history.map(e=>e.eventId));
    const last=history.at(-1);
    if(last&&week-last.week<3)return null;
    const pool=MY_SUDDEN_EVENTS.filter(e=>{
      if(seenEventIds.has(e.id))return false;
      if([1,6,7,8,10].includes(e.id))return !date.isVacation&&activityId==='study';
      if([3,12].includes(e.id))return activityId==='study';
      if(e.id===2)return activityId==='partTime';
      if([4,5].includes(e.id))return activityId==='study'&&[4,6,10,12].includes(date.month)&&date.weekInMonth>=3;
      if(e.id===9)return activityId==='study'&&[2,8].includes(date.month)&&date.weekInMonth===4&&(date.month!==2||date.academicYear<4);
      if(e.id===11)return [5,9].includes(date.month)&&activityId==='leisure';
      return false;
    });
    return pool.length?pool[Math.floor(Math.random()*pool.length)]:null;
  }

  // 선택지(A / B) 판정 및 플레이어 반영
  MYResolveSuddenEvent(player, eventObj, choiceKey = 'A', randomValue = Math.random()) {
    if(!['A','B'].includes(choiceKey))return {ok:false,reason:'A 또는 B를 선택해주세요.'};
    const normalizedKey = choiceKey;
    const option = eventObj?.options?.[normalizedKey] || eventObj?.options?.A;
    if (!option) {
      return { ok: false, reason: '유효하지 않은 선택지입니다.' };
    }

    const success = randomValue < (option.successRate ?? 0.5);
    const rawEffect = success ? option.onSuccess : option.onFailure;

    const before=player.MYGetState();
    const delta = {
      health: rawEffect.health || 0,
      intelligence: rawEffect.intelligence || 0,
      stress: rawEffect.stress || 0,
      money: rawEffect.money || 0,
    };

    player.MYApplyDelta(delta);
    for(const key of Object.keys(delta))delta[key]=Number((player[key]-before[key]).toFixed(1));

    if (rawEffect.nextWeekAllEfficiencyPenalty) {
      this.nextWeekAllEfficiencyPenalty = Math.min(
        0.5,
        this.nextWeekAllEfficiencyPenalty + rawEffect.nextWeekAllEfficiencyPenalty
      );
    }
    if (rawEffect.nextWeekStudyEfficiencyPenalty) {
      this.nextWeekStudyEfficiencyPenalty = Math.min(
        0.5,
        this.nextWeekStudyEfficiencyPenalty + rawEffect.nextWeekStudyEfficiencyPenalty
      );
    }

    const parts = [];
    if (delta.health) parts.push(`체력 ${delta.health > 0 ? `+${delta.health}` : delta.health}`);
    if (delta.intelligence) {
      parts.push(`지능 ${delta.intelligence > 0 ? `+${delta.intelligence}` : delta.intelligence}`);
    }
    if (delta.stress) parts.push(`스트레스 ${delta.stress > 0 ? `+${delta.stress}` : delta.stress}`);
    if (delta.money) parts.push(`소지금 ${delta.money > 0 ? `+${delta.money.toLocaleString()}원` : `${delta.money.toLocaleString()}원`}`);
    if (rawEffect.nextWeekAllEfficiencyPenalty) {
      parts.push(`다음 주 활동 효율 -${Math.round(rawEffect.nextWeekAllEfficiencyPenalty * 100)}%`);
    }
    if (rawEffect.nextWeekStudyEfficiencyPenalty) {
      parts.push(`다음 주 공부 효율 -${Math.round(rawEffect.nextWeekStudyEfficiencyPenalty * 100)}%`);
    }

    const outcomeText = success ? '성공' : '실패';
    const summaryText = parts.length > 0 ? ` (${parts.join(', ')})` : '';
    const message = `[돌발: ${eventObj.title}] ${normalizedKey}안 "${option.label}" ${outcomeText}!${summaryText}`;

    this.eventHistory.push({
      type: 'CAMPUS_SUDDEN_EVENT',
      eventId: eventObj.id,
      title: eventObj.title,
      choice: normalizedKey,
      success,
      delta,
    });

    return {
      ok: true,
      eventId: eventObj.id,
      title: eventObj.title,
      choice: normalizedKey,
      success,
      delta,
      message,
      playerAfter: player.MYGetState(),
    };
  }

  // 여가 수행 여부에 따라 카운트 갱신
  MYTrackLeisure(activityId) {
    if (activityId === 'leisure') {
      this.weeksWithoutLeisure = 0;
    } else {
      this.weeksWithoutLeisure += 1;
    }
  }

  // 과로 판정: 체력 40 이하일 때 (40 - 체력) * 2.5% 확률
  MYCheckOverwork(player, randomValue = Math.random()) {
    if (player.health > 40) return { triggered: false };

    const prob = ((40 - player.health) * 2.5) / 100;
    if (randomValue < prob) {
      this.eventHistory.push({ type: 'OVERWORK', health: player.health });
      return {
        triggered: true,
        type: 'OVERWORK',
        message: '체력 저하로 과로가 발생했습니다! 다음 주는 강제로 휴식합니다.',
      };
    }
    return { triggered: false };
  }

  // 이별 판정: 여가 8주 이상 미수행 시 (3달 차 50%, 4달 차 100%), 게임 내 1회만 발생
  MYCheckBreakup(player, randomValue = Math.random()) {
    if (player.isBrokenUp) return { triggered: false };

    let prob = 0;
    if (this.weeksWithoutLeisure >= 16) prob = 1.0;      // 4달 차 100%
    else if (this.weeksWithoutLeisure >= 12) prob = 0.5; // 3달 차 50%

    if (prob > 0 && randomValue < prob) {
      player.isBrokenUp = true; // 재발 방지 락
      player.MYApplyDelta({ health: -30, stress: 60 });
      this.eventHistory.push({ type: 'BREAKUP' });
      return {
        triggered: true,
        type: 'BREAKUP',
        message: '여가 시간이 너무 부족해 연인과 이별했습니다. (체력 -30, 스트레스 +60)',
      };
    }
    return { triggered: false };
  }

  // 군대 이벤트 (남성 캐릭터 자율 선택, 1회 한정)
  MYApplyMilitary(player) {
    if (player.gender !== 'male' || player.isMilitaryDone) {
      return { ok: false, reason: '군대 이벤트를 진행할 수 없는 상태입니다.' };
    }

    player.isMilitaryDone = true;
    player.maxHealth = 120;
    player.health = 120;
    player.stress = 0;
    player.intelligence = Number((player.intelligence * 0.7).toFixed(1)); // 지능 30% 감소
    player.MYApplyDelta({ money: 6000000 }); // 군 적금 600만 원

    this.eventHistory.push({ type: 'MILITARY' });
    return {
      ok: true,
      message: '군 복무를 마치고 복학했습니다! (소지금 +600만, 최대 체력 120, 스트레스 0, 지능 -30%)',
    };
  }

  // 대회/해커톤 결과 판정
  MYResolveCompetition(player, compId, requiredIntelligence) {
    const parts=compId.split(':'),label=parts.length===3?`${parts[1]}학년 ${parts[2]}월 해커톤`:'해커톤';
    if (player.intelligence >= requiredIntelligence) {
      const prize = 1000000;
      player.MYApplyDelta({ money: prize, intelligence: 20, health: -15 });
      this.awards.push(compId);
      return {
        won: true,
        message: `${label}에서 수상했습니다! (상금 100만 원, 지능 +20, 체력 -15)`,
      };
    }
    player.MYApplyDelta({ health: -15, stress: 15 });
    return {
      won: false,
      message: `${label}에서 아쉽게 탈락했습니다. (체력 -15, 스트레스 +15)`,
    };
  }
}
