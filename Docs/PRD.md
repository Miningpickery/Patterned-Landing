# PATTERNED 랜딩 페이지 PRD (Product Requirements Document)

## 1. 프로젝트 개요

### 1.1 프로젝트명
**PATTERNED Landing Page**

### 1.2 프로젝트 목적
타고난 패턴을 기반으로 개인의 패턴을 분석하고, 관계의 조합을 이해하며, 미래의 흐름을 예측하는 서비스를 소개하는 랜딩 페이지입니다. 동양철학의 패턴 개념을 데이터 기반으로 재해석한 서비스의 첫인상을 형성하고, 사용자의 관심을 유도하여 서비스 가입/이용으로 전환시키는 것이 목표입니다.

### 1.3 타겟 사용자
- **주 타겟**: 자신의 패턴과 성향을 이해하고 싶은 20-40대
- **부 타겟**: 인간관계의 패턴을 분석하고 싶은 사용자
- **글로벌 타겟**: 한국어 및 영어 사용자

### 1.4 핵심 가치 제안
"너는 패턴드되어 있다" - 개인의 모든 선택, 감정, 행동은 하나의 구조적 패턴으로 연결되어 있으며, 이를 이해함으로써 자기 이해, 관계 해석, 미래 예측이 가능하다는 메시지 전달

---

## 2. 기능 요구사항

### 2.1 핵심 기능

#### 2.1.1 Hero 섹션
- **목적**: 첫인상 형성 및 즉각적인 관심 유도
- **핵심 기능**: "무엇을 알 수 있음" → "고객 문제 해결"
  - **알 수 있는 것**: 나의 아키타입 (The Archetype), Drive/Lens/Logic/Action 4축 구조, 현재 기울기
  - **해결되는 문제**: 자기 이해 부족, 선택의 이유를 모르는 문제, 패턴을 모른 채 반복하는 문제, "나를 정의"하지 못하는 문제
  - **핵심 가치**: 사주팔자 패턴을 현대적 언어(Drive/Lens/Logic/Action)로 변환하여 "나를 정의"하는 것
- **구성 요소**:
  - **상단 배지**:
    - KR: `너는 패턴드되어 있다`
    - EN: `You are patterned.`
  - **메인 헤드라인 (H1)**:
    - KR: `타고난 패턴이 모든 것을 말해준다`
    - EN: `Your pattern reveals everything`
  - **서브카피 (본문)**:
    - KR: `나·관계·미래. 모두 같은 구조다.`
    - EN: `Self. Relationships. Future. One structure.`
  - **타고난 패턴 입력 폼**:
    - 입력 필드 플레이스홀더:
      - KR: `연도`, `월`, `일`, `시`
      - EN: `Year`, `Month`, `Day`, `Hour`
    - 버튼 라벨:
      - KR: `패턴 보기`
      - EN: `See Pattern`
    - 에러 메시지:
      - 연도: KR `올바른 연도 (1900-{현재년도})` / EN `Valid year (1900-{currentYear})`
      - 월: KR `올바른 월 (1-12)` / EN `Valid month (1-12)`
      - 일: KR `올바른 일 (1-31)` / EN `Valid day (1-31)`
      - 시간: KR `올바른 시간 (0-23)` / EN `Valid hour (0-23)`
    - 입력 안내 텍스트:
      - KR: `즉시 확인. 저장 안됨.`
      - EN: `Instant. Nothing saved.`
  - **이메일 알림 폼** (선택사항):
    - 플레이스홀더: KR `출시 알림` / EN `Early access`
    - 버튼: KR `알림 받기` / EN `Notify`
    - 성공 메시지: KR `완료` / EN `Done`
  - 언어 전환 버튼 (한국어/영어)
  - 3D 파티클 배경 효과
- **기능 요구사항**:
  - 타고난 패턴 입력 시 유효성 검증
  - 입력 완료 시 패턴 결과 표시 (모달 또는 인라인 카드)
  - 반응형 디자인 (모바일/태블릿/데스크톱)
  - 부드러운 애니메이션 효과

