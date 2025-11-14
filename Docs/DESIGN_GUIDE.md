# PATTERNED 랜딩 페이지 디자인 가이드

> **핵심 원칙**: 디자인은 알파이자 오메가다. 절대 불변의 기준이다.

이 문서는 PATTERNED 랜딩 페이지의 디자인 시스템을 정의합니다. 모든 디자인 결정은 이 가이드를 기준으로 이루어지며, 일관성과 분위기를 최우선으로 합니다.

---

## 🎨 디자인 철학

### 핵심 컨셉: "패턴드(Patterned)"

- **구조적 우아함**: 모든 요소는 하나의 패턴으로 연결됨
- **미니멀리즘**: 불필요한 장식을 제거하고 본질에 집중
- **깊이 있는 단순함**: 복잡한 개념을 단순하고 명확하게 표현
- **시간의 흐름**: 정적인 디자인이 아닌 흐르는 듯한 동적 경험

### 톤앤매너

- **분위기**: 신비롭고 깊이 있지만, 접근 가능하고 현대적
- **감성**: 철학적이지만 실용적, 추상적이지만 구체적
- **시각적 언어**: 다크, 그레이, 화이트의 조화로 깊이와 명확성 동시 추구

---

## 🌈 컬러 시스템

### 기본 컬러 팔레트

#### 다크 모드 (기본)

**배경 계열**
```
#000000 (black)           - 메인 배경
#0A0A0A (neutral-950)     - 카드/섹션 배경
#171717 (neutral-900)     - 서브 배경
#262626 (neutral-800)     - 보더/구분선
#404040 (neutral-700)     - 보조 보더
```

**텍스트 계열**
```
#FFFFFF (white)           - 주요 텍스트
#FAFAFA (neutral-50)      - 강조 텍스트
#A3A3A3 (neutral-400)     - 보조 텍스트
#737373 (neutral-500)     - 비활성 텍스트
#525252 (neutral-600)     - 최소 강조 텍스트
```

**포인트 컬러**
```
#F59E0B (amber-500)       - 주요 강조 컬러 (Bridge, Kicker, Bullet)
#10B981 (emerald-400)     - 상태 표시 (활성, 성공)
#FFC700 (primary)         - 버튼/액션 (골드)
```

**그라데이션**
```
from-neutral-950 to-neutral-900/70  - Hero 섹션 배경
```

#### 화이트 모드 (Bridge 섹션 변형용)

**배경 계열**
```
#FFFFFF (white)           - 메인 배경
#FAFAFA (neutral-50)      - 서브 배경
#F5F5F5 (neutral-100)     - 카드 배경
#E5E5E5 (neutral-200)     - 보더/구분선
```

**텍스트 계열**
```
#000000 (black)           - 주요 텍스트
#171717 (neutral-900)     - 강조 텍스트
#525252 (neutral-600)     - 보조 텍스트
#737373 (neutral-500)     - 비활성 텍스트
```

**포인트 컬러** (동일)
```
#F59E0B (amber-500)       - 주요 강조 컬러
#10B981 (emerald-400)     - 상태 표시
#FFC700 (primary)         - 버튼/액션
```

#### 그레이 모드 (Bridge 섹션 변형용)

**배경 계열**
```
#171717 (neutral-900)     - 메인 배경
#262626 (neutral-800)     - 서브 배경
#404040 (neutral-700)     - 카드 배경
#525252 (neutral-600)     - 보더/구분선
```

**텍스트 계열**
```
#FAFAFA (neutral-50)      - 주요 텍스트
#FFFFFF (white)           - 강조 텍스트
#A3A3A3 (neutral-400)     - 보조 텍스트
#737373 (neutral-500)     - 비활성 텍스트
```

---

## 📐 레이아웃 시스템

### 컨테이너

**최대 너비**
```
max-w-6xl (1152px)        - 메인 컨테이너
```

**패딩**
```
px-4 (16px)               - 모바일
px-6 (24px)               - 태블릿/데스크톱
```

**마진**
```
mx-auto                   - 중앙 정렬
```

### 그리드 시스템

**간격 (Gap)**
```
gap-1 (4px)               - 최소 간격
gap-2 (8px)               - 작은 간격
gap-4 (16px)              - 기본 간격
gap-6 (24px)              - 중간 간격
gap-8 (32px)              - 큰 간격
```

**섹션 간격**
```
py-16 (64px)              - 기본 섹션 패딩
py-20 (80px)              - 큰 섹션 패딩
space-y-16 (64px)         - Bridge 섹션 간격
```

### 반응형 브레이크포인트

```
sm: 640px   - 작은 태블릿
md: 768px   - 태블릿
lg: 1024px  - 작은 데스크톱
xl: 1280px  - 데스크톱
```

