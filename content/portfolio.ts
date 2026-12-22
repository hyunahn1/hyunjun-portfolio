/**
 * 포트폴리오의 모든 텍스트는 이 파일에만 있습니다.
 * 내용을 고치고 싶으면 이 파일만 수정하면 됩니다.
 *
 * 내용 기준: CV_Hyunjun.pdf (public/CV_Hyunjun.pdf 로도 배포됨)
 */

/** 본문에 남은 교차 참조 "(PRJ-01)"을 사이트와 PDF에서 뺀다. */
export const withoutCode = (text: string) =>
  text.replace(/\s*\(PRJ-\d+\)/g, "");

export const profile = {
  name: "안현준",
  nameEn: "Hyunjun Ahn",
  role: "Forward Deployed Engineer",
  headline: ["From the Field", "to Production."],
  heroIntro: "안녕하세요, 개발자 안현준입니다. 만월회에서 카페와 베이커리 사장님들이 쓰는 매장 운영 앱과 식자재 주문 시스템을 만들고 있습니다. 요즘은 자사몰 전환 프로젝트를 맡아 오픈을 준비하고 있습니다.",
  statement: "매장을 여러 곳 운영하는 사장님도 있다는 말을 듣고, 처음 정한 사업자 인증 조건을 바꿨습니다.",
  intro: "카페와 베이커리에 식자재를 공급하는 만월회에서 온라인 쇼핑몰과 매장 운영 앱을 개발합니다. 운영팀, 고객 응대 담당자, 회계 담당자와 상의해 무엇을 만들지 정하고, 배포한 뒤 생기는 문제까지 맡습니다. 매장별 재구매 시점을 예측하는 시스템과 새로 유행하는 디저트를 찾는 시스템도 직접 개발해 매일 운영하고 있습니다.",
  availability: [
    { label: "Location", value: "경기 수원" },
    { label: "Language", value: "한국어 / 영어 협업 가능" },
  ],
};

export type Link = { label: string; href: string };