#### 2.1.2 Bridge 섹션 (7개)
- **목적**: 서비스의 핵심 개념을 단계적으로 설명하여 이해도 및 신뢰도 향상
- **구성 요소**:
  1. **Bridge 1: 개인 패턴**
     - **영역**: 자기 이해
     - **Kicker**: KR `Bridge 1` / EN `Bridge 1`
     - **타이틀**: KR `너는 패턴드되어 있다` / EN `You are patterned`
     - **충격적 해법 (본문)**: 
       - KR: `모든 선택은 같은 방향을 가리킨다. 충동도 즉흥도 구조다. Drive·Lens·Logic·Action으로 나를 정의한다.`
       - EN: `Every choice points the same way. Impulse is structure. Define yourself through Drive·Lens·Logic·Action.`
     - **풀 수 있는 문제 (Bullet 포인트)**:
       - KR: `자기 이해 부족`, `선택의 이유를 모름`, `반복되는 실수`, `강점과 리스크를 모름`, `나를 정의하지 못함`
       - EN: `Lack of self-understanding`, `Don't know why you choose`, `Repeating mistakes`, `Don't know strengths and risks`, `Can't define yourself`
     - **근거(방법론)**: Drive(드라이브) → Lens(렌즈) → Logic(로직) → Action(액션) 4축 구조 분석 / 아키타입 매핑
  2. **Bridge 2: 관계 패턴**
     - **영역**: 인간관계
     - **Kicker**: KR `Bridge 2` / EN `Bridge 2`
     - **타이틀**: KR `관계는 두 패턴이 충돌하거나 맞물릴 때 결정된다` / EN `Relationships are determined by how two patterns collide or mesh`
     - **충격적 해법 (본문)**:
       - KR: `호감·거리감·갈등. 두 패턴이 만나는 순간 결정된다.`
       - EN: `Attraction. Distance. Conflict. Two patterns meet.`
     - **풀 수 있는 문제 (Bullet 포인트)**:
       - KR: `관계 갈등`, `상대방 이해 부족`, `관계 선택의 어려움`, `에너지 소모 원인을 모름`
       - EN: `Relationship conflict`, `Don't understand others`, `Hard to choose relationships`, `Don't know why energy drains`
     - **근거(방법론)**: 나 × 상대의 패턴 맵 / 조화·긴장·자극 분석 / 갈등 메커니즘 구조화
  3. **Bridge 3: 시간 패턴**
     - **영역**: 타이밍
     - **Kicker**: KR `Bridge 3` / EN `Bridge 3`
     - **타이틀**: KR `시간에도 패턴이 흐른다` / EN `Time carries its own pattern`
     - **충격적 해법 (본문)**:
       - KR: `확장기·조정기·안정기. 시간의 계절이 흐름을 바꾼다.`
       - EN: `Expansion. Adjustment. Stability. Time shifts flow.`
     - **풀 수 있는 문제 (Bullet 포인트)**:
       - KR: `타이밍 실패`, `잘못된 시점의 결정`, `시간 관리 어려움`, `지금 할 일과 피할 일을 모름`
       - EN: `Timing failure`, `Wrong timing decisions`, `Hard to manage time`, `Don't know what to do now vs. avoid`
     - **근거(방법론)**: 일·월·년 흐름 분석 / 확장/조정/안정 진단 / 시간별 기울기 계산
  4. **Bridge 4: 관계 조합 시스템**
     - **영역**: 관계 시스템
     - **Kicker**: KR `Bridge 4` / EN `Bridge 4`
     - **타이틀**: KR `625억 관계 조합의 작동 원리` / EN `How 62.5B relationship combinations work`
     - **충격적 해법 (본문)**:
       - KR: `두 사람 = 하나의 시스템. 625억 조합의 작동 원리.`
       - EN: `Two people. One system. 62.5B combinations.`
     - **풀 수 있는 문제 (Bullet 포인트)**:
       - KR: `관계의 복잡성 이해 부족`, `관계 개선 방법을 모름`, `역할 불명확`, `에너지 흐름을 모름`
       - EN: `Don't understand relationship complexity`, `Don't know how to improve relationships`, `Unclear roles`, `Don't know energy flow`
     - **근거(방법론)**: 625억 조합 매트릭스 / 역할 상보성 분석 / 에너지 상승 vs 소모 측정 / 갈등→회복 순환 패턴
  5. **Bridge 5: 미래 예측 패턴**
     - **영역**: 미래 예측
     - **Kicker**: KR `Bridge 5` / EN `Bridge 5`
     - **타이틀**: KR `미래의 흐름은 패턴으로 예측된다` / EN `Future flow is predicted through pattern`
     - **충격적 해법 (본문)**:
       - KR: `타이밍이 절반이다. 날짜마다 달라지는 기울기가 가능성을 알려준다.`
       - EN: `Timing is half. Daily tilt reveals possibility.`
     - **풀 수 있는 문제 (Bullet 포인트)**:
       - KR: `미래 불안`, `잘못된 타이밍의 결정`, `기회를 놓침`, `성공 확률을 모름`
       - EN: `Future anxiety`, `Wrong timing decisions`, `Missing opportunities`, `Don't know success probability`
     - **근거(방법론)**: 날짜별 기울기 계산 / 기회·리스크 매트릭스 / 밀 날 / 피할 날 진단 / 리듬 플랜 생성
  6. **Bridge 6: 패턴 언어의 근원**
     - **영역**: 신뢰성
     - **Kicker**: KR `Bridge 6` / EN `Bridge 6`
     - **타이틀**: KR `동양철학은 패턴의 언어였다` / EN `Eastern philosophy was the language of pattern`
     - **충격적 해법 (본문)**:
       - KR: `수천 년의 패턴 언어. 데이터로 재구현한다.`
       - EN: `Millennia of pattern language. Rebuilt with data.`
     - **풀 수 있는 문제 (Bullet 포인트)**:
       - KR: `신뢰 부족`, `미신으로 치부되는 문제`, `과학적 근거 필요`, `설명 불가능한 알고리즘`
       - EN: `Lack of trust`, `Seen as superstition`, `Need scientific basis`, `Unexplainable algorithm`
     - **근거(방법론)**: 동양철학의 구조적 재해석 / 설명 가능한 알고리즘 / 감성과 논리의 결합 / 데이터 기반 검증
  7. **Bridge 7: 통합 패턴**
     - **영역**: 통합 관점
     - **Kicker**: KR `Bridge 7` / EN `Bridge 7`
     - **타이틀**: KR `나 · 관계 · 미래는 하나의 패턴` / EN `Self, relationships, and future are one pattern`
     - **충격적 해법 (본문)**:
       - KR: `나·관계·미래. 하나의 패턴이다.`
       - EN: `Self. Relationships. Future. One pattern.`
     - **풀 수 있는 문제 (Bullet 포인트)**:
       - KR: `분산된 정보`, `통합적 관점 부족`, `전체적인 이해 어려움`, `부분적 해석의 한계`
       - EN: `Scattered information`, `Lack of integrated perspective`, `Hard to understand holistically`, `Limitations of partial interpretation`
     - **근거(방법론)**: 개인 패턴 + 관계 매트릭스 + 미래 흐름 통합 / 625억 조합 구조 안에서 일괄 분석
