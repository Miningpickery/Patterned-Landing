# PATTERNED 디자인 시스템 가이드

> **절대 원칙**: 디자인은 알파이자 오메가다. 이 가이드의 모든 규칙은 절대 불변의 기준이다.

이 문서는 PATTERNED 랜딩 페이지의 완전한 디자인 시스템을 정의합니다. 모든 컴포넌트, 폰트, 간격, 컬러, 애니메이션 등 모든 스타일 규칙을 포함합니다.

---

## 📑 목차

1. [컬러 시스템](#1-컬러-시스템)
2. [타이포그래피](#2-타이포그래피)
3. [간격 시스템](#3-간격-시스템)
4. [보더 & 라운드](#4-보더--라운드)
5. [그림자 & 효과](#5-그림자--효과)
6. [컴포넌트 스타일](#6-컴포넌트-스타일)
7. [레이아웃 시스템](#7-레이아웃-시스템)
8. [애니메이션 & 전환](#8-애니메이션--전환)
9. [상태 스타일](#9-상태-스타일)
10. [반응형 규칙](#10-반응형-규칙)

---

## 1. 컬러 시스템

### 1.1 핵심 원칙: 반전 시스템

**기본 개념**
- 메인 배경이 **다크**면 → **다크 모드** (어두운 배경 + 밝은 텍스트)
- 메인 배경이 **화이트**면 → **화이트 모드** (밝은 배경 + 어두운 텍스트)
- **그레이 톤**은 다크모드와 화이트모드 **모두에서 사용 가능**
- 배경이 바뀌면 텍스트와 보더가 **자동으로 반전**됨

**반전 규칙**
```
다크 배경 → 밝은 텍스트 (white, neutral-50, neutral-400 등)
화이트 배경 → 어두운 텍스트 (black, neutral-900, neutral-600 등)
그레이 배경 → 배경 톤에 따라 자동 반전
```

### 1.2 기본 컬러 팔레트

#### 배경 컬러 (Background)

**다크 모드 (메인 배경: 다크)**
```
#000000 (black)                      - 메인 배경
#0A0A0A (neutral-950)                - 카드/섹션 배경
#171717 (neutral-900)                - 서브 배경
#262626 (neutral-800)                - 보더/구분선 배경
#404040 (neutral-700)                - 보조 보더 배경
```

**화이트 모드 (메인 배경: 화이트)**
```
#FFFFFF (white)                      - 메인 배경
#FAFAFA (neutral-50)                 - 서브 배경
#F5F5F5 (neutral-100)                 - 카드 배경
#E5E5E5 (neutral-200)                 - 보더 배경
```

**그레이 톤 (다크/화이트 모드 모두 사용 가능)**
```
#171717 (neutral-900)                - 다크 그레이
#262626 (neutral-800)                - 중간 다크 그레이
#404040 (neutral-700)                - 미디엄 그레이
#525252 (neutral-600)                - 중간 그레이
#737373 (neutral-500)                - 라이트 그레이
#A3A3A3 (neutral-400)                - 더 라이트 그레이
#E5E5E5 (neutral-200)                 - 매우 라이트 그레이
#F5F5F5 (neutral-100)                 - 거의 화이트 그레이
#FAFAFA (neutral-50)                 - 최소 그레이
```

#### 텍스트 컬러 (Text) - 배경에 따라 반전

**다크 모드 (다크 배경일 때)**
```
#FFFFFF (white / text-white)          - 주요 텍스트
#FAFAFA (neutral-50)                  - 강조 텍스트
#A3A3A3 (neutral-400)                 - 보조 텍스트
#737373 (neutral-500)                 - 비활성 텍스트
#525252 (neutral-600)                 - 최소 강조 텍스트
```

**화이트 모드 (화이트 배경일 때)**
```
#000000 (black / text-black)          - 주요 텍스트
#171717 (neutral-900)                 - 강조 텍스트
#525252 (neutral-600)                 - 보조 텍스트
#737373 (neutral-500)                 - 비활성 텍스트
```

**그레이 배경일 때 (배경 톤에 따라 자동 반전)**
```
배경이 어두운 그레이 (neutral-700~900) → 밝은 텍스트 사용
  - #FFFFFF (white)
  - #FAFAFA (neutral-50)
  - #A3A3A3 (neutral-400)

배경이 밝은 그레이 (neutral-100~400) → 어두운 텍스트 사용
  - #000000 (black)
  - #171717 (neutral-900)
  - #525252 (neutral-600)
```

#### 보더 컬러 (Border) - 배경에 따라 반전

**다크 모드 (다크 배경일 때)**
```
#404040 (neutral-700)                - 기본 보더
#262626 (neutral-800)                - 강조 보더
#525252 (neutral-600)                - 보조 보더
```

**화이트 모드 (화이트 배경일 때)**
```
#E5E5E5 (neutral-200)                 - 기본 보더
#D4D4D4 (neutral-300)                 - 강조 보더
#A3A3A3 (neutral-400)                 - 보조 보더
```

**그레이 배경일 때 (배경 톤에 따라 자동 반전)**
```
배경이 어두운 그레이 → 밝은 보더 (neutral-700~800)
배경이 밝은 그레이 → 어두운 보더 (neutral-200~300)
```

### 1.3 반전 시스템 사용 예시

**예시 1: 다크 배경 섹션**
```
배경: bg-black (#000000)
텍스트: text-white (#FFFFFF)
보더: border-neutral-700 (#404040)
```

**예시 2: 화이트 배경 섹션**
```
배경: bg-white (#FFFFFF)
텍스트: text-black (#000000)
보더: border-neutral-200 (#E5E5E5)
```

**예시 3: 그레이 배경 섹션 (어두운 그레이)**
```
배경: bg-neutral-800 (#262626)
텍스트: text-white (#FFFFFF) 또는 text-neutral-50 (#FAFAFA)
보더: border-neutral-700 (#404040)
```

**예시 4: 그레이 배경 섹션 (밝은 그레이)**
```
배경: bg-neutral-100 (#F5F5F5)
텍스트: text-black (#000000) 또는 text-neutral-900 (#171717)
보더: border-neutral-300 (#D4D4D4)
```

**핵심 규칙**
1. 배경이 어두우면 → 밝은 텍스트/보더 사용
2. 배경이 밝으면 → 어두운 텍스트/보더 사용
3. 그레이 톤은 중간값으로 양쪽 모드 모두에서 활용 가능
4. 대비 비율 4.5:1 이상 유지 필수

#### 포인트 컬러 (Accent)

**강조 컬러**
```
#F59E0B (amber-500)                  - 주요 강조 (Bridge, Kicker, Bullet)
#10B981 (emerald-400)                - 상태 표시 (활성, 성공)
#FFC700 (primary)                    - 버튼/CTA (골드)
```

**에러 컬러**
```
#EF4444 (red-500)                    - 에러 메시지
#F87171 (red-400)                    - 에러 텍스트 (text-red-400)
```

### 1.5 투명도 (Opacity)

**배경 투명도**
```
/50  (50%)                           - 반투명 배경 (bg-black/50)
/60  (60%)                           - 반투명 배경 (bg-neutral-900/60)
/70  (70%)                           - 반투명 보더 (border-neutral-800/70)
/80  (80%)                           - 반투명 배경 (bg-neutral-900/80, bg-neutral-950/80)
```

**텍스트 투명도**
```
/70  (70%)                           - 텍스트 (text-foreground/70)
/50  (50%)                           - 텍스트 (text-foreground/50)
/60  (60%)                           - 텍스트 (text-foreground/60)
/100 (100%)                          - 텍스트 (text-foreground/100)
```

### 1.4 CSS 변수 (CSS Variables)

**기본 변수**
```css
--background: #000000
--foreground: #ffffff
--primary: #ffc700
--primary-foreground: #ffffff
--border: #424242
--radius: 0.625rem (10px)
```

**사용법**
```
bg-background                        - var(--background)
text-foreground                      - var(--foreground)
bg-primary                          - var(--primary)
border-border                        - var(--border)
```

---

## 2. 타이포그래피

### 2.1 폰트 패밀리

#### Sentient (헤드라인 폰트)

**폰트 파일**
- `/Sentient-Extralight.woff` (weight: 200, style: normal)
- `/Sentient-LightItalic.woff` (weight: 300, style: italic)

**사용 규칙**
```
font-sentient                        - Sentient 폰트 적용
font-weight: 200                     - Extralight (기본)
font-weight: 300                     - Light Italic (강조/인용)
```

**적용 대상**
- 모든 `<h1>`, `<h2>`, `<h3>`, `<h4>`, `<h5>`, `<h6>` 태그
- Hero 메인 타이틀
- Bridge 섹션 타이틀
- 섹션 헤더

#### Geist Mono (본문 폰트)

**폰트 변수**
```
--font-geist-mono                    - Geist Mono 폰트
--font-mono                          - Mono 폰트 별칭
```

**사용 규칙**
```
font-mono                            - Geist Mono 폰트 적용
```

**적용 대상**
- 본문 텍스트
- 입력 필드
- 버튼 텍스트
- Pill 배지
- 네비게이션 링크

**폴백**
```
Arial, Helvetica, sans-serif         - 시스템 폰트 폴백
```

### 2.2 폰트 크기 (Font Size)

#### 헤드라인 크기

**Hero 메인 타이틀**
```
text-4xl  (36px)                     - 모바일 기본
sm:text-5xl (48px)                   - 작은 태블릿 (≥640px)
md:text-6xl (60px)                   - 태블릿/데스크톱 (≥768px)
```

**Bridge 섹션 타이틀**
```
text-3xl (30px)                      - 고정 크기
```

**섹션 타이틀**
```
text-2xl (24px)                      - 섹션 헤더
```

#### 본문 크기

**Hero 서브카피**
```
text-sm (14px)                       - 모바일 기본
sm:text-base (16px)                  - 태블릿 이상 (≥640px)
```

**Bridge 본문**
```
text-lg (18px)                       - 고정 크기
```

**일반 본문**
```
text-base (16px)                     - 기본 본문
text-sm (14px)                       - 보조 텍스트
text-xs (12px)                       - 캡션/라벨
text-[11px] (11px)                   - 최소 텍스트 (에러 메시지 등)
```

### 2.3 폰트 굵기 (Font Weight)

```
font-normal (400)                    - 기본 굵기
font-medium (500)                    - 중간 굵기 (Kicker, Pill)
font-semibold (600)                  - 세미볼드 (버튼, 강조)
font-bold (700)                      - 볼드 (Bridge 타이틀)
```

### 2.4 행간 (Line Height)

```
leading-tight                        - 헤드라인 (1.25)
leading-relaxed                      - 본문 (1.625)
leading-normal                       - 기본 (1.5)
```

**사용 예시**
```
Hero 타이틀: leading-tight
Hero 서브카피: leading-relaxed
Bridge 본문: leading-relaxed
```

### 2.5 자간 (Letter Spacing)

```
tracking-[0.24em]                    - 대문자 라벨 (PATTERNED)
tracking-tight                       - 헤드라인
tracking-normal                      - 기본
```

**사용 예시**
```
브랜드명 (PATTERNED): tracking-[0.24em]
Hero 타이틀: tracking-tight
```

### 2.6 텍스트 변형 (Text Transform)

```
uppercase                            - 대문자 (브랜드명, 네비게이션)
lowercase                            - 소문자
capitalize                           - 첫 글자 대문자
```

### 2.7 텍스트 정렬 (Text Align)

```
text-center                          - 중앙 정렬 (Hero 섹션)
text-left                            - 왼쪽 정렬 (기본)
text-right                           - 오른쪽 정렬
text-balance                         - 균형 정렬 (Hero 서브카피)
```

### 2.8 텍스트 스타일 규칙

**Hero 섹션**
```
h1: font-sentient, text-4xl sm:text-5xl md:text-6xl, tracking-tight
p: font-mono, text-sm sm:text-base, text-foreground/70, text-balance, leading-relaxed
```

**Bridge 섹션**
```
h3: text-3xl, font-bold, text-white
p: text-lg, text-gray-300, leading-relaxed
```

**Pill 배지**
```
font-mono, text-sm, font-medium, text-foreground/50
```

**버튼**
```
text-xs, font-semibold
```

**입력 필드**
```
text-xs, text-neutral-50, placeholder:text-neutral-500
```

---

## 3. 간격 시스템

### 3.1 기본 간격 단위

**Tailwind 기본 단위 (4px 기준)**
```
1 = 4px
2 = 8px
3 = 12px
4 = 16px
5 = 20px
6 = 24px
8 = 32px
10 = 40px
12 = 48px
16 = 64px
20 = 80px
```

### 3.2 패딩 (Padding)

#### 컴포넌트 패딩

**버튼**
```
px-3 py-1                            - 언어 토글 버튼 (작은 버튼)
px-4 py-2                            - Bridge 언어 토글 버튼
px-5 py-2.5                          - Primary 버튼 (Hero)
```

**입력 필드**
```
px-4 py-2.5                          - 기본 입력 필드
```

**카드**
```
p-4                                  - 기본 카드 패딩
```

**Pill 배지**
```
px-3 h-8                             - Pill 배지 (높이 고정)
```

**헤더**
```
px-4 py-3                            - 헤더 내부 패딩
```

#### 섹션 패딩

**세로 패딩**
```
py-16 (64px)                         - 기본 섹션 패딩
py-20 (80px)                         - 큰 섹션 패딩 (Bridge)
py-28 (112px)                        - 모바일 메뉴 상단 패딩
md:py-40 (160px)                     - 데스크톱 메뉴 상단 패딩
pb-16 (64px)                         - Hero 하단 패딩
```

**가로 패딩**
```
px-4 (16px)                          - 모바일 컨테이너 패딩
px-6 (24px)                          - 태블릿/데스크톱 컨테이너 패딩
```

### 3.3 마진 (Margin)

#### 요소 간 마진

**수직 마진**
```
mt-6 (24px)                          - Hero Pill 하단 마진
mt-8 (32px)                          - Hero 폼 상단 마진
mb-2 (8px)                           - Kicker 하단 마진
mb-4 (16px)                          - Bridge 타이틀 하단 마진
mb-6 (24px)                          - Bridge 본문 하단 마진
mb-16 (64px)                         - 언어 토글 하단 마진
mt-1 (4px)                           - 작은 간격
mt-auto                              - 자동 마진 (Hero 중앙 정렬)
```

**수평 마진**
```
mx-auto                              - 중앙 정렬
mr-2 (8px)                           - Pill 내부 아이콘 오른쪽 마진
```

#### 섹션 간격

**Bridge 섹션**
```
space-y-16 (64px)                    - Bridge 아이템 간격
space-y-2 (8px)                      - Bullet 포인트 간격
space-y-6 (24px)                    - 모바일 메뉴 아이템 간격
```

### 3.4 갭 (Gap)

**Flex/Grid 간격**
```
gap-1 (4px)                          - 최소 간격 (언어 토글 버튼)
gap-2 (8px)                          - 작은 간격 (입력 필드 그룹)
gap-4 (16px)                         - 기본 간격 (Bridge 언어 토글)
gap-6 (24px)                         - 중간 간격
gap-x-10 (40px)                      - 네비게이션 링크 간격
```

**사용 예시**
```
입력 필드 그룹: gap-2
언어 토글 버튼: gap-1
Bridge 언어 토글: gap-4
네비게이션: gap-x-10
```

---

## 4. 보더 & 라운드

### 4.1 보더 두께 (Border Width)

```
border                               - 1px 보더 (기본)
border-b                             - 하단 보더만
border-l-2                           - 왼쪽 보더 2px (Bridge)
border-2                             - 2px 보더
```

### 4.2 보더 컬러 (Border Color)

**기본 보더**
```
border-neutral-700                    - 기본 보더 (#404040)
border-neutral-800/70                - 반투명 보더
border-neutral-700/50                - 반투명 보더
border-gray-800                      - 그레이 보더 (Bridge 언어 토글)
```

**강조 보더**
```
border-amber-500                      - 앰버 보더 (Bridge 왼쪽 보더)
border-neutral-50                    - 화이트 보더 (포커스 상태)
border-border                        - CSS 변수 보더
```

**사용 예시**
```
입력 필드: border border-neutral-700
입력 필드 포커스: focus:border-neutral-50
Bridge 아이템: border-l-2 border-amber-500
언어 토글 컨테이너: border border-neutral-700
```

### 4.3 라운드 (Border Radius)

**완전 라운드**
```
rounded-full                         - 완전 라운드 (버튼, 입력 필드)
```

**부분 라운드**
```
rounded-xl                           - 큰 라운드 (카드)
rounded-lg                           - 중간 라운드 (Bridge 언어 토글)
rounded-md                           - 작은 라운드
rounded-xs                           - 최소 라운드
```

**사용 예시**
```
버튼: rounded-full
입력 필드: rounded-full
카드: rounded-xl
언어 토글 버튼: rounded-full (Hero), rounded-lg (Bridge)
```

### 4.4 CSS 변수 라운드

```
--radius: 0.625rem (10px)           - 기본 라운드
--radius-sm: calc(var(--radius) - 4px) = 6px
--radius-md: calc(var(--radius) - 2px) = 8px
--radius-lg: var(--radius) = 10px
--radius-xl: calc(var(--radius) + 4px) = 14px
```

---

## 5. 그림자 & 효과

### 5.1 그림자 (Shadow)

**기본 그림자**
```
shadow-sm                            - 작은 그림자
shadow-md                            - 중간 그림자
shadow-lg                            - 큰 그림자
shadow-none                          - 그림자 없음
```

**글로우 효과**
```
shadow-glow shadow-primary/50        - Pill 내부 아이콘 글로우
```

### 5.2 블러 효과 (Blur)

**Backdrop Blur**
```
backdrop-blur                        - 기본 블러
backdrop-blur-xs                     - 최소 블러 (Pill)
backdrop-blur-sm                     - 작은 블러 (모바일 메뉴 오버레이)
```

**사용 예시**
```
헤더: backdrop-blur
Pill 배지: backdrop-blur-xs
카드: backdrop-blur
모바일 메뉴 오버레이: backdrop-blur-sm
```

### 5.3 그라데이션 (Gradient)

**배경 그라데이션**
```
bg-gradient-to-b                     - 위에서 아래로
from-neutral-950                     - 시작 컬러
to-neutral-900/70                    - 끝 컬러
```

**사용 예시**
```
Hero 섹션 배경: bg-gradient-to-b from-neutral-950 to-neutral-900/70
```

### 5.4 클립 패스 (Clip Path)

**Pill 배지 커스텀 모양**
```
clip-path: polygon(
  var(--poly-roundness) 0,
  calc(100% - var(--poly-roundness)) 0,
  100% var(--poly-roundness),
  100% calc(100% - var(--poly-roundness)),
  calc(100% - var(--poly-roundness)) 100%,
  var(--poly-roundness) 100%,
  0 calc(100% - var(--poly-roundness)),
  0 var(--poly-roundness)
)
```

**변수**
```
--poly-roundness: 6px
```

---

## 6. 컴포넌트 스타일

### 6.1 헤더 (Header)

**컨테이너**
```
sticky top-0 z-30                    - 고정 위치, 상단, z-index 30
border-b border-neutral-800/70       - 하단 보더
bg-black/50 backdrop-blur            - 반투명 배경 + 블러
```

**내부 컨테이너**
```
max-w-6xl mx-auto                     - 최대 너비, 중앙 정렬
flex items-center justify-between     - Flex 레이아웃
px-4 py-3                            - 패딩
```

**로고 영역**
```
flex items-center gap-2               - Flex 레이아웃, 간격
```

**로고 아이콘**
```
flex h-8 w-8                         - 크기 32px × 32px
items-center justify-center           - 중앙 정렬
rounded-full                          - 완전 라운드
bg-neutral-100                       - 배경
text-xs font-semibold                 - 텍스트 스타일
text-neutral-900                     - 텍스트 컬러
```

**브랜드명**
```
text-xs uppercase                     - 텍스트 크기, 대문자
tracking-[0.24em]                     - 자간
text-neutral-400                     - 텍스트 컬러
```

**태그라인**
```
text-[11px]                          - 텍스트 크기
text-neutral-500                     - 텍스트 컬러
```

**언어 토글 컨테이너**
```
flex gap-1                           - Flex 레이아웃, 간격
rounded-full                         - 완전 라운드
border border-neutral-700           - 보더
bg-neutral-900/60                    - 반투명 배경
p-1                                  - 패딩
```

**언어 토글 버튼**
```
rounded-full                         - 완전 라운드
px-3 py-1                            - 패딩
text-xs                              - 텍스트 크기
transition-colors                    - 컬러 전환
```

**활성 상태**
```
bg-neutral-50                        - 배경
text-neutral-950                     - 텍스트
```

**비활성 상태**
```
text-neutral-400                     - 텍스트
hover:text-neutral-100               - 호버 텍스트
```

### 6.2 Hero 섹션

**메인 컨테이너**
```
flex flex-col                         - 세로 Flex 레이아웃
h-svh                                - 전체 화면 높이
justify-between                      - 세로 정렬
relative                             - 상대 위치
```

**콘텐츠 영역**
```
pb-16                                - 하단 패딩
mt-auto                              - 상단 자동 마진
text-center                          - 중앙 정렬
relative z-10                        - 상대 위치, z-index 10
```

**Pill 배지**
```
mb-6                                 - 하단 마진
```

**메인 타이틀 (h1)**
```
text-4xl sm:text-5xl md:text-6xl    - 반응형 크기
font-sentient                        - Sentient 폰트
tracking-tight                       - 자간
```

**서브카피 (p)**
```
font-mono                            - Mono 폰트
text-sm sm:text-base                 - 반응형 크기
text-foreground/70                   - 텍스트 컬러 (70% 투명도)
text-balance                         - 균형 정렬
mt-6                                 - 상단 마진
max-w-[520px]                        - 최대 너비
mx-auto                              - 중앙 정렬
leading-relaxed                      - 행간
```

**폼 컨테이너**
```
flex flex-col                         - 세로 Flex 레이아웃
items-center                          - 중앙 정렬
gap-4                                - 간격
mt-8                                 - 상단 마진
max-w-2xl                            - 최대 너비
mx-auto                              - 중앙 정렬
px-4                                - 가로 패딩
```

**입력 필드 그룹**
```
flex flex-wrap                        - Flex 레이아웃, 줄바꿈
gap-2                                - 간격
justify-center                       - 중앙 정렬
```

**입력 필드**
```
min-w-[100px] flex-1                  - 최소 너비, 유연한 너비 (연도)
w-20                                 - 고정 너비 80px (월/일/시)
rounded-full                         - 완전 라운드
border border-neutral-700            - 보더
bg-neutral-900/80                    - 반투명 배경
px-4 py-2.5                          - 패딩
text-xs                              - 텍스트 크기
text-neutral-50                      - 텍스트 컬러
placeholder:text-neutral-500         - 플레이스홀더 컬러
focus:border-neutral-50              - 포커스 보더
focus:outline-none                   - 포커스 아웃라인 제거
```

**Primary 버튼**
```
rounded-full                         - 완전 라운드
bg-neutral-50                        - 배경
px-5 py-2.5                          - 패딩
text-xs                              - 텍스트 크기
font-semibold                        - 폰트 굵기
text-neutral-950                     - 텍스트 컬러
hover:bg-neutral-200                - 호버 배경
transition-colors                    - 컬러 전환
```

**에러 메시지**
```
text-[11px]                         - 텍스트 크기
text-red-400                        - 텍스트 컬러
```

**패턴 결과 카드**
```
mt-6                                - 상단 마진
inline-block                        - 인라인 블록
rounded-xl                          - 큰 라운드
border border-neutral-700/50        - 반투명 보더
bg-neutral-950/80                  - 반투명 배경
backdrop-blur                       - 블러 효과
p-4                                 - 패딩
text-sm                             - 텍스트 크기
```

**패턴 결과 텍스트**
```
text-neutral-300                    - 주요 텍스트
font-semibold text-neutral-100      - 강조 텍스트
text-xs text-neutral-400            - 보조 텍스트
mt-1                                - 상단 마진
```

### 6.3 Bridge 섹션

**섹션 컨테이너**
```
w-full                              - 전체 너비
bg-black                            - 배경
text-white                          - 텍스트 컬러
py-20                               - 세로 패딩
```

**내부 컨테이너**
```
max-w-6xl                           - 최대 너비
mx-auto                             - 중앙 정렬
px-6                                - 가로 패딩
```

**언어 토글 영역**
```
flex justify-center                  - 중앙 정렬
gap-4                               - 간격
mb-16                               - 하단 마진
```

**언어 토글 버튼**
```
px-4 py-2                           - 패딩
rounded-lg                          - 중간 라운드
font-medium                         - 폰트 굵기
transition                          - 전환 효과
```

**활성 상태**
```
bg-amber-500                        - 배경
text-black                          - 텍스트
```

**비활성 상태**
```
bg-gray-800                         - 배경
text-gray-400                       - 텍스트
hover:text-white                    - 호버 텍스트
```

**Bridge 아이템 컨테이너**
```
space-y-16                          - 아이템 간격
```

**Bridge 아이템**
```
border-l-2 border-amber-500         - 왼쪽 보더
pl-8                                - 왼쪽 패딩
```

**Kicker**
```
text-sm                             - 텍스트 크기
text-amber-500                      - 텍스트 컬러
font-medium                         - 폰트 굵기
mb-2                                - 하단 마진
```

**타이틀 (h3)**
```
text-3xl                           - 텍스트 크기
font-bold                          - 폰트 굵기
mb-4                               - 하단 마진
text-white                         - 텍스트 컬러
```

**본문 (p)**
```
text-lg                            - 텍스트 크기
text-gray-300                      - 텍스트 컬러
mb-6                               - 하단 마진
leading-relaxed                     - 행간
```

**Bullet 리스트**
```
space-y-2                          - 아이템 간격
```

**Bullet 아이템**
```
flex items-start                    - Flex 레이아웃, 상단 정렬
gap-3                              - 간격
text-gray-400                      - 텍스트 컬러
```

**Bullet 마커**
```
text-amber-500                     - 컬러
mt-1                               - 상단 마진
```

### 6.4 Pill 배지

**컨테이너**
```
bg-[#262626]/50                     - 반투명 배경
transform-gpu                       - GPU 가속
font-medium                         - 폰트 굵기
text-foreground/50                  - 텍스트 컬러 (50% 투명도)
backdrop-blur-xs                    - 최소 블러
font-mono                           - Mono 폰트
text-sm                             - 텍스트 크기
inline-flex                         - 인라인 Flex
items-center                        - 중앙 정렬
justify-center                      - 중앙 정렬
px-3                                - 가로 패딩
h-8                                 - 높이 고정
border border-border                - 보더
clip-path: polygon(...)             - 커스텀 모양
```

**내부 아이콘**
```
inline-block                        - 인라인 블록
size-2.5                            - 크기 10px × 10px
rounded-full                        - 완전 라운드
bg-primary                          - 배경
mr-2                                - 오른쪽 마진
shadow-glow shadow-primary/50        - 글로우 효과
```

**보더 라인 (4개)**
```
absolute                            - 절대 위치
w-[var(--h)]                        - 너비 (변수)
h-[2px]                            - 높이 2px
bg-border                          - 배경 컬러
```

**위치 및 회전**
```
top-[var(--hh)]                     - 상단 위치
left-[var(--hh)] / right-[var(--hh)] - 좌우 위치
-rotate-45 / rotate-45             - 회전
origin-top                         - 회전 기준점
translate-x-1/2 / -translate-x-1/2  - 이동
```

### 6.5 모바일 메뉴

**트리거 버튼**
```
group                               - 그룹 클래스
lg:hidden                           - 데스크톱에서 숨김
p-2                                 - 패딩
text-foreground                     - 텍스트 컬러
transition-colors                   - 컬러 전환
```

**오버레이**
```
fixed                               - 고정 위치
z-30                                - z-index 30
inset-0                             - 전체 영역
bg-black/50                         - 반투명 배경
backdrop-blur-sm                    - 블러 효과
```

**메뉴 컨테이너**
```
fixed                               - 고정 위치
top-0 left-0                        - 위치
w-full                              - 전체 너비
z-40                                - z-index 40
py-28 md:py-40                      - 반응형 세로 패딩
```

**네비게이션**
```
flex flex-col                        - 세로 Flex 레이아웃
space-y-6                           - 아이템 간격
container                           - 컨테이너 클래스
mx-auto                             - 중앙 정렬
```

**메뉴 링크**
```
text-xl                            - 텍스트 크기
font-mono                           - Mono 폰트
uppercase                           - 대문자
text-foreground/60                  - 텍스트 컬러 (60% 투명도)
transition-colors                   - 컬러 전환
ease-out                            - 이징
duration-150                        - 지속 시간
hover:text-foreground/100           - 호버 텍스트
py-2                                - 세로 패딩
```

---

## 7. 레이아웃 시스템

### 7.1 컨테이너

**기본 컨테이너**
```
max-w-6xl (1152px)                  - 최대 너비
mx-auto                             - 중앙 정렬
```

**컨테이너 패딩 (CSS 변수)**
```
모바일: padding-inline: 1rem (16px)
태블릿 (≥768px): padding-inline: 2rem (32px)
데스크톱 (≥1280px): padding-inline: 3rem (48px)
```

**사용 예시**
```
Hero: max-w-6xl mx-auto px-4
Bridge: max-w-6xl mx-auto px-6
```

### 7.2 Flex 레이아웃

**기본 Flex**
```
flex                                - Flex 레이아웃
flex-col                            - 세로 방향
flex-row                            - 가로 방향
flex-wrap                           - 줄바꿈
```

**정렬**
```
items-center                        - 세로 중앙 정렬
items-start                         - 세로 상단 정렬
justify-center                      - 가로 중앙 정렬
justify-between                     - 가로 양쪽 정렬
```

**사용 예시**
```
Hero 메인: flex flex-col h-svh justify-between
헤더: flex items-center justify-between
입력 필드 그룹: flex flex-wrap gap-2 justify-center
```

### 7.3 위치 (Position)

```
relative                            - 상대 위치
absolute                            - 절대 위치
fixed                               - 고정 위치
sticky                              - 고정 위치 (스크롤 시)
```

**z-index 계층**
```
z-10                                - 콘텐츠 레이어
z-30                                - 헤더 레이어
z-40                                - 모바일 메뉴 레이어
z-50                                - 최상위 레이어
```

### 7.4 너비 & 높이

**너비**
```
w-full                              - 전체 너비
w-20                                - 고정 너비 80px
min-w-[100px]                       - 최소 너비
max-w-6xl                           - 최대 너비
max-w-2xl                           - 최대 너비
max-w-[520px]                       - 커스텀 최대 너비
```

**높이**
```
h-svh                               - 전체 화면 높이
h-8                                 - 고정 높이 32px
h-8 w-8                             - 정사각형 32px × 32px
```

---

## 8. 애니메이션 & 전환

### 8.1 CSS 전환 (CSS Transitions)

**컬러 전환**
```
transition-colors                   - 컬러 전환
duration-150                        - 지속 시간 150ms
ease-out                            - 이징 함수
```

**사용 예시**
```
버튼: transition-colors
언어 토글: transition-colors
모바일 메뉴 링크: transition-colors ease-out duration-150
```

### 8.2 Framer Motion 애니메이션

**페이드 인/아웃**
```javascript
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
exit={{ opacity: 0 }}
```

**스케일 애니메이션**
```javascript
initial={{ opacity: 0, scale: 0.95 }}
animate={{ opacity: 1, scale: 1 }}
exit={{ opacity: 0, scale: 0.95 }}
```

**사용 예시**
```
에러 메시지: 페이드 인/아웃
패턴 결과 카드: 스케일 애니메이션
```

**AnimatePresence**
```javascript
<AnimatePresence>
  {condition && (
    <motion.div>...</motion.div>
  )}
</AnimatePresence>
```

### 8.3 호버 효과

**버튼 호버**
```
hover:bg-neutral-200                - 배경 변화
hover:text-white                    - 텍스트 변화
hover:text-neutral-100             - 텍스트 변화
hover:text-foreground/100           - 텍스트 변화
```

**인터랙티브 요소**
```javascript
onMouseEnter={() => setHovering(true)}
onMouseLeave={() => setHovering(false)}
```

---

## 9. 상태 스타일

### 9.1 포커스 상태 (Focus)

**입력 필드 포커스**
```
focus:border-neutral-50             - 보더 컬러 변화
focus:outline-none                  - 아웃라인 제거
```

**버튼 포커스**
```
focus-visible:ring-2                - 포커스 링
focus-visible:ring-ring              - 링 컬러
focus-visible:outline-none          - 아웃라인 제거
```

### 9.2 호버 상태 (Hover)

**버튼 호버**
```
hover:bg-neutral-200               - 배경 변화
hover:text-white                    - 텍스트 변화
hover:text-neutral-100             - 텍스트 변화
hover:text-foreground/100           - 텍스트 변화
```

**링크 호버**
```
hover:text-foreground/100           - 텍스트 변화
hover:text-primary/80               - 텍스트 변화
```

### 9.3 활성 상태 (Active)

**언어 토글 활성**
```
bg-neutral-50 text-neutral-950     - Hero 섹션
bg-amber-500 text-black             - Bridge 섹션
```

**언어 토글 비활성**
```
text-neutral-400                    - Hero 섹션
bg-gray-800 text-gray-400           - Bridge 섹션
```

### 9.4 비활성 상태 (Disabled)

```
disabled:pointer-events-none       - 포인터 이벤트 비활성화
disabled:opacity-50                 - 투명도 50%
disabled:cursor-not-allowed         - 커서 변경
```

---

## 10. 반응형 규칙

### 10.1 브레이크포인트

```
sm: 640px                           - 작은 태블릿
md: 768px                           - 태블릿
lg: 1024px                          - 작은 데스크톱
xl: 1280px                          - 데스크톱
```

### 10.2 반응형 타이포그래피

**Hero 타이틀**
```
text-4xl                            - 모바일 (36px)
sm:text-5xl                         - 태블릿 (48px)
md:text-6xl                         - 데스크톱 (60px)
```

**Hero 서브카피**
```
text-sm                              - 모바일 (14px)
sm:text-base                         - 태블릿 (16px)
```

### 10.3 반응형 레이아웃

**헤더**
```
px-4                                - 모바일 패딩
```

**Bridge 섹션**
```
px-6                                - 태블릿/데스크톱 패딩
```

**모바일 메뉴**
```
py-28                                - 모바일 패딩
md:py-40                             - 데스크톱 패딩
```

**로고**
```
w-[100px]                            - 모바일 너비
md:w-[120px]                         - 데스크톱 너비
```

### 10.4 반응형 표시/숨김

```
max-lg:hidden                        - 데스크톱에서 숨김
lg:hidden                            - 데스크톱에서 숨김
hidden sm:block                      - 모바일에서 숨김, 태블릿에서 표시
```

---

## 11. 특수 컴포넌트 스타일

### 11.1 WebGL 배경

**컨테이너**
```
position: fixed                      - 고정 위치
top: 0                              - 상단
left: 0                             - 왼쪽
width: 100%                         - 전체 너비
height: 100svh                      - 전체 화면 높이
z-index: -1                         - 배경 레이어
```

### 11.2 커스텀 유틸리티

**transform-gpu**
```
transform-gpu                       - GPU 가속 (Pill 배지)
```

**text-balance**
```
text-balance                        - 균형 텍스트 정렬
```

---

## 12. 스타일 규칙 체크리스트

### 새 컴포넌트 추가 시

- [ ] 컬러 팔레트 준수 확인
- [ ] 폰트 패밀리 및 크기 규칙 준수
- [ ] 간격 시스템 준수 (4px 기준)
- [ ] 보더 및 라운드 규칙 준수
- [ ] 반응형 대응 확인
- [ ] 접근성 (대비 비율, 포커스 상태)
- [ ] 애니메이션 성능 확인
- [ ] 상태 스타일 (hover, focus, active) 정의

### Bridge 섹션 디자인 시

- [ ] 배경 컬러 변형 계획 수립
- [ ] 텍스트 대비 비율 확인 (4.5:1 이상)
- [ ] 보더 스타일 일관성 (border-l-2 border-amber-500)
- [ ] 섹션 간 전환 자연스러움
- [ ] 전체적인 시각적 리듬

---

## 13. 금지 사항

### 절대 하지 말아야 할 것

1. ❌ 컬러 팔레트 외의 임의 컬러 사용
2. ❌ 일관성 없는 간격 사용 (4px 기준 위반)
3. ❌ 폰트 패밀리 혼용 (Sentient는 헤드라인만, Mono는 본문만)
4. ❌ 과도한 애니메이션/효과
5. ❌ 가독성을 해치는 저대비 조합
6. ❌ 브레이크포인트 무시한 고정 크기
7. ❌ 디자인 시스템 외의 폰트 사용
8. ❌ 임의의 보더 두께 사용 (1px, 2px만 허용)
9. ❌ 임의의 라운드 값 사용 (rounded-full, rounded-xl 등만 허용)
10. ❌ z-index 임의 사용 (정의된 계층만 사용)

---

## 14. 디자인 토큰 참조표

### Tailwind CSS → 실제 값

**배경**
- `bg-black` → `#000000`
- `bg-neutral-950` → `#0A0A0A`
- `bg-neutral-900` → `#171717`
- `bg-neutral-800` → `#262626`
- `bg-neutral-700` → `#404040`
- `bg-neutral-50` → `#FAFAFA`
- `bg-white` → `#FFFFFF`

**텍스트**
- `text-white` → `#FFFFFF`
- `text-neutral-50` → `#FAFAFA`
- `text-neutral-100` → `#F5F5F5`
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

**에러**
- `text-red-400` → `#F87171`

---

**문서 버전**: 1.0  
**최종 업데이트**: 2025-11-13  
**작성자**: 디자인팀

---

> **기억하세요**: 디자인은 알파이자 오메가입니다. 이 가이드의 모든 규칙은 절대 불변의 기준이며, 모든 디자인 결정의 근거가 됩니다. 이 가이드를 벗어나는 것은 절대 허용되지 않습니다.