export const links: Link[] = [
  { label: "Email", href: "mailto:ahnhj99999@gmail.com" },
  { label: "GitHub", href: "https://github.com/hyunahn1" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/hyunjun-ahn-35659b305/" },
  { label: "Blog", href: "https://velog.io/@hyunahn1" },
  // 아래 PDF는 /cv, /cv/ko, /print 를 렌더한 결과물입니다. 내용을 고쳤다면 `npm run pdf` 로 다시 뽑으세요.
  { label: "국문 이력서", href: "/CV_Hyunjun_KR.pdf" },
  { label: "영문 CV", href: "/CV_Hyunjun.pdf" },
  { label: "포트폴리오 PDF", href: "/portfolio-ahnhyunjun.pdf" },
];

export type SpecRow = { label: string; body: string[] };

/**
 * 사진·영상은 public/media/ 아래에 있습니다.
 * portrait: true 로 두면 세로 사진 비율(3:4)로 표시됩니다.
 */
export type Media = {
  type: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
  caption: string;
  portrait?: boolean;
};

export type Project = {
  /** 케이스 스터디에서 spec 줄마다 띄울 화면. 숫자는 media 순서, "pay"는 결제 체험. */
  stage?: (number | "pay")[];
  code: string;
  org: string;
  title: string;
  titleEn: string;
  overview: string;
  spec: SpecRow[];
  stack: string[];
  media: Media[];
  repo: string | null;
};

export const projects: Project[] = [
  {
    code: "PRJ-09",
    org: "만월회 · B2B 쇼핑몰 · 2026.11 인계 — 운영 전환 준비 중",
    title: "자사몰 전환 — B2B 식자재몰 구축과 데이터 이관",
    titleEn: "Commerce Migration — Moving a B2B Store off a Hosted Platform",
    overview: "만월회는 임대형 쇼핑몰 서비스로 카페와 베이커리에 식자재를 판매해 왔습니다. 이 쇼핑몰을 회사가 직접 운영하는 자사몰로 옮기고 있습니다. 2026년 11월에 동료가 개발하던 프로젝트를 인계받아 운영 정책 비교, 데이터 이관, 전환 리허설을 맡았고, 서버 환경과 사내 시스템 연동은 동료와 나눠 하고 있습니다. 지금은 직원들이 직접 써 보며 점검하는 단계로, 아직 고객에게 공개하지 않았습니다.",
    spec: [
      {
        label: "Problem",
        body: [
          "같은 고객이 웹과 앱에서 모두 주문하지만, 기존 쇼핑몰에는 외부에서 주문을 등록할 수 있는 API가 없었습니다. 그래서 앱 주문은 따로 저장해야 했고, 회원 정보와 적립금도 여러 시스템에 복사해서 써야 했습니다.",
          "회사가 자사몰로 옮기는 가장 큰 이유는 회원 정보와 적립금, 쿠폰을 한곳에서 관리하기 위해서입니다. 쇼핑몰 바깥에 흩어진 사업자 인증, 등급별 가격, 세금계산서 기능도 한데 모으고, 기획전과 이벤트 화면도 원하는 대로 만들 수 있게 하려고 합니다.",
        ],
      },
      {
        label: "Decision",
        body: [
          "새 기능은 뒤로 미루고, 기존 쇼핑몰의 운영 정책부터 똑같이 맞췄습니다. 쇼핑몰이 바뀌어도 기존 고객은 전과 같은 조건으로 주문할 수 있어야 한다고 봤습니다. 정책을 9개 영역으로 나눠 비교해 빠졌거나 다르게 동작하는 항목 156건을 찾았고, 오픈 전에 꼭 고칠 것부터 처리했습니다.",
          "사업자 인증은 처음에 휴대폰 번호 하나당 계정 하나만 허용하려고 했습니다. 그런데 고객 응대 담당자에게 매장을 여러 곳 운영하는 사장님도 있다는 이야기를 들었습니다. 이런 분들이 두 번째 매장도 인증받을 수 있도록 조건을 바꾸고 웹과 앱에 똑같이 적용했습니다.",
          "쇼핑과 관련된 기능은 모두 자사몰 서버에 두고, 앱에만 있는 기능은 앱 서버에 남기기로 했습니다. 앱 서버는 주문 요청을 전달하는 역할만 맡습니다. 앱에서 쓰던 주문 기능을 다시 연결해야 하지만, 적립금이나 회원 등급이 웹과 앱에서 서로 달라지는 일을 막을 수 있습니다.",
          "세금계산서 신청 기한도 웹과 앱이 서로 달랐습니다. 회계 담당자에게 어느 쪽이 맞는지 확인한 뒤 같은 기한으로 통일했습니다.",
        ],
      },
      {
        label: "Challenge",
        body: [
          "자사몰 서버를 클라우드로 옮긴 뒤 적립금을 기존 쇼핑몰의 잔액과 전부 대조해 보니 금액이 다른 회원이 있었습니다. 과거 적립 내역이 나중에 들어온 회원은 잔액을 다시 계산하는 대상에서 빠지고 있었습니다. 대상을 고르는 조건을 고치고 다시 대조해 모든 회원의 잔액이 일치하는 것을 확인했습니다.",
          "결제 내역을 처리하는 방식을 고친 뒤에도, 이미 옮겨 둔 주문에는 예전 방식의 결과가 남아 있었습니다. 새 기준과 다른 주문만 찾아 다시 반영했고, 하나라도 남아 있으면 작업이 실패로 처리되도록 해 같은 문제를 놓치지 않게 했습니다.",
        ],
      },
      {
        label: "Method",
        body: [
          "코드는 주로 Claude Code로 작성합니다. AI가 쓴 코드를 그대로 믿을 수는 없어서, 작성에 참여하지 않은 다른 AI 모델(GPT, Gemini 등)이 검토하고, 통과하지 못한 코드는 커밋하거나 배포할 수 없도록 절차를 만들었습니다.",
          "8일 동안 751건을 검토했고, 변경 사항 63건이 한 번 이상 통과하지 못했습니다. 절차가 제대로 작동하는지 보려고 결함을 일부러 넣어 봤을 때는 GPT와 Gemini가 모두 찾아냈습니다. 결제 금액이나 운영 정책이 걸린 결정은 AI에 맡기지 않고 사람이 합니다.",
        ],
      },
      {
        label: "Result",
        body: [
          "기존 쇼핑몰과 다르게 동작하는 항목 156건을 찾아 정리하고, 옮긴 적립금이 모두 일치하는 것을 확인했습니다. 전환 리허설을 두 차례 마치고 오픈을 준비하고 있습니다.",
          "두 번째 리허설에서는 DB 사양을 올려 데이터 복원 시간을 5분 29초에서 1분 50초로 줄였습니다. 단위 테스트 435개와 주문·결제·환불 통합 테스트 187개도 모두 통과했습니다.",
          "결제는 아직 테스트 환경에서만 확인했고 실제 결제 연동을 앞두고 있습니다. 고객 주문을 처리한 결과는 오픈한 뒤에 추가하겠습니다.",
        ],
      },
    ],
    stack: ["Next.js", "TypeScript", "Rust (axum)", "PostgreSQL", "GCP", "Toss Payments (테스트 연동)", "Claude Code", "Codex", "Gemini"],
    stage: [1, 1, 2, 3, 2],
    media: [
      {
        type: "image",
        src: "/media/shop-migration.webp",
        alt: "전환 전후 구조도. 전환 전에는 임대형 쇼핑몰의 데이터를 앱과 사내 시스템이 복사해 썼고, 전환 뒤에는 웹, 앱, 사내 시스템이 자사몰의 데이터를 함께 쓴다.",
        caption: "전환 전후의 데이터 구조",
      },
      {
        type: "image",
        src: "/media/shop-rules.webp",
        alt: "운영 기준을 정한 과정 세 가지. 기존 정책 9개 영역을 비교해 다른 점 156건을 찾음, 사업자 인증은 매장을 여러 곳 운영해도 가능하도록 변경, 세금계산서 신청 기한은 회계 기준으로 통일.",
        caption: "담당자와 상의해 정한 운영 기준",
        portrait: true,
      },
      {
        type: "image",
        src: "/media/shop-reconcile.webp",
        alt: "데이터 대조 결과 표. 적립금 불일치 0명, 이전 규칙으로 남은 주문 0건, 복원 시간 5분 29초에서 1분 50초.",
        caption: "이관 데이터를 다시 대조한 결과",
        portrait: true,
      },
      {
        type: "image",
        src: "/media/shop-review.webp",
        alt: "변경 검수 절차. 작업 범위 선언, AI 구현, 다른 모델의 검수, 커밋과 배포 검사, 사람의 정책 결정 순서.",
        caption: "AI가 작성한 코드를 배포하기까지의 검토 절차",
        portrait: true,
      },
    ],
    repo: null,
  },
  {
    code: "PRJ-01",
    org: "만월회 · 사내 AI 시스템 · 2026.09 — 운영 중",
    title: "트렌드 레이더 — 새로 유행하는 디저트와 음료 찾기",
    titleEn: "Trend Radar — Early Detection of Emerging F&B Trends with Distilled LLMs",
    overview: "블로그, SNS, 영상, 커뮤니티에 새로 등장한 디저트와 음료 이름을 찾고 검색량이 어떻게 변하는지 매일 추적하는 시스템입니다. 2026년 9월 22일부터 사내 GPU 서버에서 매일 자동으로 실행되며, 직원들은 사내 시스템에서 유행 단계와 판단 근거를 볼 수 있습니다.",
    spec: [
      {
        label: "Problem",
        body: [
          "검색량 순위에 올랐을 때는 이미 많은 사람이 아는 디저트인 경우가 많습니다. 두쫀쿠나 버터떡처럼 새로 생긴 이름은 검색어를 미리 정해 두는 방식으로는 찾기도 어렵습니다. 과거 유행 12개를 되짚어 보니, 천천히 퍼진 유행은 대중화되기 최대 168일 전부터 검색에 신호가 나타났습니다.",
        ],
      },
      {
        label: "My Role",
        body: [
          "데이터 수집부터 모델 학습, 서버 운영, 화면까지 혼자 개발했습니다. 네이버 블로그와 카페, Instagram, YouTube, 커뮤니티 등 6개 채널에서 글을 모읍니다.",
          "큰 모델의 판정 결과와 이유를 함께 학습시키는 방식(Distilling Step-by-Step)으로 Qwen3-4B를 파인튜닝했습니다. 이름을 뽑는 모델과 유행할 만한 음식인지 판정하는 모델을 따로 만들었습니다.",
          "GPU를 계속 점유하지 않도록 vLLM 컨테이너 4개를 필요할 때만 띄웁니다. 운영 중에는 외부 LLM API를 쓰지 않아 호출 비용이 들지 않습니다.",
        ],
      },
      {
        label: "Decision",
        body: [
          "처음에는 앞으로 유행할 확률을 숫자로 보여 줬습니다. 하지만 기준값 0.5에서 16건을 맞히는 동안 21건을 잘못 알렸습니다. 확률을 보여 주는 방식을 포기하고 발견, 주시, 유력, 유행의 네 단계로 나눴고, 사람이 직접 판단할 수 있도록 근거 문장과 검색량 변화를 함께 표시했습니다.",
        ],
      },
      {
        label: "Challenge",
        body: [
          "같은 음식의 다른 이름을 묶는 작업은 직접 만든 40쌍 테스트에서 0.90이 나왔지만, 실제 운영 데이터에서는 약 70%에 그쳤습니다. 이후 운영 데이터에서 뽑은 평가 데이터를 고정해 두고, 모델을 바꿀 때마다 같은 데이터로 비교했습니다.",
          "어떤 음식의 검색량이 비교 기준으로 쓰는 떡볶이의 25배로 집계된 적도 있습니다. 모델이 ‘영화’라는 단어를 그 음식의 다른 이름으로 잘못 묶은 것이 원인이었습니다. 등록된 이름 641개를 정리하고, 잘못 묶인 이름과 비정상적인 검색량을 매일 점검하도록 했습니다.",
        ],
      },
      {
        label: "Result",
        body: [
          "실제로 유행한 디저트와 음료 28개 가운데 27개를 찾아 등록했습니다.",
          "직접 학습시킨 4B 모델이 30B 범용 모델보다 판정 항목 7개 중 6개에서 높은 점수를 받았습니다. 음식인지 구분하는 F1은 0.905에서 0.947로, 카페에 어울리는지 판정하는 F1은 0.846에서 0.942로 올랐습니다.",
          "검색량 변화로 유행을 예측하는 모델은 학습에 쓰지 않은 이후 기간의 데이터에서 AUC 0.839를 기록했습니다. 단순히 증가율만 볼 때는 0.656이었습니다.",
        ],
      },
    ],
    stack: [
      "Python",
      "Qwen3-4B",
      "LoRA SFT",
      "Knowledge Distillation",
      "vLLM",
      "scikit-learn",
      "Naver DataLab API",
      "Prometheus",
      "Grafana",
      "Docker",
    ],
    media: [
      {
        type: "image",
        src: "/media/trend-radar.webp",
        alt: "다크 테마의 트렌드 레이더 화면. 추적 중 10,668개, 주시 330, 유력 15, 유행 5 숫자와 함께 이름별 단계·근거 문장·최근 90일 검색 흐름·떡볶이 대비 검색 배수가 표로 보인다.",
        caption: "트렌드 레이더 — 매일 06:00 자동 갱신. 단계·근거 문장·90일 검색 흐름·떡볶이 대비 배수",
      },
      {
        type: "image",
        src: "/media/trend-judge-scoreboard.webp",
        alt: "판정 스코어보드. 30B·4B 후보 모델 6개와 상용 참조 모델 2개를 같은 평가셋 500개로 7개 속성별 점수로 비교한 표.",
        caption: "판정 스코어보드 — 같은 평가셋 500개로 모든 후보 모델을 채점",
      },
      {
        type: "image",
        src: "/media/trend-judge-chart.webp",
        alt: "판정 6개 속성에서 30B 범용 모델과 4B 증류 모델의 점수를 비교한 막대 그래프. 그래프에 있는 6개 항목 모두 4B가 높다.",
        caption: "4B 모델이 30B 범용 모델보다 높은 점수를 받은 6개 항목",
      },
      {
        type: "image",
        src: "/media/trend-grafana.webp",
        alt: "Grafana 운영 대시보드. 일일 파이프라인 종료 코드, 소요 시간, 소스별 수집 문서 수, 단계별 항목 수, 외부 API 호출량, 로컬 LLM 처리량과 지연 패널.",
        caption: "Grafana 운영 화면 — 파이프라인 단계별 지표와 vLLM 처리량·지연",
      },
    ],
    repo: null,
  },
  {
    code: "PRJ-02",
    org: "만월회 · 사내 AI 시스템 · 2026.09 — 운영 중",
    title: "재구매 예측 — 매장별 식자재 주문 시점 예측",
    titleEn: "Reorder Forecasting — When Will a Store Buy Again?",
    overview: "카페와 베이커리가 어떤 식자재를 언제, 얼마나 다시 주문할지 예측하는 시스템입니다. 주문할 때가 가까워지면 만월체크 앱에서 알림을 보내고, 장바구니에 담을 품목과 수량을 제안합니다. 2026년 9월 28일부터 매일 자동으로 실행되고 있습니다.",
    spec: [
      {
        label: "Problem",
        body: [
          "같은 식자재라도 매장마다 주문하는 주기가 다르고, 주문할 때를 놓치면 영업에 차질이 생깁니다. 이미 주문한 뒤에 오는 알림은 도움이 되지 않기 때문에, 조금 일찍 알리더라도 늦지 않는 쪽을 우선했습니다.",
        ],
      },
      {
        label: "My Role",
        body: [
          "약 2년 치 주문 데이터를 정리했습니다. 중복처럼 보이던 행이 실제로는 부분 배송과 취소 기록이라는 것을 확인하고, 상품 단위로 추적하는 방식으로 바꿨습니다.",
          "구매 횟수에 따라 예측 방법을 나눴습니다. 첫 구매 뒤에는 품목별 중앙값, 두 번째에는 직전 간격을 쓰고, 세 번째부터 XGBoost로 예측합니다.",
          "미래 데이터가 섞이지 않도록 모든 값을 예측하는 시점 기준으로 다시 계산하고, 월별 12개 구간을 시간 순서대로 검증했습니다.",
          "BigQuery, Cloud Run, Firestore, Cloud Functions를 연결해 예측 결과가 앱 알림까지 이어지도록 만들었습니다. 전체 과정을 한 번 실행하는 데 1~2분이 걸립니다.",
        ],
      },
      {
        label: "Decision",
        body: [
          "처음에는 예측한 날짜와 실제 주문일의 차이를 줄이는 데 집중했습니다. 그런데 빗나간 323건을 살펴보니 309건이 일찍 알린 경우였습니다. 일찍 알린 것과 늦게 알린 것을 똑같은 오차로 볼 수 없다고 판단해, 늦은 알림의 비율을 주요 기준으로 바꿨습니다.",
          "주문 주기에 따라 모델을 따로 쓰는 방법도 시험했습니다. 주기가 짧아지는 매장에서는 늦은 알림이 15.2%에서 0.8%로 크게 줄었지만, 전체로 보면 차이가 0.4%p 이내였습니다. 일부 매장의 개선 폭을 포기하는 대신 관리하기 쉬운 모델 하나를 택했고, 예측에 걸리는 시간은 20초에서 3.6초로 줄었습니다.",
        ],
      },
      {
        label: "Challenge",
        body: [
          "운영을 시작하고 2주가 지났는데 예측을 보정한 기록이 한 건도 없었습니다. 배송 전 보류 상태인 주문이 비교 대상에서 빠지고 있었습니다. 추천한 품목과 수량을 저장해 두었다가 구매가 확정되면 실제 주문과 비교하도록 고쳤습니다.",
        ],
      },
      {
        label: "Result",
        body: [
          "과거 주문으로 검증했을 때 예측일과 실제 주문일의 평균 오차가 8.44일에서 5.56일로 34% 줄었습니다.",
          "한 번 놓친 매장과 품목을 다시 놓치지 않도록 보정해, 반복해서 놓치는 비율을 2.5%에서 1.0%로 낮췄습니다. 매일 수천 건의 제안을 앱 알림과 장바구니로 보내고 있습니다.",
          "알림이 실제로 재구매를 늘렸는지는 아직 확인하지 못했습니다. 비교할 수 있도록 전체 대상의 5%에는 알림을 보내지 않고 있습니다.",
        ],
      },
    ],
    stack: [
      "Python",
      "XGBoost",
      "TabPFN",
      "Pandas",
      "BigQuery",
      "Cloud Run Jobs",
      "Firestore",
      "Cloud Functions",
      "Prometheus",
      "Grafana",
      "Docker",
    ],
    media: [
      {
        type: "image",
        src: "/media/reorder-grafana-bench.webp",
        alt: "Grafana 모델 벤치마크 대시보드. 같은 검증 1,196건에서 단순 기준, 전체 이력, 최근 가중치, XGBoost 후보를 비교한 표와 그래프.",
        caption: "모델 벤치마크 — 같은 검증 1,196건에서 기준·전체 이력·최근 가중치·XGBoost 비교",
      },
      {
        type: "image",
        src: "/media/reorder-grafana-final.webp",
        alt: "Grafana 최종 시험 대시보드. 후보를 고정한 뒤 처음 보는 기간 786건으로 평가한 지표 표, 날짜별 오차 그래프, 구매 이력 집단별 약점 표.",
        caption: "최종 시험 — 후보 고정 후 처음 보는 기간으로 평가, 집단별 약점까지 공개",
      },
      {
        type: "image",
        src: "/media/reorder-baseline-xgb.webp",
        alt: "기준 모델 8.44일과 XGBoost 5.56일의 재구매일 MAE를 비교한 막대 그래프",
        caption: "재구매일 MAE — 기준 모델 8.44일 → XGBoost 5.56일",
      },
      {
        type: "image",
        src: "/media/reorder-ratchet.webp",
        alt: "v7과 v8 래칫 보정의 n번째 놓침 건수를 비교한 막대 그래프. v8에서 두 번째·세 번째 놓침이 크게 줄었다.",
        caption: "래칫 보정 — 같은 매장·품목의 두 번째 놓침은 절반 이하, 세 번째는 거의 사라짐",
      },
    ],
    repo: null,
  },
  {
    code: "PRJ-03",
    org: "42 Wolfsburg · Applied Deep Learning · 2026.03 — 2026.06",
    title: "아우토반 트럭 주차공간 예측",
    titleEn: "Autobahn Truck Parking Availability Prediction",
    overview:
      "트럭 운전자가 도착할 시점의 주차 가능 여부를 예측해, 운행·휴식 시간 규정 안에서 안전하게 정차할 지점을 고를 수 있도록 돕는 서비스입니다.",
    spec: [
      {
        label: "Problem",
        body: [
          "독일 아우토반에서는 밤마다 트럭을 세울 자리가 부족합니다. 지금 자리가 비어 있다고 해도 몇 시간 뒤 도착했을 때 주차할 수 있을지는 알 수 없습니다.",
        ],
      },
      {
        label: "My Role",
        body: [
          "약 16만 건 규모의 독일 Toll Collect SID 통행 데이터 수집 및 전처리",
          "휴게소별 시공간 수요 패턴 분석",
          "시간·위치·경로 맥락·수요를 다루는 피처 파이프라인 구축",
          "LightGBM 베이스라인 학습 및 딥러닝 모델과 성능 비교",
          "TimescaleDB(시계열 저장), Feast(피처 서빙), Redis(예측 캐시) 연동",
          "Kubernetes 기반 추론 스택 배포",
          "Grafana 대시보드로 데이터 수집, 예측 오차(MAE), 작업 상태 모니터링",
          "Flutter로 iOS / Android 공용 내비게이션 클라이언트 구현",
        ],
      },
      {
        label: "Challenge",
        body: [
          "시간대와 요일에 따라 데이터 분포가 크게 달라지는 문제를 확인했습니다. 단일 모델에 의존하는 대신, 계절성 기준값(seasonal baseline)과 머신러닝 모델을 나란히 비교하는 구조를 설계해 어떤 조건에서 모델이 기준값보다 실제로 나은지 검증했습니다.",
        ],
      },
      {
        label: "Result",
        body: [
          "경로를 반영한(route-aware) 예측 모델과 추론 스택을 Kubernetes 위에서 동작시켰고, 사용자의 경로와 예상 도착 시간을 기준으로 주차 가능성을 안내하는 프로토타입을 구현했습니다.",
        ],
      },
    ],
    stack: [
      "Python",
      "PyTorch",
      "LightGBM",
      "Pandas",
      "NumPy",
      "Kubernetes",
      "TimescaleDB",
      "Feast",
      "Redis",
      "Grafana",
      "Flutter",
    ],
    stage: [0, 0, 0, 1],
    media: [
      {
        type: "image",
        src: "/media/autobahn-grafana.webp",
        alt: "ML Forecast Pipeline 이라는 이름의 Grafana 대시보드. 챔피언 모델 번호, SID 인제스션 속도, 예측 MAE, 잡 상태 패널이 보인다.",
        caption: "Grafana 대시보드 — 통행 데이터 수집, Feast 반영 지연, 예측 시점별 MAE",
        portrait: true,
      },
      {
        type: "image",
        src: "/media/autobahn-flutter-nav.webp",
        alt: "Flutter로 만든 TruckStop Finder 앱이 iOS 시뮬레이터 두 대에서 각각 경로 추천 화면과 로그인 화면을 보여주는 모습",
        caption: "Flutter 클라이언트 — 경로별 휴게소 추천 및 도착 시각 안내 (iOS / Android 공용)",
        portrait: true,
      },
    ],
    repo: null,
  },
  {
    code: "PRJ-04",
    org: "만월회 · 모바일 앱 · 2026.09 — 출시·운영 중",
    title: "디저트맵 — 유행 디저트 판매처 지도 앱",
    titleEn: "Dessert Map — Finding Where Trending Desserts Are Sold",
    overview: "피자설기나 버터떡처럼 유행하는 디저트를 주변 어느 매장에서 파는지 알려 주는 지도 앱입니다. 블로그와 카페 글을 지역 검색 결과와 대조해 판매처를 찾고, 사용자 제보와 관리자 확인을 거쳐 정보를 갱신합니다. App Store와 Google Play에 출시했고 과일모찌, 버터떡, 두쫀쿠 등으로 디저트를 넓혀 가고 있습니다.",
    spec: [
      {
        label: "Problem",
        body: [
          "유행 디저트는 파는 곳이 매일 늘지만 정보가 블로그·인스타에 흩어져 있고, 매장마다 판매 시간·가격·판매 여부가 다릅니다. 텍스트에서 매장명을 추측하는 첫 수집기는 '부평떡집'·'대한민국' 같은 오탐을 만들었습니다.",
        ],
      },
      {
        label: "My Role",
        body: [
          "기획부터 수집기·서버·앱·관리자 화면·스토어 출시까지 1인 개발",
          "수집기 재설계: 매장은 지역검색 API가 돌려준 실제 매장으로만 등록하고, 이름+지역이 일치하는 글 2건 이상이면 확정·1건이면 유력·나머지는 검수 대기로 분리",
          "전국 17개 시·도 단위 수집, 매일 자동 갱신과 30일 미노출 매장 정리",
          "Flutter 지도 앱: 내 주변 가까운 순, 가격·판매 시간, 네이버 지도 길찾기, 즐겨찾기, 디저트 종류 선택·검색",
          "'더 이상 안 팔아요' 제보는 서로 다른 사용자 3건 이상일 때만 배지 → 관리자 확인 후 반영 (장난 제보 방지)",
          "관리자 웹: 판매처 후보 검수(최근 180일 근거 필수), 수집 내역, 이용 분석",
          "FastAPI·PostgreSQL 프로토타입에서 Firebase Functions·Firestore·Authentication으로 이전",
        ],
      },
      {
        label: "Result",
        body: [
          "iOS·Android 정식 출시 후 버전별 업데이트 운영 (Flutter 테스트 130여 개)",
          "피자설기에서 과일모찌 140곳·버터떡 108곳·두쫀쿠 251곳 등으로 디저트 카테고리 확장",
          "Trend Radar(PRJ-01)가 찾은 유행 디저트를 지도로 바로 확장하는 흐름으로 연결",
        ],
      },
    ],
    stack: [
      "Flutter",
      "Dart",
      "Python",
      "Firebase Functions",
      "Firestore",
      "Firebase Auth",
      "FastAPI",
      "PostgreSQL",
      "Naver / Kakao API",
    ],
    media: [
      {
        type: "image",
        src: "/media/dessertmap-map.webp",
        alt: "디저트맵 앱 지도 화면. 지도 위 매장 핀과 아래 가까운 매장 목록, 가격이 표시된다.",
        caption: "지도 홈 — 내 주변 판매처와 가격, 가까운 순 목록",
        portrait: true,
      },
      {
        type: "image",
        src: "/media/dessertmap-detail.webp",
        alt: "디저트맵 매장 상세 화면. 피자설기 사진, 매장 주소, 가격, 판매 시간, 네이버 지도 길찾기 버튼.",
        caption: "매장 상세 — 가격·판매 시간·근거 글·길찾기",
        portrait: true,
      },
      {
        type: "image",
        src: "/media/dessertmap-landing.webp",
        alt: "디저트맵 다운로드 페이지. 피자설기 사진 위에 '먹고 싶은 그 순간, 찾고 싶은 그곳' 문구와 App Store·Google Play 버튼.",
        caption: "다운로드 페이지 — App Store·Google Play 출시",
      },
      {
        type: "image",
        src: "/media/dessertmap-admin.webp",
        alt: "디저트맵 관리자 웹의 수집 내역 화면. 검색 결과 1700, 매장 연결 1326, 새 판매처 후보 23 수치와 수집 목록.",
        caption: "관리자 웹 — 수집 내역과 판매처 후보 검수",
      },
    ],
    repo: null,
  },
  {
    code: "PRJ-05",
    org: "만월회 · 모바일 앱 · 2026.09 — 현재",
    title: "만월체크 — 매장 운영 앱의 주문·결제 개선",
    titleEn: "Manwol Check — From Field Reports to Shipped Fixes",
    overview: "카페 사장님과 직원이 매뉴얼, 근태, 레시피, 재고를 관리하고 식자재도 주문하는 앱입니다. 운영 중이던 앱을 이어받아 주문·결제 기능 개선, 장애 대응, 스토어 출시를 맡고 있습니다. 코드는 주로 AI 코딩 도구로 작성하고, 저는 동료들과 요구사항을 정리하고 구현 방식을 결정한 뒤 실제 주문과 결제가 제대로 되는지 확인합니다.",
    spec: [
      {
        label: "Problem",
        body: [
          "일부 상품을 함께 주문하면 배송비가 두 번 계산된다는 제보를 동료 매니저에게 받았습니다. 확인해 보니 제보받은 상품만의 문제가 아니었습니다. 배송 설정이 빠진 상품이라면 어디서든 같은 일이 생길 수 있었습니다.",
        ],
      },
      {
        label: "Decision",
        body: [
          "상품마다 빠진 설정을 채우는 대신, 배송 설정이 없는 상품은 기본 배송으로 묶어 계산하도록 서버의 계산 방식을 바꿨습니다. 앞으로 설정이 빠진 상품이 등록되더라도 배송비가 두 번 붙지 않습니다.",
          "새로 만든 테스트가 수정 전 코드에서는 실패하고 수정 후에는 통과하는지 확인했고, 서버 테스트 1,362개를 모두 통과한 뒤 배포했습니다. 같은 상품은 자사몰에서도 배송비가 같아야 하므로 두 시스템의 계산 결과도 두 차례 비교했습니다.",
        ],
      },
      {
        label: "Payments",
        body: [
          "토스페이먼츠와 브랜드페이를 연동해 실제 결제가 되도록 하고, 등록한 카드로 바로 결제하는 「만월페이」를 출시했습니다.",
          "Android는 지문, iOS는 Face ID로 결제할 수 있게 했습니다. 두 기기에서 카드 등록부터 결제까지 직접 해 보며 확인했습니다.",
        ],
      },
      {
        label: "Incidents",
        body: [
          "웹에서 쓴 적립금이 앱에 늦게 반영되면서 잔액 부족으로 주문이 자동 취소되는 문제가 있었습니다. 복사해 둔 값 대신 결제하는 순간의 실제 잔액을 조회하도록 고쳤습니다.",
          "iOS에서 생체인증 결제가 되지 않아 진단용 빌드를 만들어 원인을 좁혔습니다. 웹뷰가 처음 불러오는 페이지와 결제 SDK 버전이 문제였고, 빈 페이지를 먼저 불러오고 생체인증을 지원하는 SDK 버전으로 바꿔 해결했습니다.",
          "적립금으로 결제할 수 없던 장애는 배포할 때 빠진 환경변수를 찾아 다시 배포해 복구했습니다.",
        ],
      },
      {
        label: "Result",
        body: [
          "배송비가 두 번 계산되던 문제를 고쳤습니다. 앱에서 판매하는 상품은 자사몰과 배송비가 모두 일치하는 것을 확인했습니다.",
          "실제 결제부터 생체인증 결제까지 Android와 iOS에 출시했습니다. 2026년 12월 현재 App Store와 Google Play에서 3.1.6 버전을 운영하고 있습니다.",
        ],
      },
    ],
    stack: [
      "Flutter",
      "Dart",
      "Firebase",
      "Cloud Functions",
      "Toss Payments",
      "Toss BrandPay",
      "WKWebView",
      "Android WebView",
      "Remote Config",
      "Figma",
    ],
    stage: [0, 0, "pay", "pay", 1],
    media: [
      {
        type: "image",
        src: "/media/omcheck-shop.webp",
        alt: "만월체크 식자재몰 홈. 상품 검색창과 베이커리/디저트·음료베이스·매장용품 등 카테고리별 상품 수가 사진 타일로 보인다.",
        caption: "식자재몰 — 카테고리별 상품과 검색",
        portrait: true,
      },
      {
        type: "image",
        src: "/media/omcheck-home.webp",
        alt: "만월체크 사장님 홈. 날짜 탭, 오픈·마감 매뉴얼 카드, AI 커피셋팅, 기타 매뉴얼 목록과 하단 탭.",
        caption: "홈 — Figma 새 디자인으로 교체한 날짜 탭·매뉴얼 카드",
        portrait: true,
      },
    ],
    repo: null,
  },
  {
    code: "PRJ-06",
    org: "42 Wolfsburg · SEA:ME Capstone · 2026.02 — 2026.05",
    title: "통합 디지털 콕핏",
    titleEn: "Integrated Digital Cockpit",
    overview:
      "Raspberry Pi 4 한 대 위에서 Xen 하이퍼바이저로 도메인을 분리해, 디지털 클러스터·헤드 유닛·주차 보조 기능을 하나의 차량용 콕핏으로 통합한 프로젝트입니다.",
    spec: [
      {
        label: "Problem",
        body: [
          "실제 차량 소프트웨어는 하나의 애플리케이션이 아니라, 서로 다른 신뢰 수준과 실시간 요구를 가진 여러 시스템이 한 하드웨어 위에서 동작하는 구조입니다. 이 혼합 중요도(mixed-criticality) 구조를 축소된 환경에서 직접 구성해 보는 것이 목표였습니다.",
        ],
      },
      {
        label: "My Role",
        body: [
          "Xen 하이퍼바이저 기반 Dom0 / DomU 분리 환경 구성",
          "Yocto / BitBake 로 커스텀 Embedded Linux 이미지 빌드",
          "Qt/QML 기반 디지털 클러스터 및 헤드 유닛 HMI 개발",
          "CAN Bus를 통한 차량 데이터 송수신 구현",
          "초음파 센서 기반 Parking Distance Control 구현",
          "도메인 간 데이터 흐름 및 통신 구조 분석",
        ],
      },
      {
        label: "Challenge",
        body: [
          "가상화된 도메인 사이에서 CAN 데이터와 센서 값을 지연 없이 전달하는 것이 가장 어려웠습니다. 계층별로 로그를 남겨 병목이 드라이버·IPC·렌더링 중 어디서 발생하는지 분리해 확인하고, 전달 경로를 단순화하는 방향으로 접근했습니다.",
        ],
      },
      {
        label: "Result",
        body: [
          "센서 입력 → CAN 전송 → 클러스터 화면 표시까지 이어지는 경로를 하나의 보드 위에서 동작시켰고, 전체 스택을 RC카 플랫폼에 이식해 실제 하드웨어에서 동작을 검증했습니다.",
        ],
      },
    ],
    stack: [
      "C++",
      "Xen Hypervisor",
      "Yocto / BitBake",
      "Embedded Linux",
      "Qt / QML",
      "CAN Bus",
      "Raspberry Pi 4",
    ],
    media: [
      {
        type: "image",
        src: "/media/cockpit-cluster.webp",
        alt: "Raspberry Pi에 연결된 와이드 디스플레이에 속도·휠 RPM·랩타임·드라이브 모드가 표시된 디지털 클러스터 화면",
        caption: "인스트루먼트 클러스터 — 속도·휠 RPM·랩타임·배터리 상태 표시",
      },
      {
        type: "image",
        src: "/media/cockpit-head-unit.webp",
        alt: "7인치 디스플레이에 동작 중인 헤드 유닛 미디어 플레이어 화면",
        caption: "헤드 유닛 — 미디어 플레이어 및 차량 상태 연동 UI",
      },
      {
        type: "image",
        src: "/media/cockpit-pdc.webp",
        alt: "초음파 센서가 장착된 RC카와 주차 거리 제어 화면이 표시된 디스플레이",
        caption: "Parking Distance Control — 초음파 센서 거리값 시각화",
      },
      {
        type: "video",
        src: "/media/pdc-demo.mp4",
        poster: "/media/pdc-demo-poster.webp",
        alt: "PDC 시스템이 장애물과의 거리를 실시간으로 표시하는 동작 영상",
        caption: "PDC 동작 영상 — 실제 하드웨어에서 거리 측정·표시 검증",
      },
    ],
    repo: null,
  },
  {
    code: "PRJ-07",
    org: "42 Network · System Administration · 2025.06 — 2025.07",
    title: "컨테이너 기반 웹 인프라",
    titleEn: "ContainerWeb — Containerized Web Infrastructure",
    overview:
      "직접 작성한 Debian 이미지로 LEMP 스택을 구성하고, Docker Compose로 선언적으로 오케스트레이션한 멀티 컨테이너 웹 인프라입니다.",
    spec: [
      {
        label: "My Role",
        body: [
          "NGINX · WordPress(PHP-FPM) · MariaDB 컨테이너를 커스텀 Debian 이미지로 직접 빌드",
          "NGINX를 TLS 종단 리버스 프록시로 구성 (TLSv1.2 / 1.3, self-signed 인증서)",
          "FastCGI로 PHP 요청을 PHP-FPM에 전달하는 경로 구성",
          "Docker secrets, 격리된 bridge 네트워크, bind-mount 볼륨으로 보안·영속성 처리",
          "Makefile과 멱등성 있는 셸 스크립트로 빌드·수명주기 자동화",
        ],
      },
      {
        label: "Focus",
        body: [
          "컨테이너 이미지를 베이스에서부터 직접 만들어 각 계층이 무엇을 하는지 확인하는 것에 집중했습니다. 설정을 이미지 안에 숨기지 않고, 재현 가능한 형태로 밖에 드러내는 구조를 지향했습니다.",
        ],
      },
    ],
    stack: [
      "Docker",
      "Docker Compose",
      "NGINX",
      "MariaDB",
      "WordPress / PHP-FPM",
      "Bash",
    ],
    media: [],
    repo: null,
  },
  {
    code: "PRJ-08",
    org: "42 Network · System Administration",
    title: "Kubernetes GitOps 파이프라인",
    titleEn: "Inception-of-Things (IoT) — Kubernetes GitOps",
    overview:
      "Vagrant로 재현 가능한 멀티 노드 K3s 클러스터를 만들고, Argo CD로 Git 저장소와 클러스터 상태를 동기화하는 GitOps 배포 파이프라인을 구성했습니다.",
    spec: [
      {
        label: "My Role",
        body: [
          "Vagrant 기반 멀티 노드 K3s 클러스터(server / agent) 프로비저닝",
          "host 기반 Ingress 라우팅으로 워크로드 외부 노출",
          "K3d를 이용한 로컬 Kubernetes 환경 구성",
          "Argo CD로 Git 매니페스트를 클러스터에 자동 동기화하는 CD 파이프라인 구현",
          "Git 매니페스트 수정만으로 애플리케이션 버전이 롤아웃되는지 반복 검증",
        ],
      },
      {
        label: "Focus",
        body: [
          "‘클러스터에 무엇이 떠 있는가’의 기준을 Git에 두는 방식을 직접 구성해보고, 수동 배포와 무엇이 달라지는지 확인했습니다.",
        ],
      },
    ],
    stack: ["K3s", "K3d", "Vagrant", "Argo CD", "Kubernetes Ingress", "Docker"],
    media: [],
    repo: null,
  },
];

/* --- 42 과정에서 수행한 과제 ------------------------------------------- */

const byCode = (codes: string[]) =>
  codes.map((code) => projects.find((project) => project.code === code)!);
/** 사이트와 PDF에서 크게 보여줄 프로젝트(순서대로). */
export const mainProjects = byCode(["PRJ-09", "PRJ-05", "PRJ-02", "PRJ-01"]);
/** 간단히 보여줄 프로젝트. 07·08은 42 과제와 겹쳐 내용만 남겨 두고 숨긴다. */
export const otherProjects = byCode(["PRJ-04", "PRJ-03", "PRJ-06"]);

export type Course = {
  name: string;
  ko: string;
  desc: string;
  learned: string[];
};

export const curriculumIntro =
  "42는 강의 없이 과제와 동료 평가로만 진행됩니다. 모르는 기술도 공식 문서부터 찾아 읽고 직접 만들어 보면서 배웠습니다.";

export const curriculum: { group: string; items: Course[] }[] = [
  {
    group: "C · 시스템 프로그래밍",
    items: [
      {
        name: "ft_printf",
        ko: "표준 출력 함수 재구현",
        desc: "C 표준 printf를 가변 인자와 포맷 파서로 직접 구현하고, 이후 과제에서 재사용할 정적 라이브러리로 묶었습니다.",
        learned: ["가변 인자", "포맷 파싱", "정적 라이브러리", "Makefile"],
      },
      {
        name: "Minishell",
        ko: "셸 구현",
        desc: "bash의 동작을 축소해 구현했습니다. 명령어 파싱부터 fork/exec, 파이프, 리다이렉션, 시그널 처리까지 셸의 실행 경로를 직접 만들었습니다.",
        learned: ["fork / exec", "pipe", "redirection", "signal", "파서 설계"],
      },
      {
        name: "Philosophers",
        ko: "동시성 문제",
        desc: "식사하는 철학자 문제를 스레드와 뮤텍스로 구현하며, 데드락과 기아 상태 없이 자원을 나눠 쓰는 방법을 다뤘습니다.",
        learned: ["pthread", "mutex", "deadlock", "race condition"],
      },
    ],
  },
  {
    group: "네트워크 · 서버",
    items: [
      {
        name: "NetPractice",
        ko: "컴퓨터 네트워크",
        desc: "잘못 구성된 네트워크를 직접 고치는 과제로, IP 주소 체계와 서브넷 마스크, 라우팅 테이블이 어떻게 맞물리는지 익혔습니다.",
        learned: ["TCP / IP", "서브넷", "라우팅"],
      },
      {
        name: "ft_IRC",
        ko: "IRC 서버",
        desc: "RFC 기준의 IRC 서버를 C++로 구현했습니다. 하나의 이벤트 루프로 다수 클라이언트를 논블로킹 처리하고, 채널·권한·명령어 프로토콜을 파싱했습니다.",
        learned: ["논블로킹 I/O", "poll", "프로토콜 파싱", "다중 클라이언트"],
      },
      {
        name: "Webserv",
        ko: "HTTP 서버",
        desc: "HTTP/1.1 서버를 직접 구현했습니다. 설정 파일 파싱, 라우팅, 정적 파일 제공, CGI 실행까지 요청 처리 경로 전체를 다뤘습니다.",
        learned: ["HTTP/1.1", "socket", "CGI", "설정 파서"],
      },
    ],
  },
  {
    group: "리눅스 · 인프라",
    items: [
      {
        name: "Born2beRoot",
        ko: "리눅스 서버 구축",
        desc: "가상머신 위에 Debian 서버를 직접 구축했습니다. LVM 암호화 파티션, SSH·방화벽·sudo 정책, 비밀번호 규칙, 모니터링 스크립트를 설정하며 리눅스 시스템 관리의 기본을 익혔습니다.",
        learned: ["Linux", "LVM", "SSH", "UFW", "cron"],
      },
      {
        name: "Inception",
        ko: "컨테이너 인프라",
        desc: "NGINX·WordPress·MariaDB를 각각의 컨테이너로 분리하고, 이미지를 베이스부터 직접 작성해 Docker Compose로 묶었습니다. (PRJ-07)",
        learned: ["Docker", "Compose", "NGINX", "TLS", "Docker secrets"],
      },
      {
        name: "Inception-of-Things",
        ko: "쿠버네티스 GitOps",
        desc: "Vagrant로 K3s 클러스터를 프로비저닝하고, Argo CD로 Git 저장소와 클러스터 상태를 동기화하는 배포 파이프라인을 구성했습니다. (PRJ-08)",
        learned: ["K3s / K3d", "Argo CD", "GitOps", "Ingress"],
      },
    ],
  },
  {
    group: "C++ · 렌더링 · 함수형",
    items: [
      {
        name: "CPP Modules",
        ko: "C++ 객체지향",
        desc: "C++의 기능을 단계별로 구현했습니다. 상속과 다형성, 연산자 오버로딩, 템플릿, 캐스팅, STL 컨테이너를 직접 다뤘습니다.",
        learned: ["OOP", "템플릿", "STL", "캐스팅", "예외 처리"],
      },
      {
        name: "cub3D",
        ko: "레이캐스팅 렌더러",
        desc: "레이캐스팅으로 3D 시점을 그리는 미로 게임을 만들었습니다. 벡터 연산, 렌더링 루프, 텍스처 매핑과 이벤트 처리를 직접 구현했습니다.",
        learned: ["레이캐스팅", "MiniLibX", "벡터 연산", "이벤트 루프"],
      },
      {
        name: "OCaml",
        ko: "함수형 프로그래밍",
        desc: "불변성, 패턴 매칭, 고차 함수, 타입 시스템을 다루며 명령형과는 다른 방식으로 문제를 나누는 법을 익혔습니다.",
        learned: ["함수형", "패턴 매칭", "타입 추론", "불변성"],
      },
    ],
  },
];

export type Experience = {
  org: string;
  program: string;
  period: string;
  location?: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    org: "만월회 (만월상회)",
    program: "Forward Deployed Engineer",
    period: "2026.09 — 현재",
    location: "대한민국",
    bullets: [
      "2026년 11월 자사몰 전환 프로젝트를 인계받아 운영 정책 비교, 데이터 이관, 전환 리허설을 맡고 있습니다. 서버 환경과 사내 시스템 연동은 동료와 분담합니다.",
      "매장 운영 앱 「만월체크」의 요구사항 정리, 주문·결제 개선, 장애 대응, 스토어 출시를 담당합니다.",
      "매장별 재구매 시점 예측 시스템을 개발해 앱 알림과 장바구니 제안에 연결했습니다.",
      "새로 유행하는 디저트와 음료를 찾는 시스템을 개발해 사내 GPU 서버에서 매일 운영합니다.",
      "디저트 판매처 지도 앱 「디저트맵」을 혼자 개발해 App Store와 Google Play에 출시했습니다.",
    ],
  },
  {
    org: "삼성현역사문화관",
    program: "연구원 · Researcher",
    period: "2025.03 — 2025.12",
    location: "경산, 대한민국",
    bullets: [
      "유물 데이터셋 관리 및 분석, 역사 기록·전시 자료 컬렉션 데이터베이스 구축 및 유지보수",
      "관내 소프트웨어 시스템 및 내부 디지털 인프라 운영·관리",
      "전시 해설 문안, 소셜 미디어 콘텐츠 등 대외 공개 자료 작성",
    ],
  },
];