- **기능 요구사항**:
  - 각 Bridge는 독립적인 섹션으로 구성
  - Kicker 라벨: "Bridge 1" ~ "Bridge 7"
  - 스크롤 시 순차적 등장 애니메이션
  - 다국어 지원 (한국어/영어)
  - 시각적 구분을 위한 디자인 요소 (왼쪽 보더 2px, 앰버 컬러 강조)

#### 2.1.4 WHY PATTERNED 섹션
- **목적**: 서비스의 차별점을 명확히 제시하여 경쟁 우위 강조
- **핵심 기능**: "무엇을 알 수 있음" → "고객 문제 해결"
  - **알 수 있는 것**: PATTERNED가 다른 서비스와 어떻게 다른지, 왜 신뢰할 수 있는지
  - **해결되는 문제**: 서비스 선택의 어려움, 신뢰 부족 문제, 차별점을 모르는 문제
- **구성 요소**:
  - **섹션 헤더**:
    - 상단 라벨: KR `차별점` / EN `What makes us different`
    - 타이틀: KR `왜 PATTERNED인가?` / EN `Why PATTERNED?`
  - **PATTERNED 차별점 카드**:
    - 리스트 항목:
      1. KR `구조화된 패턴 언어. 누구나 이해한다.` / EN `Structured pattern language. Everyone understands.`
      2. KR `실시간 흐름·관계 매트릭스·미래 플래닝.` / EN `Real-time flow. Relationship matrix. Future planning.`
      3. KR `매일 쓴다. 쉽다. 깊다.` / EN `Daily use. Simple. Deep.`
      4. KR `625억 조합 구조. 한 번에 정리된다.` / EN `62.5B combinations. All in one structure.`
      5. KR `분석·관계·예측·조언. 하나의 패턴으로.` / EN `Analysis. Relationships. Prediction. Guidance. One pattern.`
  - **하단 메트릭/신뢰 문구**:
    - KR: `2,500+ 베타 테스터`, `타고난 패턴만 저장. 익명.`, `과학적 패턴 알고리즘`
    - EN: `2,500+ beta testers`, `Birth data only. Anonymized.`, `Scientific pattern algorithm`
