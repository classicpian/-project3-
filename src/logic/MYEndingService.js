// src/logic/MYEndingService.js

import { MY_CERT_IDS } from './MYShopService.js';

export class MYEndingService {
  // 중도 탈락 3종 + 졸업 진로 5종(대기업 진엔딩 포함) 판정
  MYEvaluateEndings({
    gpa = 0,
    awardCount = 0,
    money = 0,
    intelligence = 0,
    toeicScore = 0,
    passedCerts = [],
    isCheating = false,
    cheatingReason = '',
    isBankrupt = false,
    bankruptReason = '',
    isBurnout = false,
    burnoutReason = '',
  }) {
    // 1. AI 안경 부정행위 적발 엔딩
    if (isCheating) {
      return [
        {
          id: 'EXPELLED_CHEATING',
          title: 'AI 안경 적발 부정행위 엔딩',
          category: '중도 종료',
          description:
            cheatingReason ||
            'AI 안경을 착용하고 시험을 치르다 감독관에게 적발되어 즉시 퇴학 처리되었습니다.',
        },
      ];
    }

    // 2. 파산 엔딩
    if (isBankrupt) {
      return [
        {
          id: 'BANKRUPT',
          title: '파산 엔딩',
          category: '중도 종료',
          description: bankruptReason || '학비 또는 월세를 납부하지 못해 학업을 중단했습니다.',
        },
      ];
    }

    // 3. 번아웃 자퇴 엔딩 (체력 0 또는 스트레스 100 도달)
    if (isBurnout) {
      return [
        {
          id: 'BURNOUT',
          title: '번아웃 자퇴 엔딩',
          category: '중도 종료',
          description:
            burnoutReason ||
            '체력이 0에 도달하거나 스트레스가 100에 쌓여 번아웃으로 자퇴하게 되었습니다.',
        },
      ];
    }

    const uniqueCertCount = new Set(
      (passedCerts || []).filter((id) => MY_CERT_IDS.includes(id))
    ).size;

    // 4. 대기업 개발자 진엔딩 (누적 학점 4.5 + 대회 수상 4회 이상 + 자격증 7종 올취득 + 토익 900점 이상)
    if (
      gpa >= 4.5 &&
      awardCount >= 4 &&
      uniqueCertCount >= MY_CERT_IDS.length &&
      toeicScore >= 900
    ) {
      return [
        {
          id: 'BIG_TECH',
          title: '대기업 개발자 진엔딩',
          category: '진엔딩',
          description: `평점 ${gpa}, 대회 수상 ${awardCount}회, 자격증 7종 전원 취득, 토익 ${toeicScore}점! 완벽한 커리어로 대기업에 입사했습니다.`,
        },
      ];
    }

    const candidates = [];

    // 5. 1인 개발·스타트업 도전
    if (awardCount >= 1 && awardCount + uniqueCertCount >= 2 && money >= 3000000) {
      candidates.push({
        id: 'STARTUP',
        title: '1인 개발·스타트업 도전',
        category: '창업',
        description: `수상/자격증 경험과 시드머니(${money.toLocaleString()}원)를 바탕으로 스타트업 도전에 나섰습니다.`,
      });
    }

    // 6. 대학원 연구 엔딩
    if (gpa >= 3.8 && intelligence >= 1600) {
      candidates.push({
        id: 'GRAD_SCHOOL',
        title: '대학원 연구 엔딩',
        category: '진학',
        description: `누적 평점 ${gpa}와 지능 ${intelligence}을 바탕으로 대학원 연구실에서 연구를 이어갑니다.`,
      });
    }

    // 7. 중소·중견 취업 엔딩
    if (gpa >= 3.0 && (awardCount + uniqueCertCount >= 1 || toeicScore >= 750)) {
      candidates.push({
        id: 'SME',
        title: '중소·중견 취업 엔딩',
        category: '취업',
        description: `꾸준한 학점(${gpa})과 스펙을 바탕으로 중소·중견 IT 기업에 취업했습니다.`,
      });
    }

    // 8. 재정비·취준 엔딩 (기본 폴백)
    if (candidates.length === 0) {
      candidates.push({
        id: 'UNEMPLOYED',
        title: '재정비·취준 엔딩',
        category: '재정비',
        description: '졸업 후 숨을 고르며 부족한 역량과 진로를 다시 정비하고 다음 도약을 준비합니다.',
      });
    }

    return candidates;
  }
}