export type Award = {
  title: string;
  event: string;
  org: string;
  period: string;
  bullets: string[];
  media: Media[];
};

export const awards: Award[] = [
  {
    title: "대상 (Grand Prize)",
    event: "ESG 리빙랩 매칭 해커톤",
    org: "교육부",
    period: "2024.12",
    bullets: [
      "광고대행사 ‘텀즈원’과 협업한 팀을 이끌며 기획부터 최종 발표까지 담당",
      "ESG 중심 사내 소프트웨어 시스템의 전체 구조와 업무 흐름 설계",
      "협업 기업의 요구사항에 맞춰 최종 제안 내용을 조율",
    ],
    media: [
      {
        type: "image",
        src: "/media/esg-hackathon.webp",
        alt: "ESG 리빙랩 매칭데이 행사장에서 ‘대상’이라고 적힌 상장 패널을 들고 서 있는 모습",
        caption: "ESG 리빙랩 매칭데이 — 대상 수상",
        portrait: true,
      },
    ],
  },
  {
    title: "Rising Star Award",
    event: "2025 Hackathon by 42 in Asia",
    org: "CDG · 42 Gyeongsan",
    period: "2025.11",
    bullets: [
      "복잡한 다국어 행정 문서를 디지털화하는 지능형 문서 처리(IDP) 시스템 개발",
      "PaddleOCR-VL(OCR) · XLM-RoBERTa(분류) · Ollama(요약)를 연결한 모듈형 AI 에이전트 파이프라인 설계",
      "전체 시스템을 Docker로 컨테이너화해 빠르게 배포",
    ],
    media: [
      {
        type: "image",
        src: "/media/asia-hackathon.webp",
        alt: "‘HACKATHON 2025 BY 42 IN ASIA’ 무대 앞에서 팀원들과 함께 42 아시아해커톤 현수막을 들고 찍은 단체 사진",
        caption: "2025 Hackathon by 42 in Asia · 방콕 — 팀 단체 사진",
      },
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "AI·데이터",
    items: ["Python", "LLM 파인튜닝 (LoRA SFT)", "지식 증류", "vLLM", "XGBoost", "LightGBM", "PyTorch", "시계열 예측", "평가셋 설계", "BigQuery"],
  },
  {
    group: "제품·연동",
    items: ["TypeScript", "Flutter", "PostgreSQL", "Firebase", "Cloud Functions", "Toss Payments / BrandPay", "외부 API 연동"],
  },
  {
    group: "배포·운영",
    items: ["Linux", "Docker", "Kubernetes", "GCP", "Cloud Run", "Prometheus", "Grafana", "C / C++"],
  },
  {
    group: "현장 문제 해결",
    items: ["요구사항 정리", "정책 대조", "데이터 이관·대조", "전환 리허설", "운영 장애 원인 분석"],
  },
];

export type Education = { school: string; detail: string; period: string };

export const education: Education[] = [
  {
    school: "한국방송통신대학교 PRIME College",
    detail: "인공지능 전공 (B.S.)",
    period: "2026.03 — 현재",
  },
  {
    school: "42 Wolfsburg — SEA:ME",
    detail: "Automotive Embedded AI · 폭스바겐코리아 후원",
    period: "2026.01 — 2026.08",
  },
  {
    school: "42 Gyeongsan — Common Core",
    detail: "C, C++, Unix, 알고리즘, 시스템 프로그래밍",
    period: "2024.01 — 2026.01",
  },
  { school: "영남대학교", detail: "역사학 전공 (B.A.)", period: "2018.03 — 2024.02" },
];

export const about = [
  "역사학을 전공한 뒤 42 경산에서 개발을 시작했습니다. 그 사이 삼성현역사문화관에서 연구원으로 일하며 유물과 전시 자료 데이터베이스도 관리했습니다. 이후 독일 42 볼프스부르크에서 차량용 소프트웨어와 트럭 주차 공간 예측 서비스를 만들었습니다. 지금은 만월회에서 일하면서 한국방송통신대학교에서 인공지능을 전공하고 있습니다.",
  "만월회에서는 고객 응대 담당자, 회계 담당자와 상의할 일이 많습니다. 사업자 인증 조건은 고객 응대 담당자의 이야기를 듣고 처음 계획을 바꿨고, 세금계산서 신청 기한은 회계 담당자에게 확인해 웹과 앱을 맞췄습니다. 코드만 봐서는 알 수 없는 기준이 많다는 걸 이런 일을 하면서 배웠습니다.",
  "만든 뒤에는 정말 나아졌는지 확인합니다. 재구매 예측에서는 더 복잡한 모델도 만들어 봤지만 전체 결과가 거의 같아서 관리하기 쉬운 쪽을 골랐습니다. 아직 확인하지 못한 효과는 확인하지 못했다고 적었습니다.",
];

export const sections = [
  { id: "projects", index: "01", title: "Projects", ko: "프로젝트" },
  { id: "experience", index: "02", title: "Experience", ko: "경력" },
  { id: "skills", index: "03", title: "Skills", ko: "기술" },
  { id: "awards", index: "04", title: "Awards", ko: "수상" },
  { id: "curriculum", index: "05", title: "42 Cursus", ko: "42 과제" },
  { id: "education", index: "06", title: "Education", ko: "학력" },
  { id: "about", index: "07", title: "About", ko: "소개" },
  { id: "contact", index: "08", title: "Contact", ko: "연락처" },
] as const;

/* --- 이력서 (/cv, /cv/ko → public/CV_Hyunjun*.pdf, `npm run pdf` 로 생성) --- */

export type CvEntry = {
  title: string;
  sub?: string;
  period: string;
  bullets?: string[];
};

export const cv = {
  lang: "en" as "en" | "ko",
  labels: {
    summary: "Summary",
    experience: "Experience",
    projects: "Projects",
    skills: "Technical Skills",
    education: "Education",
    awards: "Awards",
  },
  name: "Hyunjun Ahn",
  role: "Forward Deployed Engineer",
  contact: ["ahnhj99999@gmail.com", "+82 10-2553-3735", "Suwon, South Korea"],
  links: [
    { label: "github.com/hyunahn1", href: "https://github.com/hyunahn1" },
    {
      label: "linkedin.com/in/hyunjun-ahn",
      href: "https://www.linkedin.com/in/hyunjun-ahn-35659b305/",
    },
    { label: "velog.io/@hyunahn1", href: "https://velog.io/@hyunahn1" },
    { label: "hyunjun-portfolio-ten.vercel.app", href: "https://hyunjun-portfolio-ten.vercel.app" },
  ],
  photo: "/media/profile.jpg",
  summary:
    "Engineer who works with the people running the business, turns their problems into production systems, and stays on to operate them. At a B2B food-service company I took over a commerce platform migration and lead its policy reconciliation, data migration, and cutover rehearsals, own payments and incident response for a store-operations app, and built two AI systems that run every day. I use AI coding tools heavily for implementation and take responsibility for requirements, design decisions, verification, and release.",
  experience: [
    {
      title: "Manwol · Forward Deployed Engineer",
      sub: "B2B food-service e-commerce for cafés and bakeries · Suwon, South Korea",
      period: "Sep 2026 – Present",
      bullets: [
        "Took over an in-house commerce platform in Nov 2026 and lead policy reconciliation, data migration, and cutover rehearsals ahead of launch, sharing infrastructure and internal integrations with a colleague",
        "Work with operations, customer support, and accounting to turn requests into rules shared by web and app",
        "Own requirements, payments, incident response, and store releases for the Manwol Check app",
        "Run two AI systems daily (Reorder Forecasting, Trend Radar) and solo-built Dessert Map for the App Store and Google Play",
      ],
    },
    {
      title: "Samseonghyeon History and Culture Museum · Researcher",
      sub: "Gyeongsan, South Korea",
      period: "Mar 2025 – Dec 2025",
      bullets: [
        "Managed and analyzed artifact datasets; organized and maintained collection databases for historical records and exhibition documentation",
      ],
    },
  ] as CvEntry[],
  projects: [
    {
      title: "Commerce Platform Migration · Manwol",
      sub: "Next.js, TypeScript, Rust, PostgreSQL, GCP, Toss Payments · Pre-launch",
      period: "Nov 2026 – Present",
      bullets: [
        "Took over a colleague's foundation for moving a B2B store off a hosted platform; compared 9 policy areas and triaged 156 gaps before adding new features",
        "Reconciled every migrated reward balance against the source, traced mismatches to late-arriving history the balance rule had skipped, and reduced them to 0",
        "Completed two error-free cutover rehearsals and passed all 187 order, payment, and refund integration tests",
        "Designed a review gate in which Claude, GPT, and Gemini check each other's changes before commit and deploy; policy and money decisions stay with people",
      ],
    },
    {
      title: "Manwol Check — Store Operations App · Manwol",
      sub: "Flutter, Firebase Cloud Functions, Toss Payments, Toss BrandPay",
      period: "Sep 2026 – Present",
      bullets: [
        "Took over a live app and own it from requirements to release; traced a reported duplicate shipping charge to missing product settings, fixed the rule, and confirmed zero difference on app-sold products against the new store's quotes",
        "Shipped live Toss payments, saved-card checkout, and Face ID / fingerprint payment on iOS and Android",
        "Resolved production incidents including orders auto-canceled by stale reward balances and missing deployment variables",
      ],
    },
    {
      title: "Reorder Forecasting — Predicting When Stores Buy Again · Manwol",
      sub: "Python, XGBoost, TabPFN, Pandas, BigQuery, Cloud Run Jobs, Firestore, Cloud Functions, Grafana",
      period: "Sep 2026 – Present",
      bullets: [
        "Predicts per store × item reorder date and quantity so the app can push restock alerts and pre-filled carts; runs daily as a Cloud Run Job → Firestore → Cloud Functions pipeline",
        "XGBoost cut reorder-date MAE by 34% (8.44 → 5.56 days) under 12-fold monthly walk-forward validation with all features recomputed as of prediction time to prevent leakage",
        "Re-framed the target from date error to late-alert rate after error analysis; a ratchet correction cut repeat misses 2.5% → 1.0% in backtests, and a 5% no-alert holdout is kept to measure real impact",
      ],
    },
    {
      title: "Trend Radar — Early Detection of Emerging F&B Trends · Manwol",
      sub: "Python, Qwen3-4B, LoRA SFT, Knowledge Distillation, vLLM, scikit-learn, Prometheus, Grafana",
      period: "Sep 2026 – Present",
      bullets: [
        "Built a daily pipeline over ~150K collected posts from 6 sources (Naver blog/café, Instagram, YouTube in ko/en/ja/zh, communities), extracting newly appearing food names with a local LLM and tracking their search curves to flag trends before they go mainstream",
        "Distilled Qwen3-4B from teacher-model labels with rationales (Distilling Step-by-Step, LoRA SFT); the 7.5× smaller model beats a 30B general model on 6 of 7 judgment attributes (food F1 0.905 → 0.947, café-fit F1 0.846 → 0.942) and lifts extraction F1 0.654 → 0.747",
        "Serves 4 vLLM containers on demand on an in-house GPU at zero external LLM API cost; captures 98% of names mentioned in 5+ posts and registered 27 of 28 real trends in the gold set",
        "Trend classifier on search-curve features reaches AUC 0.839 on a time-based holdout (growth-rate rule: 0.656); added source-span grounding, alias validation, and daily anomaly checks after tracing a 25× search-volume inflation to a bad alias",
      ],
    },
    {
      title: "Dessert Map — Store Finder App for Trending Desserts · Manwol",
      sub: "Flutter, Python, Firebase Functions, Firestore, FastAPI, PostgreSQL, Naver / Kakao APIs",
      period: "Sep 2026 – Present",
      bullets: [
        "Solo-built and shipped an iOS / Android app that maps where trending desserts are sold; a daily collector across 17 provinces creates stores only from verified place results and confirms sales with 2+ matching posts",
      ],
    },
    {
      title: "Autobahn Truck Parking Availability Prediction · Applied Deep Learning",
      sub: "Python, PyTorch, LightGBM, Kubernetes, TimescaleDB, Feast, Redis, Grafana, Flutter",
      period: "Mar 2026 – Jun 2026",
      bullets: [
        "Collected and preprocessed ~160K Toll Collect SID records and analyzed spatiotemporal demand by rest area",
        "Compared LightGBM and deep models against a seasonal baseline to verify when a model actually beats the baseline",
        "Deployed the inference stack on Kubernetes with TimescaleDB, Feast, and Redis, monitored ingestion, MAE, and job status in Grafana, and built a Flutter navigation prototype that shows parking availability by route and arrival time",
      ],
    },
  ] as CvEntry[],
  skills: [
    { group: "AI & Data", items: "Python, LoRA fine-tuning, knowledge distillation, vLLM, XGBoost, LightGBM, PyTorch, time-series forecasting, evaluation design, BigQuery" },
    { group: "Product & Integration", items: "TypeScript, Flutter, PostgreSQL, Firebase, Cloud Functions, Toss Payments / BrandPay, third-party APIs" },
    { group: "Deploy & Operate", items: "Linux, Docker, Kubernetes, GCP, Cloud Run, Prometheus, Grafana, C / C++" },
    { group: "Field work", items: "Requirements discovery, policy reconciliation, data migration, cutover rehearsal, incident analysis" },
  ],
  education: [
    {
      title: "Korea National Open University – PRIME College",
      sub: "B.S. in Artificial Intelligence",
      period: "Mar 2026 – Present",
    },
    {
      title: "42 Wolfsburg – SEA:ME Program",
      sub: "Automotive Embedded AI · Sponsored by Volkswagen Korea",
      period: "Jan 2026 – Aug 2026",
    },
    {
      title: "42 Gyeongsan Common Core",
      sub: "C, C++, Unix, algorithms, systems programming",
      period: "Jan 2024 – Jan 2026",
    },
    { title: "Yeungnam University", sub: "B.A. in History", period: "Mar 2018 – Feb 2024" },
  ] as CvEntry[],
  awards: [
    {
      title: "Grand Prize · ESG Living Lab Matching Hackathon",
      sub: "Ministry of Education, Republic of Korea",
      period: "Dec 2024",
      bullets: [
        "Led a team with advertising agency ‘Terms One’ from concept to final presentation, architecting an ESG-focused internal software system",
      ],
    },
    {
      title: "Rising Star Award · 2025 Hackathon by 42 in Asia",
      sub: "CDG · 42 Gyeongsan",
      period: "Nov 2025",
      bullets: [
        "Built an intelligent document processing pipeline for multilingual government documents: PaddleOCR-VL (OCR), XLM-RoBERTa (classification), Ollama (summarization), containerized with Docker",
      ],
    },
  ] as CvEntry[],
};

export type Cv = typeof cv;

export const cvKo: Cv = {
  lang: "ko",
  labels: {
    summary: "자기소개",
    experience: "경력",
    projects: "프로젝트",
    skills: "기술",
    education: "학력",
    awards: "수상",
  },
  name: "안현준",
  role: "Forward Deployed Engineer",
  contact: ["ahnhj99999@gmail.com", "010-2553-3735", "경기 수원"],
  links: cv.links,
  photo: cv.photo,
  summary:
    "카페와 베이커리에 식자재를 공급하는 만월회에서 온라인 쇼핑몰과 매장 운영 앱을 개발합니다. 운영팀, 고객 응대 담당자, 회계 담당자와 요구사항을 정리하고 구현, 검증, 배포, 장애 대응까지 맡고 있습니다. 2026년 11월부터는 자사몰 전환 프로젝트를 인계받아 데이터 이관과 전환 리허설을 진행하고 있습니다. 매일 실행되는 재구매 예측 시스템과 트렌드 탐지 시스템도 직접 개발했습니다. 코드 작성에는 AI 코딩 도구를 적극적으로 활용합니다.",
  experience: [
    {
      title: "만월회 · Forward Deployed Engineer",
      sub: "카페·베이커리 대상 B2B 식자재 이커머스 · 경기 수원",
      period: "2026.09 – 현재",
      bullets: [
        "자사몰 전환 프로젝트를 2026년 11월에 인계받아 운영 정책 비교, 데이터 이관, 전환 리허설 담당(서버 환경과 사내 연동은 동료와 분담)",
        "고객 응대·회계 담당자와 상의해 웹과 앱의 사업자 인증 조건, 세금계산서 신청 기한 등 운영 기준 통일",
        "매장 운영 앱 만월체크의 요구 정리, 결제, 장애 대응, 스토어 출시 담당",
        "재구매 예측과 트렌드 레이더를 매일 운영하고, 디저트맵을 1인 개발해 두 스토어에 출시",
      ],
    },
    {
      title: "삼성현역사문화관 · 연구원",
      sub: "경북 경산",
      period: "2025.03 – 2025.12",
      bullets: ["유물 데이터셋 관리·분석, 역사 기록과 전시 자료 컬렉션 데이터베이스 구축 및 유지보수"],
    },
  ],
  projects: [
    {
      title: "자사몰 전환 · 만월회",
      sub: "Next.js, TypeScript, Rust, PostgreSQL, GCP, Toss Payments · 운영 전환 전",
      period: "2026.11 – 현재",
      bullets: [
        "임대형 쇼핑몰을 자사몰로 옮기는 프로젝트를 동료에게 인계받음. 기존 운영 정책을 9개 영역으로 나눠 비교하고, 다르게 동작하는 항목 156건을 찾아 우선순위 결정",
        "옮긴 적립금을 기존 잔액과 전부 대조하고, 나중에 들어온 내역이 계산에서 빠지던 조건을 고쳐 모든 잔액 일치 확인",
        "전환 리허설 2회 완료, 단위 테스트 435개와 주문·결제·환불 통합 테스트 187개 통과",
        "AI가 작성한 코드를 다른 AI 모델이 검토하고, 통과하지 못하면 커밋과 배포를 막는 절차 설계. 결제와 운영 정책은 사람이 결정",
      ],
    },
    {
      title: "만월체크 — 매장 운영 앱 · 만월회",
      sub: "Flutter, Firebase Cloud Functions, Toss Payments, Toss BrandPay",
      period: "2026.09 – 현재",
      bullets: [
        "운영 중인 앱을 이어받아 요구사항 정리부터 출시까지 담당. 배송비가 두 번 계산된다는 제보의 원인을 찾아 서버 계산 방식을 고치고, 앱 판매 상품의 배송비가 자사몰과 모두 일치하는 것을 확인",
        "토스 라이브 결제, 저장 카드 바로결제, Android 지문·iOS Face ID 결제 출시",
        "적립금이 늦게 반영돼 주문이 자동 취소되던 문제, 배포 환경변수 누락, iOS 생체인증 결제 오류의 원인을 찾아 해결",
      ],
    },
    {
      title: "재구매 시점 예측 · 만월회",
      sub: "Python, XGBoost, TabPFN, Pandas, BigQuery, Cloud Run Jobs, Firestore, Cloud Functions, Grafana",
      period: "2026.09 – 현재",
      bullets: [
        "매장×품목별 재구매 시점과 수량을 예측해 앱 알림과 장바구니 제안으로 연결. Cloud Run Job → Firestore → Cloud Functions로 매일 실행",
        "월별 12구간 워크포워드 검증에서 XGBoost로 재구매 시점 MAE 34% 개선(8.44 → 5.56일). 모든 피처를 예측 시점 기준으로 다시 계산해 데이터 누수 차단",
        "빗나간 예측 대부분이 일찍 알린 경우라는 것을 확인하고 주요 기준을 늦은 알림 비율로 변경. 같은 매장·품목을 반복해서 놓치는 비율을 2.5%에서 1.0%로 줄이고, 효과 비교를 위해 전체 대상의 5%에는 알림을 보내지 않음",
      ],
    },
    {
      title: "트렌드 레이더 — F&B 신규 트렌드 조기 탐지 · 만월회",
      sub: "Python, Qwen3-4B, LoRA SFT, Knowledge Distillation, vLLM, scikit-learn, Prometheus, Grafana",
      period: "2026.09 – 현재",
      bullets: [
        "네이버 블로그·카페, Instagram, YouTube(한·영·일·중), 커뮤니티 등 6개 소스의 글 약 15만 건을 다루는 일일 파이프라인을 구축하고, 로컬 LLM으로 새 음식 이름을 뽑아 검색량 변화로 유행 신호 탐지",
        "교사 모델의 라벨과 판단 이유로 Qwen3-4B를 증류(Distilling Step-by-Step, LoRA SFT). 7.5배 작은 모델이 30B 범용 모델을 판정 7개 항목 중 6개에서 앞섬(음식 F1 0.905 → 0.947, 카페 적합 F1 0.846 → 0.942), 추출 F1 0.654 → 0.747",
        "사내 GPU에서 vLLM 컨테이너 4종을 필요할 때만 띄워 외부 LLM API 비용 0원으로 운영. 5건 이상 언급된 이름의 98%를 포착하고 실제로 유행한 28개 중 27개 등록",
        "검색량 변화 기반 분류기로 시간 기준 홀드아웃 AUC 0.839 달성(단순 증가율 0.656). 잘못된 별칭으로 검색량이 25배 부풀려진 문제를 추적한 뒤 근거 문장 확인, 별칭 검증, 일일 이상 탐지 추가",
      ],
    },
    {
      title: "디저트맵 — 유행 디저트 판매처 지도 앱 · 만월회",
      sub: "Flutter, Python, Firebase Functions, Firestore, FastAPI, PostgreSQL, Naver / Kakao APIs",
      period: "2026.09 – 현재",
      bullets: [
        "iOS·Android 앱을 1인 개발해 출시. 전국 17개 시·도를 매일 수집하고, 지역 검색으로 확인된 실제 매장만 등록하며 일치하는 글이 2건 이상일 때 판매처로 확정",
      ],
    },
    {
      title: "아우토반 트럭 주차공간 예측 · Applied Deep Learning",
      sub: "Python, PyTorch, LightGBM, Kubernetes, TimescaleDB, Feast, Redis, Grafana, Flutter",
      period: "2026.03 – 2026.06",
      bullets: [
        "독일 Toll Collect SID 통행 데이터 약 16만 건을 수집·전처리하고 휴게소별 시공간 수요 패턴 분석",
        "LightGBM과 딥러닝 모델을 계절성 기준값과 비교해 어떤 조건에서 모델이 실제로 나은지 검증",
        "TimescaleDB, Feast, Redis를 연동한 추론 스택을 Kubernetes에 배포하고 Grafana로 데이터 수집, MAE, 작업 상태를 모니터링. 경로와 도착 시간별 주차 가능성을 안내하는 Flutter 내비게이션 프로토타입 구현",
      ],
    },
  ],
  skills: [
    { group: "AI·데이터", items: "Python, LLM 파인튜닝(LoRA SFT), 지식 증류, vLLM, XGBoost, LightGBM, PyTorch, 시계열 예측, 평가셋 설계, BigQuery" },
    { group: "제품·연동", items: "TypeScript, Flutter, PostgreSQL, Firebase, Cloud Functions, Toss Payments / BrandPay, 외부 API 연동" },
    { group: "배포·운영", items: "Linux, Docker, Kubernetes, GCP, Cloud Run, Prometheus, Grafana, C / C++" },
    { group: "현장 문제 해결", items: "요구사항 정리, 정책 대조, 데이터 이관·대조, 전환 리허설, 운영 장애 원인 분석" },
  ],
  education: [
    { title: "한국방송통신대학교 PRIME College", sub: "인공지능 전공 (B.S.)", period: "2026.03 – 현재" },
    { title: "42 Wolfsburg – SEA:ME", sub: "Automotive Embedded AI · 폭스바겐코리아 후원", period: "2026.01 – 2026.08" },
    { title: "42 Gyeongsan Common Core", sub: "C, C++, Unix, 알고리즘, 시스템 프로그래밍", period: "2024.01 – 2026.01" },
    { title: "영남대학교", sub: "역사학 전공 (B.A.)", period: "2018.03 – 2024.02" },
  ],
  awards: [
    {
      title: "대상 · ESG 리빙랩 매칭 해커톤",
      sub: "교육부",
      period: "2024.12",
      bullets: ["광고대행사 ‘텀즈원’과 협업한 팀을 이끌며 기획부터 최종 발표까지 맡고, ESG 중심 사내 소프트웨어 구조 설계"],
    },
    {
      title: "Rising Star Award · 2025 Hackathon by 42 in Asia",
      sub: "CDG · 42 Gyeongsan",
      period: "2025.11",
      bullets: [
        "다국어 행정 문서를 처리하는 IDP 파이프라인 개발: PaddleOCR-VL(OCR), XLM-RoBERTa(분류), Ollama(요약), Docker 컨테이너화",
      ],
    },
  ],
};