- **기능 요구사항**:
  - 차별점 카드의 시각적 강조 효과
  - 다국어 지원

#### 2.1.5 CTA (Call-to-Action) 섹션
- **목적**: 사용자 행동 유도 (서비스 가입/이용 시작)
- **핵심 기능**: "무엇을 알 수 있음" → "고객 문제 해결"
  - **알 수 있는 것**: 지금 바로 패턴을 확인할 수 있다는 것, 패턴을 모르면 계속 반복된다는 것
  - **해결되는 문제**: 행동하지 않는 문제, 기회를 놓치는 문제, 패턴을 모른 채 살아가는 문제
- **구성 요소**:
  - **상단 라벨**:
    - KR: `마지막 질문`
    - EN: `One last question`
  - **타이틀**:
    - KR: `패턴을 모른 채, 같은 패턴을 반복할 것인가?`
    - EN: `Will you repeat the same pattern without ever seeing it?`
  - **서브카피**:
    - KR: `나·주변·시간. 한 언어로 보여준다. 지금 읽어라.`
    - EN: `Self. Others. Time. One language. Read it now.`
  - **액션 버튼**:
    - 기본 버튼: KR `패턴 열기` / EN `Reveal pattern`
    - 보조 버튼: KR `앱 보기` / EN `View app`
- **기능 요구사항**:
  - 명확하고 매력적인 CTA 문구
  - 버튼 클릭 시 적절한 액션 수행 (Hero 섹션으로 스크롤 또는 가입 페이지 이동)

### 2.2 부가 기능

#### 2.2.1 다국어 지원
- **지원 언어**: 한국어, 영어
- **기능 요구사항**:
  - 언어 전환 버튼 (헤더 또는 Hero 섹션)
  - 모든 텍스트 콘텐츠의 즉각적인 언어 전환
  - 사용자 언어 설정 유지 (로컬 스토리지 또는 쿠키)

#### 2.2.2 반응형 디자인
- **지원 디바이스**:
  - 모바일 (320px 이상)
  - 태블릿 (768px 이상)
  - 데스크톱 (1024px 이상)
  - 대형 화면 (1440px 이상)
