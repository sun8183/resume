import { IPortfolio } from '../component/portfolio/IPortfolio';
import loopersSummary from '../asset/loopers-summary.pdf';
import wasLabSummary from '../asset/was-lab-summary.pdf';

const portfolio: IPortfolio.Payload = {
  disable: false,
  list: [
    {
      title: '동시성/트래픽 제어 이커머스 프로젝트',
      where: '루퍼스 백엔드 코스 4기 (개인 프로젝트)',
      startedAt: '2026-05',
      endedAt: '2026-07',
      summary:
        'Java 21, Spring Boot 3.4 기반 이커머스 백엔드 멀티모듈 프로젝트. 선착순 쿠폰 발급, 동시성 제어와 다중 상품 주문의 데드락 해결을 중심으로, 문제를 직접 재현하고 원인을 분석해 해결하는 데 중점을 둔 프로젝트',
      descriptions: [
        { content: '기술 스택', weight: 'BOLD' },
        {
          content: '',
          keywords: [
            'Java 21',
            'Spring Boot 3.4',
            'JPA/QueryDSL',
            'MySQL 8.0',
            'Redis',
            'Kafka',
            'Resilience4j',
            'ELK',
            'Prometheus',
            'Grafana',
            'k6',
          ],
        },
        { content: '구현', weight: 'BOLD' },
        {
          content: '선착순 쿠폰 오픈 트래픽 집중 대응',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '발급 요청을 Kafka 단일 파티션으로 받아 컨슈머가 순차적으로 처리하고, 클라이언트는 requestId로 결과를 폴링하도록 비동기화해 오픈 직후 DB 락 경합 완화',
            },
          ],
        },
        {
          content: '재고·발급 동시성 제어',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: '컨슈머가 재고를 원자적 연산으로 차감해 동일 재고에 대한 동시 차감 방지',
            },
            {
              content: 'DB 유니크 제약(user_id, coupon_id)으로 동일 유저의 중복 발급 방지',
            },
            {
              content:
                '역순 다중 상품 주문 시 발생하던 데드락과 간헐적 500 오류를, 주문 항목을 stockId 오름차순으로 정렬해 모든 트랜잭션의 락 획득 순서를 통일하는 방식으로 해결',
            },
          ],
        },
        {
          content: '주문·알림 이벤트 분리',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '주문 생성 이벤트를 주문과 같은 트랜잭션에서 outbox 테이블에 저장해, 커밋과 Kafka 발행 사이 장애로 이벤트가 유실되는 문제 방지',
            },
            {
              content:
                'Relay 스케줄러가 PENDING 이벤트를 Kafka로 발행하고 브로커 ack를 받은 건만 SENT로 바꿔, 실패 건은 다음 주기에 재전송(최소 1회 전달 보장)',
            },
          ],
        },
        {
          content: '상품 목록 조회 성능 최적화',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '상품 10만·좋아요 300만 건 환경에서 좋아요순 조회를 측정한 결과, 인덱스를 추가해도 조회 성능이 1.52s → 1.57s로 개선되지 않아 반정규화 방식 고려',
            },
            {
              content:
                'likeCount를 상품 테이블에 좋아요 수를 관리하고 brandId 유무 × 정렬 3종 복합 인덱스 6개를 구성해 1.57s → 117.37ms로 약 13배 개선 (좋아요 쓰기는 119ms → 208ms로 느려졌지만 조회 비중이 높아 반정규화를 선택)',
            },
          ],
        },
        {
          content: 'PG 결제 연동: 결과 불명 결제의 상태 대사',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '타임아웃을 실패로 처리하면 PG가 이미 승인한 경우 이중 결제 위험이 있어, 응답을 받지 못한 결제는 결과 불명(REQUEST)으로 유지하고 멱등키가 없는 결제 요청은 재시도에서 제외',
            },
            {
              content:
                '대사 스케줄러가 REQUEST는 주문번호로, PENDING은 거래키로 PG를 조회해 상태를 확정하고, 주문당 진행 중 결제를 1건으로 제한해 결과 확정 전 재결제 차단',
            },
            {
              content:
                'Resilience4j 서킷 브레이커를 결제 요청·조회로 분리 설정하고 4xx·도메인 예외는 실패율 집계에서 제외해, PG 장애 시 최대 5초 타임아웃 대기 없이 즉시 503 응답',
            },
          ],
        },
        {
          content: '로깅 · 모니터링: ELK 로그 수집 & Prometheus/Grafana 메트릭',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '서버 2대로 확장 시 로그가 서버마다 흩어지는 문제를 해결하기 위해, 서버별 Filebeat가 로그를 수집해 Logstash로 전송하고 hostname으로 서버별 로그를 구분',
            },
            {
              content:
                'Logstash grok으로 로그를 레벨·스레드·로거·메시지 필드로 분리하고, 로그 시각 기준 일별 인덱스로 Elasticsearch에 저장해 Kibana에서 서버·레벨·로거별 필터링 조회',
            },
            {
              content:
                'Prometheus가 5초마다 수집해 Grafana로 시각화, 부하테스트 중 응답 지연(p95)·처리량 변화를 시간 흐름에 따라 관찰',
            },
          ],
        },
        { content: '결과', weight: 'BOLD' },
        {
          content: '재고 100개 쿠폰에 200명 동시 발급 요청 시 정확히 100명만 성공',
        },
        {
          content: '동시 주문에서 발생하던 데드락 해소',
        },
        {
          content:
            '좋아요순 조회 성능 개선 1.52초 → 117ms (브랜드 필터 시 1.01초 → 46ms), 최신순 515ms → 119ms',
        },
        {
          content:
            '알림 처리가 주문 트랜잭션에서 분리되어, 알림 쪽 장애가 주문 성공 여부에 영향을 주지 않음',
        },
        {
          content: '타임아웃·콜백 유실이 발생해도 PG 상태와 일치하도록 결제 확정',
        },
        {
          content:
            '서버 2대의 로그를 Kibana 한 곳에서 통합 조회하고, 부하테스트 지표를 Grafana로 실시간 관찰 가능한 모니터링 환경 구축',
        },
        { content: '링크', weight: 'BOLD' },
        {
          content: '프로젝트 요약 (PDF)',
          href: loopersSummary,
        },
        {
          content: 'GitHub: https://github.com/sun8183/loop-pack-be-l2-vol4-java/tree/sun8183',
          href: 'https://github.com/sun8183/loop-pack-be-l2-vol4-java/tree/sun8183',
        },
      ],
    },
    {
      title: 'HTTP/1.1 스펙 기반, Java 소켓으로 직접 구현한 WAS (Web Application Server)',
      where: '개인 프로젝트',
      startedAt: '2026-06',
      endedAt: '2026-07',
      summary:
        '소켓 레벨부터 직접 구현한 Java Web Application Server. HTTP/1.1 요청 파싱(GET/HEAD/POST, keep-alive), Servlet 유사 API, 가상호스트, 정적 파일 서빙, 스레드풀, graceful shutdown을 포함한 프로젝트',
      descriptions: [
        { content: '배경', weight: 'BOLD' },
        {
          content:
            'HTTP/1.1(GET/HEAD/POST, keep-alive), 가상호스트, 정적 파일 스트리밍과 ETag, 스레드풀 포화 시 503, graceful shutdown을 포함하며, WAS의 내부 구조와 동작 방식을 직접 구현하여 학습한 프로젝트',
        },
        { content: '링크', weight: 'BOLD' },
        {
          content: '프로젝트 요약 (PDF)',
          href: wasLabSummary,
        },
        {
          content: 'GitHub: https://github.com/sun8183/was-lab',
          href: 'https://github.com/sun8183/was-lab',
        },
      ],
    },
  ],
};

export default portfolio;