---

## ✍️ 타이포그래피

### 폰트 패밀리

**헤드라인 폰트**
```
Sentient
- Extralight (200)        - 메인 타이틀
- Light Italic (300)      - 강조/인용
```

**본문 폰트**
```
Geist Mono / System Mono
- Regular (400)           - 본문 텍스트
- Medium (500)            - 강조 텍스트
- Semibold (600)          - 버튼/라벨
```

### 타이포그래피 스케일

**헤드라인**
```
text-6xl (60px)           - Hero 메인 타이틀 (desktop)
text-5xl (48px)           - Hero 메인 타이틀 (tablet)
text-4xl (36px)           - Hero 메인 타이틀 (mobile)
text-3xl (30px)           - Bridge 타이틀
text-2xl (24px)           - 섹션 타이틀
```

**본문**
```
text-lg (18px)            - Bridge 본문
text-base (16px)          - 일반 본문
text-sm (14px)            - 보조 텍스트
text-xs (12px)            - 캡션/라벨
text-[11px] (11px)        - 최소 텍스트
```

**행간 (Line Height)**
```
leading-tight             - 헤드라인
leading-relaxed           - 본문
leading-normal            - 기본
```

**자간 (Letter Spacing)**
```
tracking-[0.24em]         - 대문자 라벨 (PATTERNED)
tracking-tight            - 헤드라인
```

---

## 🎯 컴포넌트 스타일

### 버튼

**Primary 버튼**
```
bg-neutral-50             - 배경 (다크 모드)
text-neutral-950          - 텍스트
rounded-full              - 모서리
px-5 py-2.5               - 패딩
text-xs font-semibold     - 타이포그래피
hover:bg-neutral-200      - 호버 상태
transition-colors         - 전환 효과
```

**Secondary 버튼**
```
bg-neutral-900/60         - 배경
text-neutral-400          - 텍스트
border border-neutral-700 - 보더
rounded-full              - 모서리
hover:text-neutral-100    - 호버 상태
```

**언어 토글 버튼**
```
bg-neutral-50             - 활성 상태 배경
text-neutral-950          - 활성 상태 텍스트
bg-gray-800               - 비활성 배경 (Bridge)
text-gray-400             - 비활성 텍스트
hover:text-white          - 호버 상태
```

### 입력 필드

**기본 스타일**
```
rounded-full              - 모서리
border border-neutral-700 - 보더
bg-neutral-900/80         - 배경
px-4 py-2.5               - 패딩
text-xs                   - 텍스트 크기
text-neutral-50           - 텍스트 컬러
placeholder:text-neutral-500 - 플레이스홀더
focus:border-neutral-50   - 포커스 보더
focus:outline-none        - 포커스 아웃라인 제거
```

### 카드

**기본 카드**
```
rounded-xl                - 모서리
border border-neutral-700/50 - 보더
bg-neutral-950/80         - 배경
backdrop-blur             - 블러 효과
p-4                       - 패딩
```

**Pill 배지**
```
bg-[#262626]/50           - 배경
border border-border      - 보더
backdrop-blur-xs          - 블러
font-mono text-sm         - 타이포그래피
px-3 h-8                  - 크기
clip-path: polygon(...)   - 커스텀 모양
```

### Bridge 섹션 스타일

**섹션 컨테이너**
```
w-full                    - 전체 너비
bg-black                  - 배경 (기본 다크)
text-white                - 텍스트
py-20                     - 세로 패딩
```

**Bridge 아이템**
```
border-l-2 border-amber-500 - 왼쪽 보더 (강조)
pl-8                      - 왼쪽 패딩
space-y-16                - 아이템 간격
```

**Kicker**
```
text-sm                   - 크기
text-amber-500            - 컬러
font-medium               - 굵기
mb-2                      - 하단 마진
```

**타이틀**
```
text-3xl                  - 크기
font-bold                 - 굵기
text-white                - 컬러
mb-4                      - 하단 마진
```

**본문**
```
text-lg                   - 크기
text-gray-300             - 컬러
leading-relaxed           - 행간
mb-6                      - 하단 마진
```

**Bullet 포인트**
```
text-gray-400             - 컬러
flex items-start gap-3    - 레이아웃
```

**Bullet 마커**
```
text-amber-500            - 컬러
mt-1                      - 위치 조정
```

---

## 🎭 섹션별 배경 변형 시스템

### 기본 원칙

**화이트 모드 중심, Bridge 섹션별로 그레이/다크 변형**

각 Bridge 섹션은 독립적으로 배경 컬러를 변경할 수 있으며, 이를 통해 시각적 리듬과 깊이를 만듭니다.

### 배경 변형 옵션