- **기능 요구사항**:
  - 모든 디바이스에서 최적화된 레이아웃
  - 터치 제스처 지원 (모바일)
  - 가독성 보장

#### 2.2.3 패턴 결과 카드 및 4축 분석
- **핵심 기능**: "무엇을 알 수 있음" → "고객 문제 해결"
  - **알 수 있는 것**: 나의 패턴 타입, 현재 기울기, 내면 구조, 관계 패턴, 미래 예측, 오늘의 조언
  - **해결되는 문제**: 자기 이해 부족, 관계 문제, 미래 불안, 결정의 어려움, 타이밍 실패
- **패턴에서 무엇을 알 수 있는가?**
  - **핵심 가치**: 사주팔자 패턴을 현대적 언어로 변환하여 "나를 정의"하는 것
  - **1 + 4 구조**:
    - **[The "1"] 최종 계층: 당신의 아키타입 (The Archetype)**
      - KR: `당신은 {아키타입}입니다.` (예: `냉철한 전략가`, `열정적 개척자`)
      - EN: `You are {archetype}.` (예: `Cold strategist`, `Energetic trailblazer`)
    - **[The "4"] 4대 계층: 아키타입의 근거 (The Pillars)**
      1. **Drive (드라이브)**: 당신을 움직이는 엔진은 무엇인가?
         - KR: `드라이브: {drive.ko}` (예: 성취 / 안정 / 자율 / 인정)
         - EN: `Drive: {drive.en}` (예: Achievement / Stability / Autonomy / Recognition)
      2. **Lens (렌즈)**: 당신이 세상을 보는 렌즈는 무엇인가?
         - KR: `렌즈: {lens.ko}` (예: 현실 / 가능성 / 사실 / 패턴)
         - EN: `Lens: {lens.en}` (예: Reality / Possibility / Fact / Pattern)
      3. **Logic (로직)**: 당신의 결정 기준(OS)은 무엇인가?
         - KR: `로직: {logic.ko}` (예: 원칙 / 공감 / 효율 / 관계)
         - EN: `Logic: {logic.en}` (예: Principle / Empathy / Efficiency / Relationship)
      4. **Action (액션)**: 당신이 행동하는 방식(UI)은 무엇인가?
         - KR: `액션: {action.ko}` (예: 주도 / 관찰 / 계획 / 즉흥)
         - EN: `Action: {action.en}` (예: Initiative / Observation / Planning / Spontaneity)
- **패턴 결과 카드 (모달 또는 인라인)**:
  - 상단 라벨: KR `나의 패턴` / EN `Your pattern`
  - 타입 타이틀: KR `{아키타입}` / EN `{archetype}` (예: KR `냉철한 전략가` / EN `Cold strategist`)
  - 상세 요약: KR `드라이브: {drive.ko} · 렌즈: {lens.ko} · 로직: {logic.ko} · 액션: {action.ko}` / EN `Drive: {drive.en} · Lens: {lens.en} · Logic: {logic.en} · Action: {action.en}`
  - 현재 기울기:
    - 라벨: KR `현재 기울기` / EN `Current tilt`
    - 상태 태그: KR `확장기/안정기/조정기` / EN `Expansion/Stability/Adjustment`
    - 수치: `+{tilt}%`
