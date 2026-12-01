import { IIntroduce } from '../component/introduce/IIntroduce';
import { lastestUpdatedAt } from '../package.json';

const introduce: IIntroduce.Payload = {
  disable: false,

  contents: [
    '월 5000만 건 규모의 문자·알림톡 발송 중계 서비스와 PG 정기과금 시스템을 운영하며, 외부 API 호출 후 결과 불명 상황에서 데이터 정합성을 지키는 구조를 설계해 온 5년차 백엔드 개발자입니다.',
    '장애 발생 시 원인을 구조부터 분석하여 해결 방안의 기준을 세우고, 팀 규칙과 알람 체계를 기록하여 재발을 줄이는 방식으로 해결합니다.',
  ],
  sign: '',
  latestUpdated: lastestUpdatedAt,
};

export default introduce;
