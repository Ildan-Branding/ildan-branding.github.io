export type Segment = {
  /** 진행 순서상의 시점 (ex: "00:10") */
  at: string;
  title: string;
  desc: string;
  /** desc 중 강조할 단어/구문 */
  highlight?: string;
};

export type Episode = {
  ep: number;
  badge: string;
  date: string;
  dateLabel: string;
  /** 그 화가 던지는 단 하나의 질문 */
  question: string;
  /** 질문을 받쳐주는 카피 한 줄 */
  copy: string;
  segments: Segment[];
  /** 끝난 화가 남긴 한 줄 (종료된 화에만 노출) */
  takeaway?: string;
  /** 그 화의 진행 자료 — public/ 아래 정적 HTML */
  material?: { href: string; label: string };
  status: "next" | "done";
};

/**
 * 모든 화가 공통으로 여는 구간.
 * 주제로 들어가기 전에 지난 화 이후의 AI 이슈와 각자의 활용·고민을 먼저 나눈다.
 */
const OPENING: Segment[] = [
  {
    at: "00:00",
    title: "AI 이슈 공유",
    desc: "지난 화 이후에 있었던 AI 소식 중 얘깃거리가 될 만한 것",
  },
  {
    at: "00:10",
    title: "각자의 활용과 고민",
    desc: "일하면서 AI를 어떻게 썼는지, 그러다 어떤 고민이 생겼는지",
    highlight: "어떤 고민이 생겼는지",
  },
];

/** 공통 오프닝 뒤에 그 화의 주제 구간을 잇는다 */
const withOpening = (topicSegments: Segment[]): Segment[] => [
  ...OPENING,
  ...topicSegments,
];