- **4축 분석 블록** (패턴 결과 하단):
  1. **분석 (Analysis)**: Drive → Lens → Logic → Action의 흐름
     - KR: `{drive.ko} 드라이브가 {lens.ko} 렌즈를 통해 {logic.ko} 로직으로 이어지고, {action.ko} 액션으로 나타난다. 내면 구조를 보여준다.`
     - EN: `{drive.en.toLowerCase()} drive flows through {lens.en.toLowerCase()} lens into {logic.en.toLowerCase()} logic, expressed as {action.en.toLowerCase()} action. Inner structure revealed.`
  2. **관계 (Relationships)**: 두 패턴의 Drive/Lens/Logic/Action 조합 분석
     - KR: `나의 {drive.ko}·{lens.ko}·{logic.ko}·{action.ko} × 상대의 패턴. 에너지 상승·소모의 원인이다.`
     - EN: `My {drive.en}·{lens.en}·{logic.en}·{action.en} × Their pattern. Source of energy rise and drain.`
  3. **예측 (Prediction)**: 현재 기울기와 Drive/Lens/Logic/Action의 조합으로 미래 예측
     - KR: `{phase} 흐름 × {drive.ko} 드라이브 → 부·커리어·시도. 성공 확률의 기울기.`
     - EN: `{phase} flow × {drive.en.toLowerCase()} drive → money·work·bets. Odds tilted.`
  4. **조언 (Guidance)**: Drive/Lens/Logic/Action에 맞는 오늘의 행동 방향
     - KR: `{drive.ko} 드라이브에 맞춰 {action.ko} 액션으로. 오늘 할 것·미룰 것. 방향을 잡는 나침반이다.`
     - EN: `Align {action.en.toLowerCase()} action with {drive.en.toLowerCase()} drive. Do today. Wait later. Compass for direction.`
- **하단 요약 및 버튼**:
  - 요약 문장:
    - KR: `체험 버전. 전체 리포트는 625억 조합 구조로 정리된다.`
    - EN: `Preview. Full report: 62.5B-combination structure.`
  - 버튼: KR `전체 리포트` / EN `Full Report`

#### 2.2.4 시각 효과
- **3D 파티클 효과**:
  - Three.js 기반 3D 파티클 배경
  - 성능 최적화 (60fps 유지)
  - 인터랙티브 요소 (마우스 움직임 반응)
- **애니메이션**:
  - Framer Motion 기반 부드러운 전환 효과
  - 스크롤 기반 애니메이션
  - 로딩 상태 표시

#### 2.2.6 푸터
- **구성 요소**:
  - 텍스트: `PATTERNED © 2025`
  - 링크: `Privacy`, `Terms`, `Contact`
- **기능 요구사항**:
  - 링크 클릭 시 해당 페이지로 이동
  - 반응형 디자인

---

## 3. 비기능 요구사항

### 3.1 성능
- **페이지 로딩 시간**: 초기 로딩 3초 이내
- **First Contentful Paint (FCP)**: 1.5초 이내
- **Largest Contentful Paint (LCP)**: 2.5초 이내
- **Cumulative Layout Shift (CLS)**: 0.1 이하
- **3D 렌더링 성능**: 60fps 유지

### 3.2 접근성
- **WCAG 2.1 AA 준수**
- 키보드 네비게이션 지원
- 스크린 리더 호환성
- 색상 대비 비율 준수 (4.5:1 이상)

### 3.3 브라우저 호환성
- **최신 브라우저 지원**:
  - Chrome (최신 2개 버전)
  - Firefox (최신 2개 버전)
  - Safari (최신 2개 버전)
  - Edge (최신 2개 버전)
- **모바일 브라우저**:
  - iOS Safari (최신 2개 버전)
  - Chrome Mobile (최신 2개 버전)

### 3.4 SEO
- 메타 태그 최적화
- Open Graph 태그
- 구조화된 데이터 (JSON-LD)
- 시맨틱 HTML 사용

### 3.5 보안
- HTTPS 필수
- 입력 데이터 검증 및 sanitization
- XSS 방지
- CSRF 보호

---

## 4. 기술 스택

### 4.1 프론트엔드 프레임워크
- **Next.js 15.2.4** (React 19 기반)
- **TypeScript** (타입 안정성)

### 4.2 스타일링
- **Tailwind CSS 4.1.9** (유틸리티 기반 CSS)
- **Framer Motion** (애니메이션)