#### 옵션 1: 화이트 (기본)
```
bg-white                  - 배경
text-neutral-900          - 주요 텍스트
text-neutral-600          - 보조 텍스트
border-neutral-200        - 보더
```

#### 옵션 2: 라이트 그레이
```
bg-neutral-50             - 배경
text-neutral-900          - 주요 텍스트
text-neutral-600          - 보조 텍스트
border-neutral-300        - 보더
```

#### 옵션 3: 미디엄 그레이
```
bg-neutral-100            - 배경
text-neutral-900          - 주요 텍스트
text-neutral-700          - 보조 텍스트
border-neutral-400        - 보더
```

#### 옵션 4: 다크 그레이
```
bg-neutral-800            - 배경
text-neutral-50           - 주요 텍스트
text-neutral-400          - 보조 텍스트
border-neutral-700        - 보더
```

#### 옵션 5: 다크 (기본)
```
bg-black                  - 배경
text-white                - 주요 텍스트
text-gray-300             - 보조 텍스트
border-neutral-700        - 보더
```

### Bridge 섹션 배경 권장 패턴

**예시 1: 점진적 다크닝**
```
Bridge 1: bg-white
Bridge 2: bg-neutral-50
Bridge 3: bg-neutral-100
Bridge 4: bg-neutral-800
Bridge 5: bg-neutral-900
Bridge 6: bg-black
Bridge 7: bg-white (재시작)
```

**예시 2: 대비 패턴**
```
Bridge 1: bg-white
Bridge 2: bg-black
Bridge 3: bg-white
Bridge 4: bg-neutral-800
Bridge 5: bg-white
Bridge 6: bg-black
Bridge 7: bg-neutral-50
```

**예시 3: 그룹화**
```
Bridge 1-2: bg-white
Bridge 3-4: bg-neutral-100
Bridge 5-6: bg-neutral-800
Bridge 7: bg-black
```

---

## ✨ 시각 효과

### 블러 효과

**Backdrop Blur**
```
backdrop-blur             - 기본 블러
backdrop-blur-xs          - 최소 블러 (Pill)
```

**사용 예시**
```
bg-black/50 backdrop-blur - 헤더 반투명 배경
bg-neutral-950/80 backdrop-blur - 카드 반투명 배경
```

### 그라데이션

**배경 그라데이션**
```
bg-gradient-to-b from-neutral-950 to-neutral-900/70
```

**텍스트 그라데이션** (필요시)
```
bg-gradient-to-r from-neutral-50 to-neutral-400
bg-clip-text text-transparent
```

### 보더 스타일

**기본 보더**
```
border border-neutral-700
border border-neutral-800/70
border border-neutral-700/50
```

**강조 보더**
```
border-l-2 border-amber-500  - Bridge 왼쪽 보더
border-2 border-amber-500    - 전체 강조 보더
```

### 그림자

**기본 그림자**
```
shadow-sm                  - 작은 그림자
shadow-md                  - 중간 그림자
```

**글로우 효과** (Pill 내부)
```
shadow-glow shadow-primary/50
```

---

## 🎬 애니메이션 & 전환

### 기본 전환

**컬러 전환**
```
transition-colors         - 컬러 변화
duration-150               - 지속 시간
ease-out                  - 이징
```

**투명도 전환**
```
transition-opacity        - 투명도 변화
```

**스케일 전환**
```
transition-transform      - 변형 변화
```

### Framer Motion 애니메이션

**페이드 인/아웃**
```
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
exit={{ opacity: 0 }}
```

**스케일 애니메이션**
```
initial={{ opacity: 0, scale: 0.95 }}
animate={{ opacity: 1, scale: 1 }}
exit={{ opacity: 0, scale: 0.95 }}
```

**슬라이드 애니메이션**
```
initial={{ y: 20, opacity: 0 }}
animate={{ y: 0, opacity: 1 }}
```

### 호버 효과

**버튼 호버**
```
hover:bg-neutral-200      - 배경 변화
hover:text-white          - 텍스트 변화
```

**인터랙티브 요소**
```
onMouseEnter={() => setHovering(true)}
onMouseLeave={() => setHovering(false)}
```

---

## 🎨 3D & 시각 효과

### WebGL 배경

**GL 컴포넌트**
- Three.js 기반 파티클 시스템
- 마우스 인터랙션 반응
- 부드러운 애니메이션 (60fps 목표)

**스타일링**
```
position: fixed
top: 0
left: 0
width: 100%
height: 100svh
z-index: -1 (또는 적절한 레이어)
```

### 파티클 효과

**노이즈 강도**
```
noiseIntensity: 0.5       - 기본값
범위: 0 - 2
```