export const episodes: Episode[] = [
  {
    ep: 1,
    badge: "EP.01",
    date: "6월 1일 (일) 오후 8:30",
    dateLabel: "첫 번째 에피소드",
    question: "AI로 만든 걸 \"서비스\"라 부를 수 있을까?",
    copy: "\"서비스\"라 부를 수 있는 것을 만들어보자.",
    // 첫 화라 앞선 모임이 없어 공통 오프닝 대신 자기소개로 시작했다.
    segments: [
      {
        at: "00:00",
        title: "자기소개",
        desc: "각자 준비한 한 장으로 간단히",
      },
      {
        at: "00:15",
        title: "\"사내 툴\" vs \"서비스\"",
        desc: "AI로 만드는 두 가지 결 — 우리는 배포되는 서비스를 목표로",
        highlight: "배포되는 서비스",
      },
      {
        at: "00:35",
        title: "바이브코딩은 이미 현실이다",
        desc: "거부할 수 없는 흐름, 그래서 \"기획\"이 중요해진다",
        highlight: "\"기획\"",
      },
      {
        at: "00:55",
        title: "이기적 공유",
        desc: "날것의 경험을 나누고, 그 과정 자체가 성장",
      },
      {
        at: "01:10",
        title: "\"일단, 브랜딩\" 제작 과정 공유",
        desc: "랜딩페이지는 어떻게 만들었나",
      },
    ],
    status: "done",
  },
  {
    ep: 2,
    badge: "EP.02",
    date: "6월 23일 (화) 오후 9:00",
    dateLabel: "두 번째 에피소드",
    question: "우리는 일단 뭘 만들어야 할까?",
    copy: "일단 뭘 만들지부터 정해보자.",
    segments: withOpening([
      { at: "00:20", title: "LG 사내 공모전 논의", desc: "" },
      {
        at: "00:40",
        title: "프로젝트 주제 아이데이션",
        desc: "어떤 프로젝트로 시작해볼지 아이데이션",
      },
      { at: "01:15", title: "기타 논의", desc: "" },
    ]),
    status: "done",
  },
  {
    ep: 3,
    badge: "EP.03",
    date: "7월 7일 (화) 오후 9:00",
    dateLabel: "세 번째 에피소드",
    question: "여러 갈래 중 무엇부터 좁혀야 할까?",
    copy: "공모전과 첫 프로젝트, 방향을 좁혀본다.",
    segments: withOpening([
      {
        at: "00:20",
        title: "공모전 논의",
        desc: "제13회 전국 ICT융합 AI 공모전",
      },
      { at: "00:50", title: "외국인 대중교통 서비스 논의", desc: "" },
      { at: "01:15", title: "기타 논의", desc: "" },
    ]),
    status: "done",
  },
  {
    ep: 4,
    badge: "EP.04",
    date: "7월 28일 (화) 오후 9:00",
    dateLabel: "네 번째 에피소드",
    question: "우리는 AI 테크니션이 되어가고 있는 건 아닐까?",
    copy: "답은 AI에게, 질문은 나에게.",
    segments: withOpening([
      {
        at: "00:20",
        title: "AI 테크니션은 늘었는데",
        desc: "도구를 잘 다루는 법은 넘쳐나지만, \"왜 만드는지\"를 묻는 사람은 줄었다",
        highlight: "\"왜 만드는지\"",
      },
      {
        at: "00:45",
        title: "너무 기술적으로만 보고 있진 않은가",
        desc: "효율과 성능으로만 판단하다 보면, 의도까지 함께 버려진다",
        highlight: "의도까지 함께 버려진다",
      },
      {
        at: "01:05",
        title: "도구를 다시 바라보기",
        desc: "AI를 대체가 아니라 확장으로 쓰려면, 시각을 어떻게 재정렬해야 할까",
        highlight: "확장으로",
      },
      {
        at: "01:20",
        title: "그래서 우리는 어떻게 쓸 것인가",
        desc: "각자 다음까지 붙잡고 갈 \"나만의 질문\" 하나씩",
      },
    ]),
    status: "done",
  },
  {
    ep: 5,
    badge: "EP.05",
    date: "8월 27일 (목) 오후 9:00",
    dateLabel: "다섯 번째 에피소드",
    question: "모델이 상향평준화되면, 그래서 뭐가 남나?",
    copy: "월드모델 · 온톨로지 · 소버린 AI — 셋 다 모델 바깥의 맥락 이야기다.",
    segments: withOpening([
      {
        at: "00:20",
        title: "오늘 쓸 단어부터",
        desc: "파운데이션 모델 · MoE · 트러스트 경계 · 온톨로지 — 어려운 단어는 앞에서 한 번에 턴다",
        highlight: "앞에서 한 번에 턴다",
      },
      {
        at: "00:40",
        title: "소버린 AI — 국가대표는 지금 어디쯤인가",
        desc: "독파모 2차 평가에서 벤치마크 1등이 탈락했다. 스캔들인가, 사업 취지에 충실한 판단인가",
        highlight: "벤치마크 1등이 탈락했다",
      },
      {
        at: "01:00",
        title: "온톨로지 — LLM 위에 뭘 얹을 것인가",
        desc: "위키도 RAG도 답 못 하는 질문이 있다. 끝은 우리 브레인 3주치 고립 곡선으로 착지",
        highlight: "우리 브레인 3주치 고립 곡선",
      },
      {
        at: "01:25",
        title: "월드모델과 병목",
        desc: "인지 업무를 전부 자동화해도 GDP는 11% — 병목은 사라지지 않고 옮겨다닌다",
        highlight: "병목은 사라지지 않고 옮겨다닌다",
      },
      {
        at: "01:45",
        title: "하네스와 GEO",
        desc: "능력 하네스는 모델 안으로 흡수되고 거버넌스 하네스만 남는다. 그리고 AI 답변 안에 우리를 남기는 법",
        highlight: "거버넌스 하네스만 남는다",
      },
      {
        at: "02:05",
        title: "라이트닝 라운드",
        desc: "가격 붕괴 · 오픈웨이트 러시 · AI 기본법 시행. 마지막은 각자 \"우리 일의 진짜 병목\" 한 줄",
        highlight: "\"우리 일의 진짜 병목\"",
      },
    ]),
    status: "done",
  },
  {
    ep: 6,
    badge: "EP.06",
    date: "9월 16일 (수) 오후 9:00",
    dateLabel: "여섯 번째 에피소드",
    question: "GPT-6까지 왔는데, 우리는 어디쯤인가?",
    copy: "모델은 저만치 갔다. 우리 일은 얼마나 움직였나.",
    segments: withOpening([
      {
        at: "00:20",
        title: "GPT-6 아스트라, 뭐가 달라졌나",
        desc: "벤치마크 말고 직접 써본 소감부터 — 손끝에서 달라진 게 있었나",
        highlight: "손끝에서 달라진 게",
      },
      {
        at: "00:45",
        title: "그래서 이게 AGI인가",
        desc: "새 모델이 나올 때마다 기준선이 뒤로 밀린다. 우리는 지금 무엇을 AGI라 부르고 있나",
        highlight: "무엇을 AGI라 부르고 있나",
      },
      {
        at: "01:05",
        title: "API — 모델을 갖다 쓴다는 것",
        desc: "좋은 모델을 호출하는 것과 좋은 결과를 만드는 것 사이의 거리",
        highlight: "사이의 거리",
      },
      {
        at: "01:25",
        title: "MCP — 우리 맥락을 모델에 물리기",
        desc: "지난 화의 온톨로지 얘기가 실무 규격으로 내려온 자리. 뭘 붙여봤고, 뭐가 안 붙었나",
        highlight: "뭘 붙여봤고, 뭐가 안 붙었나",
      },
      {
        at: "01:45",
        title: "우리는 어디쯤인가",
        desc: "모델이 간 거리와 우리가 간 거리를 나란히 놓고, 각자 좌표 하나씩",
        highlight: "각자 좌표 하나씩",
      },
    ]),
    material: { href: "/materials/ep06.html", label: "EP.06 자료 보기" },
    status: "done",
  },
  {
    ep: 7,
    badge: "EP.07",
    date: "11월 6일 (금) 오후 9:00",
    dateLabel: "일곱 번째 에피소드",
    question: "AI 거품론 속에서, 우리는 무엇을 만들까?",
    copy: "새 멤버와 함께, 공모전으로 다시 만들기 시작한다.",
    // 이번 화는 공통 오프닝 대신 이슈 분석과 경험 공유를 길게 잡고, 신규 멤버 소개를 넣었다.
    segments: [
      {
        at: "00:00",
        title: "지난 한 달 AI 이슈 분석",
        desc: "앤트로픽 상장 · 신모델 경쟁 · AI 거품론 · 에이전트 보안 사고",
        highlight: "AI 거품론",
      },
      {
        at: "00:30",
        title: "개인 경험 공유",
        desc: "지난 한 달 각자 AI를 어디에 썼고, 어디서 막혔는지",
        highlight: "어디서 막혔는지",
      },
      {
        at: "00:50",
        title: "신규 멤버 소개",
        desc: "새로 합류한 멤버의 소개와 각자 해보고 싶은 것",
      },
      {
        at: "01:10",
        title: "현대자동차 공모전 논의",
        desc: "참가 여부부터 주제 방향, 팀 구성까지",
        highlight: "참가 여부",
      },
    ],
    material: { href: "/materials/ep07.html", label: "EP.07 지난 이슈 보기" },
    status: "done",
  },
  {
    ep: 8,
    badge: "EP.08",
    date: "12월 10일 (목) 오후 9:00",
    dateLabel: "여덟 번째 에피소드",
    question: "AI가 난제를 풀었다는데, 아무도 이해 못 하는 답도 답일까?",
    copy: "게슈탈트 · 리만 가설 · AI발 암호 경고 · 피클과 에이전틱 웹 — 이번 달은 답보다 믿음이 문제였다.",
    // EP.07처럼 공통 오프닝 대신 최근 동향을 길게 잡는다. 공모전이 끝나 다음 주제를 새로 정한다.
    segments: [
      {
        at: "00:00",
        title: "최근 AI 동향",
        desc: "빅3 라인업 · 디자인 모델 게슈탈트 · 수학 난제와 암호 · 에이전트 앱 피클 · MCP · 에이전틱 웹 · 국내 AX · 앤트로픽 상장 · 거품론",
        highlight: "수학 난제와 암호",
      },
      {
        at: "00:40",
        title: "각자의 활용과 고민",
        desc: "새 모델을 직접 써보고 알게 된 것 — 할 수 있는 것과 못 하는 것의 경계",
        highlight: "직접 써보고",
      },
      {
        at: "01:00",
        title: "이해 못 하는 답을 믿을 수 있나",
        desc: "25만 쪽짜리 증명, 흔들리는 암호, 문 잠그는 플랫폼 — 검증과 신뢰를 우리 일로 가져오기",
        highlight: "검증과 신뢰",
      },
      {
        at: "01:25",
        title: "다음 주제 정하기",
        desc: "현대자동차 공모전이 끝났다. 다음에 무엇을 만들까",
        highlight: "다음에 무엇을 만들까",
      },
    ],
    material: { href: "/materials/ep08.html", label: "EP.08 최근 동향 보기" },
    status: "next",
  },
];

/** 다음 에피소드 (없으면 가장 최근 화) */
export const nextEpisode =
  episodes.find((e) => e.status === "next") ?? episodes[episodes.length - 1];

/** 최신순 정렬 */
export const episodesDesc = [...episodes].sort((a, b) => b.ep - a.ep);

/**
 * 발제를 받는 대상 화 번호.
 * 예정된 화는 이미 구간이 정해져 있으므로 항상 마지막 화의 다음 번호가 된다.
 */
export const proposalEp = Math.max(...episodes.map((e) => e.ep)) + 1;

/** 발제 대상 화의 배지 문자열 (ex: "EP.05") */
export const proposalEpBadge = `EP.${String(proposalEp).padStart(2, "0")}`;