### 4.3 3D 렌더링
- **Three.js** (3D 라이브러리)
- **@react-three/fiber** (React Three.js 래퍼)
- **@react-three/drei** (Three.js 유틸리티)

### 4.4 UI 컴포넌트
- **Radix UI** (접근성 우선 컴포넌트 라이브러리)
- **shadcn/ui** (커스터마이징 가능한 컴포넌트)

### 4.5 폼 관리
- **React Hook Form** (폼 상태 관리)
- **Zod** (스키마 검증)

### 4.6 배포
- **Vercel** (호스팅 및 배포)

---

## 5. 디자인 요구사항

### 5.1 컬러 팔레트
- **주요 컬러**:
  - 배경: 검정 (#000000) / 다크 그레이 (#171717)
  - 텍스트: 화이트 (#FFFFFF) / 라이트 그레이 (#A3A3A3)
  - 강조 컬러: 앰버/골드 (#F59E0B)
  - 포인트 컬러: 에메랄드 (#10B981)
- **컬러 사용 원칙**:
  - 다크 모드 우선 디자인
  - 높은 대비 비율 유지
  - 앰버 컬러는 중요한 정보 강조에만 사용

### 5.2 타이포그래피
- **폰트**:
  - 헤드라인: Sentient (커스텀 폰트)
  - 본문: Geist 또는 시스템 폰트
  - 모노스페이스: 코드/숫자 표시용
- **타이포그래피 원칙**:
  - 명확한 계층 구조
  - 적절한 행간 및 자간
  - 가독성 우선

### 5.3 레이아웃
- **그리드 시스템**: 최대 너비 6xl (1152px) 컨테이너
- **여백**: 일관된 패딩 및 마진 시스템
- **섹션 간격**: 충분한 공간으로 가독성 확보

### 5.4 시각적 요소
- **3D 파티클**: 배경에 부드러운 파티클 효과
- **그라데이션**: 섹션 전환 시 그라데이션 효과
- **보더**: 앰버 컬러 보더로 섹션 구분

---

## 6. 사용자 플로우

### 6.1 주요 사용자 여정

```
1. 랜딩 페이지 접속
   ↓
2. Hero 섹션 확인
   - 메시지 읽기
   - 언어 선택 (선택사항)
   ↓
3. 타고난 패턴 입력 (선택사항)
   - 입력 후 결과 확인 또는 다음 단계 이동
   ↓
4. Bridge 섹션 스크롤
   - 각 Bridge 내용 읽기
   - 서비스 이해도 향상
   ↓
5. CTA 섹션 도달
   - 서비스 가입/이용 시작 버튼 클릭
   ↓
6. 전환 (가입 페이지 또는 서비스 내부)
```

### 6.2 사용자 행동 시나리오

#### 시나리오 1: 빠른 스캔 사용자
- Hero 섹션만 확인하고 바로 CTA 클릭
- **대응**: 명확하고 강력한 Hero 메시지, 눈에 띄는 CTA 버튼

#### 시나리오 2: 상세 탐색 사용자
- 모든 Bridge 섹션을 읽고 서비스를 이해한 후 전환
- **대응**: 흥미로운 콘텐츠, 부드러운 스크롤 경험

#### 시나리오 3: 모바일 사용자
- 모바일에서 빠르게 확인하고 전환
- **대응**: 모바일 최적화 레이아웃, 터치 친화적 인터페이스

---

## 7. 성공 지표 (KPI)

### 7.1 전환 지표
- **전환율 (Conversion Rate)**: 목표 3-5%
- **가입 전환율**: 목표 2-4%
- **CTA 클릭률**: 목표 5-10%

### 7.2 참여 지표
- **평균 세션 시간**: 목표 2분 이상
- **스크롤 깊이**: 목표 75% 이상
- **Bridge 섹션 완독률**: 목표 50% 이상

### 7.3 기술 지표
- **페이지 로딩 속도**: 목표 3초 이내
- **이탈률 (Bounce Rate)**: 목표 40% 이하
- **모바일 사용자 비율**: 모니터링

### 7.4 사용자 경험 지표
- **Core Web Vitals**: 모두 "Good" 등급
- **사용자 피드백**: 설문조사 또는 리뷰 수집

---

## 8. 우선순위

### 8.1 Phase 1 (MVP - 필수 기능)
1. ✅ Hero 섹션 구현
2. ✅ Bridge 섹션 구현 (7개)
3. ✅ CTA 섹션 구현
4. ✅ 다국어 지원 (한국어/영어)
5. ✅ 반응형 디자인
6. ✅ 기본 애니메이션

### 8.2 Phase 2 (향상 기능)
1. 3D 파티클 효과 최적화
2. 고급 애니메이션 효과
3. SEO 최적화
4. 접근성 개선
5. 성능 최적화

### 8.3 Phase 3 (향후 개선)
1. A/B 테스팅 기능
2. 분석 도구 통합 (Google Analytics, Vercel Analytics)
3. 추가 언어 지원
4. 다크/라이트 모드 전환
5. 사용자 피드백 수집 기능

---

## 9. 제약사항 및 고려사항

### 9.1 기술적 제약
- 3D 렌더링은 성능에 영향을 줄 수 있음 → 최적화 필수
- 모바일 기기에서의 성능 고려 필요
- 브라우저 호환성 테스트 필요

### 9.2 콘텐츠 제약
- Bridge 섹션의 철학적/추상적 내용이 일부 사용자에게 이해하기 어려울 수 있음
- 다국어 번역의 정확성 및 자연스러움 유지 필요

### 9.3 비즈니스 제약
- 실제 서비스와의 연동 필요 시점 고려
- 법적 고지사항 (개인정보 처리방침 등) 추가 필요

---

## 10. 리스크 및 대응 방안

### 10.1 기술적 리스크
- **리스크**: 3D 렌더링으로 인한 성능 저하
- **대응**: 성능 모니터링, 필요 시 효과 축소 또는 옵션 제공

### 10.2 사용자 경험 리스크
- **리스크**: 복잡한 콘텐츠로 인한 이탈
- **대응**: 단계적 정보 제공, 시각적 요소 활용

### 10.3 접근성 리스크
- **리스크**: 다크 모드 중심 디자인으로 인한 접근성 문제
- **대응**: WCAG 가이드라인 준수, 대비 비율 확인

---

## 11. 참고 자료 및 리소스

### 11.1 디자인 리소스
- 커스텀 폰트: Sentient (Extralight, Light Italic)
- 아이콘: Lucide React
- 이미지: Placeholder 이미지 (실제 서비스 이미지로 교체 필요)

### 11.2 문서화
- 컴포넌트 문서화 필요
- API 문서화 (백엔드 연동 시)
- 사용자 가이드 (선택사항)

---

## 12. 일정 및 마일스톤

### 12.1 개발 일정 (예상)
- **Phase 1 (MVP)**: 2-3주
- **Phase 2 (향상)**: 1-2주
- **Phase 3 (향후)**: 지속적 개선

### 12.2 주요 마일스톤
1. ✅ 기본 레이아웃 및 컴포넌트 구현
2. ✅ 콘텐츠 통합 및 다국어 지원
3. ✅ 반응형 디자인 완료
4. ⏳ 성능 최적화 및 테스팅
5. ⏳ 배포 및 모니터링

---

## 13. 승인 및 검토

### 13.1 검토 필요 항목
- [ ] 디자인 검토
- [ ] 콘텐츠 검토 (한국어/영어)
- [ ] 기술 검토
- [ ] 접근성 검토
- [ ] 성능 검토

### 13.2 승인자
- 프로덕트 오너
- 디자인 리더
- 기술 리더

---

**문서 버전**: 1.0  
**최종 업데이트**: 2025-11-13  
**작성자**: 개발팀

