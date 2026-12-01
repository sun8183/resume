import { IExperience } from '../component/experience/IExperience';

const experience: IExperience.Payload = {
  disable: false,
  disableTotalPeriod: false,
  list: [
    {
      title: '슈어엠 주식회사',
      positions: [
        {
          title: '웹 개발자 - B2C/B2B 문자·카카오 알림톡 발송 중계, PG 정기과금',
          startedAt: '2024-08',
          endedAt: '2026-04',
          descriptions: [
            'B2C/B2B 고객 문자·카카오 알림톡 발송 중계 서비스 운영 (월 5000만 건 규모)',
            'PG 정기과금 서비스 구축',
            '사내 지출경비 전자결재 시스템 구축',
            '해외 B2C 국제 문자 서비스 리뉴얼',
            '레거시 서비스 보안 취약점 대응',
          ],
        },
        {
          title: '산업기능요원 복무 및 연장',
          startedAt: '2021-02',
          endedAt: '2023-08',
          descriptions: [
            '학원 출결 관리 시스템의 기능 개선 및 서비스 운영 전반 담당',
            '학원 출결 알림톡 ADMIN 페이지 및 자동 발송 스케줄러 구축',
            '복무 종료 후 대학 학업 마무리 (2023.09 ~ 2024.08 졸업)',
          ],
        },
      ],
    },
  ],
};

export default experience;