**색상**
- 배경과 조화를 이루는 중성 톤
- 텍스트 가독성에 영향 없도록 설정

---

## 📱 반응형 디자인

### 모바일 우선 접근

**기본 원칙**
- 모바일에서 시작하여 데스크톱으로 확장
- 터치 친화적 인터페이스 (최소 44px 터치 타겟)
- 가독성 우선 (적절한 폰트 크기, 간격)

### 브레이크포인트별 조정

**모바일 (< 640px)**
```
text-4xl                  - Hero 타이틀
px-4                      - 패딩
flex-col                  - 세로 레이아웃
gap-2                     - 작은 간격
```

**태블릿 (640px - 1024px)**
```
text-5xl                  - Hero 타이틀
px-6                      - 패딩
flex-row                  - 가로 레이아웃 (가능시)
gap-4                     - 기본 간격
```

**데스크톱 (> 1024px)**
```
text-6xl                  - Hero 타이틀
max-w-6xl                 - 컨테이너 최대 너비
gap-6                     - 큰 간격
```

---

## 🎯 사용 가이드

### 컬러 사용 규칙

1. **배경**: 다크 모드 기본, Bridge 섹션별 변형 가능
2. **텍스트**: 배경에 따라 대비 비율 4.5:1 이상 유지
3. **강조**: amber-500는 중요한 정보에만 사용 (Kicker, Bullet, 보더)
4. **액션**: primary (#FFC700)는 버튼/CTA에만 사용

### 타이포그래피 사용 규칙

1. **헤드라인**: Sentient 폰트만 사용
2. **본문**: Mono 폰트 사용
3. **크기 계층**: 명확한 시각적 계층 유지
4. **행간**: 본문은 최소 1.5, 헤드라인은 tight

### 간격 사용 규칙

1. **일관성**: 동일한 요소는 동일한 간격 사용
2. **호흡**: 충분한 여백으로 가독성 확보
3. **리듬**: 섹션별로 일정한 간격 패턴 유지

### 애니메이션 사용 규칙

1. **성능**: 60fps 유지, GPU 가속 활용
2. **의도**: 모든 애니메이션은 목적이 있어야 함
3. **접근성**: prefers-reduced-motion 존중

---

## 🚫 금지 사항

### 절대 하지 말아야 할 것

1. ❌ 컬러 팔레트 외의 임의 컬러 사용
2. ❌ 일관성 없는 간격 사용
3. ❌ 과도한 애니메이션/효과
4. ❌ 가독성을 해치는 저대비 조합
5. ❌ 브레이크포인트 무시한 고정 크기
6. ❌ 디자인 시스템 외의 폰트 사용

---

## 📋 체크리스트

### 새 컴포넌트 추가 시

- [ ] 컬러 팔레트 준수
- [ ] 타이포그래피 시스템 준수
- [ ] 간격 시스템 준수
- [ ] 반응형 대응 확인
- [ ] 접근성 (대비 비율, 키보드 네비게이션)
- [ ] 애니메이션 성능 확인

### Bridge 섹션 디자인 시

- [ ] 배경 컬러 변형 계획 수립
- [ ] 텍스트 대비 비율 확인
- [ ] 보더/구분선 스타일 일관성
- [ ] 섹션 간 전환 자연스러움
- [ ] 전체적인 시각적 리듬

---

## 🎨 디자인 토큰 참조

### Tailwind CSS 클래스 매핑

**배경**
- `bg-black` → `#000000`
- `bg-neutral-950` → `#0A0A0A`
- `bg-neutral-900` → `#171717`
- `bg-neutral-800` → `#262626`
- `bg-neutral-700` → `#404040`
- `bg-white` → `#FFFFFF`
- `bg-neutral-50` → `#FAFAFA`

**텍스트**
- `text-white` → `#FFFFFF`
- `text-neutral-50` → `#FAFAFA`
- `text-neutral-400` → `#A3A3A3`
- `text-neutral-500` → `#737373`
- `text-neutral-600` → `#525252`
- `text-neutral-900` → `#171717`
- `text-black` → `#000000`

**보더**
- `border-neutral-700` → `#404040`
- `border-neutral-800` → `#262626`
- `border-amber-500` → `#F59E0B`

**강조**
- `text-amber-500` / `bg-amber-500` → `#F59E0B`
- `text-emerald-400` / `bg-emerald-400` → `#10B981`
- `bg-primary` → `#FFC700`

---

**문서 버전**: 1.0  
**최종 업데이트**: 2025-11-13  
**작성자**: 디자인팀

---

> **기억하세요**: 디자인은 알파이자 오메가입니다. 이 가이드는 절대 불변의 기준이며, 모든 디자인 결정의 근거가 됩니다.

