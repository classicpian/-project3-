// src/logic/MYCalendar.js

export function MYCalendarYearForTurn(turn, militaryLeave = null) {
  const position = Math.min(191, Math.max(0, Number(turn) || 0));
  const month = ((Math.floor(position / 4) + 2) % 12) + 1;
  return (
    2026 +
    Math.floor(position / 48) +
    (month < 3 ? 1 : 0) +
    (militaryLeave && position >= militaryLeave.week ? militaryLeave.years : 0)
  );
}

export class MYCalendar {
  constructor(elapsedWeek = 0) {
    this.elapsedWeek = elapsedWeek; // 완료한 주 수 (0 ~ 192)
    this.MAX_WEEKS = 192; // 4년 * 12개월 * 4주
    this.militaryLeave = null;
  }

  // 현재 날짜 정보 계산
  MYGetDate() {
    if (this.elapsedWeek >= this.MAX_WEEKS) {
      const calendarYear = MYCalendarYearForTurn(this.elapsedWeek, this.militaryLeave);
      return {
        isGraduated: true,
        elapsedWeek: this.elapsedWeek,
        academicYear: 4,
        grade: 4,
        month: 2,
        weekInMonth: 4,
        weekOfMonth: 4,
        semesterId: 'GRADUATED',
        isVacation: false,
        isMonthEnd: false,
        isAssignmentDue: false,
        isSemesterStart: false,
        season: '겨울',
        weather: '맑음',
        calendarYear,
        yearIndex: 3,
        label: `${calendarYear}년 2월 (졸업)`,
      };
    }

    const academicYear = Math.floor(this.elapsedWeek / 48) + 1;
    const monthIndex = Math.floor((this.elapsedWeek % 48) / 4);
    const month = ((monthIndex + 2) % 12) + 1; // 3월부터 시작 (3~12, 1~2)
    const weekInMonth = (this.elapsedWeek % 4) + 1;

    // 학기 및 방학 판별 (3~6월: 1학기, 7~8월: 여름방학, 9~12월: 2학기, 1~2월: 겨울방학)
    let semesterId = '';
    let isVacation = false;

    if (month >= 3 && month <= 6) {
      semesterId = `${academicYear}-1`;
    } else if (month >= 9 && month <= 12) {
      semesterId = `${academicYear}-2`;
    } else {
      semesterId = `${academicYear}-VAC`;
      isVacation = true;
    }

    let season = '봄';
    if (month >= 6 && month <= 8) season = '여름';
    else if (month >= 9 && month <= 11) season = '가을';
    else if (month === 12 || month <= 2) season = '겨울';

    const calendarYear = MYCalendarYearForTurn(this.elapsedWeek, this.militaryLeave);
    const isMonthEnd = weekInMonth === 4;
    const isAssignmentDue = (month === 6 || month === 12) && weekInMonth === 4;
    const isSemesterStart = (month === 3 || month === 9) && weekInMonth === 1;

    return {
      isGraduated: false,
      elapsedWeek: this.elapsedWeek,
      academicYear,
      grade: academicYear,
      month,
      weekInMonth,
      weekOfMonth: weekInMonth,
      semesterId,
      isVacation,
      isMonthEnd,
      isAssignmentDue,
      isSemesterStart,
      season,
      weather: '맑음',
      calendarYear,
      yearIndex: academicYear - 1,
      label: `${academicYear}학년 ${semesterId.endsWith('-VAC') ? '방학' : semesterId.split('-')[1] + '학기'} (${calendarYear}년 ${month}월 ${weekInMonth}주차)`,
    };
  }

  // 엔진/워커 호환용 현재 상태 조회
  MYGetCurrentInfo() {
    return this.MYGetDate();
  }

  // 이번 주 고정 학사 일정 조회 (월말 월세, 학기 초 학비, 시험 주차 등)
  MYGetSchedule() {
    const date = this.MYGetDate();
    if (date.isGraduated) return [];

    const events = [];

    // 학기 초 첫 주 (3월 1주, 9월 1주) -> 학비 납부
    if ((date.month === 3 || date.month === 9) && date.weekInMonth === 1) {
      events.push('TUITION_DUE');
    }

    // 중간고사 (4월 4주, 10월 4주)
    if ((date.month === 4 || date.month === 10) && date.weekInMonth === 4) {
      events.push('MIDTERM_EXAM');
    }

    // 기말고사 및 과제 마감 (6월 4주, 12월 4주)
    if ((date.month === 6 || date.month === 12) && date.weekInMonth === 4) {
      events.push('FINAL_EXAM');
      events.push('ASSIGNMENT_DEADLINE');
    }

    // 매월 마지막 주 (4주차) -> 월세 납부
    if (date.weekInMonth === 4) {
      events.push('RENT_DUE');
    }

    return events;
  }

  // 다음 주로 1주 진행
  MYAdvance() {
    if (this.elapsedWeek < this.MAX_WEEKS) {
      this.elapsedWeek += 1;
    }
    return this.MYGetDate();
  }

  // 여러 주(기본 1주) 진행
  MYAdvanceWeeks(weeks = 1) {
    const prevDate = this.MYGetDate();
    const steps = Math.max(0, Number(weeks) || 0);
    this.elapsedWeek = Math.min(this.MAX_WEEKS, this.elapsedWeek + steps);
    const nextDate = this.MYGetDate();

    return {
      finished: nextDate.isGraduated,
      semesterChanged: prevDate.semesterId !== nextDate.semesterId,
      date: nextDate,
    };
  }
}