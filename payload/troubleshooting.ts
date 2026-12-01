import { ITroubleshooting } from '../component/troubleshooting/ITroubleshooting';

const troubleshooting: ITroubleshooting.Payload = {
  disable: false,
  list: [
    {
      title: '엑셀 업로드 OOM 분석',
      descriptions: [
        { content: '배경', weight: 'BOLD' },
        {
          content:
            '대량발송 엑셀(xlsx) 업로드 구간에서 OOM(OutOfMemoryError)이 발생해 원인 분석과 재발방지 대책이 필요',
        },
        { content: '구현', weight: 'BOLD' },
        {
          content: '원인 분석',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '엑셀은 압축 형식이라 파일 용량은 작아도, 압축을 풀어 객체로 읽는 과정에서 메모리 사용량이 크게 팽창함을 확인',
            },
          ],
        },
        {
          content: '업로드 용량 기준 재정의',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '최근 3개월간 업로드된 파일을 서버 저장 경로에서 확인해 실제 발송 규모를 파악하고, 서버 1대의 처리 한계를 기준으로 엑셀 전용 기준(30MB)을 정립',
            },
          ],
        },
        {
          content: '전 발송 구간 공통 적용',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '문자 구간에 먼저 적용한 뒤, 알림톡·친구톡 전송 구간까지 모두 확인해 같은 구조로 일괄 수정',
            },
          ],
        },
        { content: '성과', weight: 'BOLD' },
        {
          content:
            '테스트 서버에서 변수 6개·80만 건(34MB) 엑셀을 업로드·전송해 이상 없음을 확인하고, 이 결과를 근거로 엑셀 전용 기준(30MB)을 정립',
        },
      ],
    },
    {
      title: '문자·알림톡 및 출결 중복 요청 멱등 처리',
      descriptions: [
        { content: '배경', weight: 'BOLD' },
        {
          content:
            '동일한 전송 요청이 웹 서버로 여러 번 유입되어, 수신자에게 같은 문자·알림톡이 중복 발송되는 문제가 발생',
        },
        { content: '구현', weight: 'BOLD' },
        {
          content:
            '클라이언트에서 전달받은 요청 식별 키를 멱등 키로 관리하고 DB Unique Key를 적용하여 동일 키의 중복 발송 요청을 구조적으로 차단',
        },
        { content: '성과', weight: 'BOLD' },
        {
          content: '동일 키의 중복 요청이 최초 1건만 처리되도록 하여 중복 요청 처리 문제 해결',
        },
        {
          content:
            '문제 상황과 재발 방지 방안을 팀에 공유하고, 중복 요청 방지 기준을 팀 코드 정책으로 정의',
        },
      ],
    },
    {
      title: 'Tomcat 세션 클러스터링 도입을 통한 배포 안정성 개선',
      descriptions: [
        { content: '배경', weight: 'BOLD' },
        {
          content:
            '이중화 서버 구성에서 세션이 서버별로 분리되어, 재기동·배포·장애 전환 시 사용자 로그인이 풀리는 문제가 발생',
        },
        { content: '구현', weight: 'BOLD' },
        {
          content: 'A·B 서버로 이중화하고 Tomcat 세션 클러스터링을 적용해 서버 간 세션을 공유',
        },
        { content: '성과', weight: 'BOLD' },
        {
          content:
            '한 대씩 배포·재기동해도 다른 서버가 세션을 이어받아 로그인 상태가 유지되도록 구성',
        },
      ],
    },
  ],
};

export default troubleshooting;
