import { IProject } from '../component/project/IProject';
import pgBillingArchitecture from '../asset/pg-billing-architecture.png';

const project: IProject.Payload = {
  disable: false,
  list: [
    {
      title: 'PG 정기과금 서비스 도입',
      where: '슈어엠 주식회사 (단독 설계·개발)',
      startedAt: '2025-11',
      endedAt: '2026-02',
      descriptions: [
        { content: '배경', weight: 'BOLD' },
        {
          content:
            '기업 고객 부가 서비스 비용이 전용 계좌 기반 수기 정산으로 운영되어 담당자 누락 및 고객 관리 포인트 증가 문제가 발생. 정기과금 카드 결제 자동화를 위해 카드 등록 기능과 자동화 스케줄러 전반을 단독 설계·구축',
        },
        { content: '구현', weight: 'BOLD' },
        { content: '', postImage: pgBillingArchitecture },
        {
          content: '카드 등록 기능 설계',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '빌링키 발급 시 최초 1회 결제가 함께 진행되는 PG 특성을 반영해, 결제 취소 단계를 포함한 등록 흐름 설계',
            },
          ],
        },
        {
          content: '결제 상태 단계별 분리 설계',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '실패 원인을 비즈니스 실패(잔액 부족·한도 초과 등)와 PG 장애(응답 지연·일시적 오류 등)로 분류하고, READY → PENDING → SUCCESS / FAIL 결제 처리 상태를 DB에 기록',
            },
          ],
        },
        {
          content: '중복 결제 방지 구조',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '이중화 환경에서 ShedLock 분산 락으로 스케줄러 단일 실행 보장을 초기 설계에 반영',
            },
          ],
        },
        {
          content: '장애 감지·복구',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: '일별 스케줄러 실행 결과 통계와 단계별 에러 알람을 사내 메신저로 연동',
            },
            {
              content: '다음 스케줄러 실행을 기다리지 않고 즉시 실행 가능한 관리자 기능 구현',
            },
          ],
        },
        { content: '성과', weight: 'BOLD' },
        {
          content: '기업 고객 수기 정산을 카드 자동결제로 전환해 수작업과 누락 리스크 감소',
        },
        {
          content:
            '스케줄러 단일 실행과 재시도 대상 제한(READY 건만)으로 중복 결제 가능성을 낮추고 정합성 확보',
        },
        {
          content:
            '상태 기록과 에러 알람·일별 통계로 장애 지점을 빠르게 파악하고, 재실행 API로 즉시 복구할 수 있는 운영 기반 마련',
        },
      ],
    },
    {
      title: '사내 지출경비 전자결재 시스템 도입',
      where: '슈어엠 주식회사 (단독 설계·개발)',
      startedAt: '2024-11',
      endedAt: '2025-01',
      descriptions: [
        { content: '배경', weight: 'BOLD' },
        {
          content:
            '엑셀 및 수기 방식으로 운영되던 지출경비 결재 프로세스에서 문서 누락 및 처리 지연 문제가 반복 발생하여 전자결재 시스템을 설계·구축하여 결재 흐름 자동화 및 운영 효율화를 담당',
        },
        { content: '구현', weight: 'BOLD' },
        {
          content: '역할별 결재 권한 분리',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '팀원·팀장·총무 등 역할별 결재 권한을 Spring Security 기반 RBAC 구조로 분리 설계',
            },
          ],
        },
        {
          content: '공통 결재 프로세스 기반 확장 구조 설계',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '체력단련비, 연장근무일지 등 문서 유형별 처리를 전략 패턴으로 분리해, 신규 결재 문서를 구현체 추가만으로 확장하도록 설계',
            },
          ],
        },
        {
          content: '단계별 사내 메신저 알림 발송',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '결재 요청·취소·승인·반려 각 단계에서 관련 담당자와 결재 요청자에게 사내 메신저로 처리 알림 연동',
            },
          ],
        },
        { content: '성과', weight: 'BOLD' },
        {
          content:
            '전자결재 시스템을 구축하여 문서 기반 결재 프로세스를 전면 시스템화, 사내 임직원 편의성 개선',
        },
        {
          content: '단계별 사내 메신저 알림으로 결재 대기·반려를 즉시 인지하고 처리하는 구조 확보',
        },
      ],
    },
  ],
};

export default project;
