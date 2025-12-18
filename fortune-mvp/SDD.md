## 한줄운세 MVP SDD

> 이 문서는 한줄운세 MVP를 위한 SDD(Solution Design Document) 요약본입니다.  
> 실제 구현은 이 문서를 기준으로 진행되며, Phase 2 이후 확장 기능은 제외합니다.

### 1. 프로젝트 개요

- **핵심 기능 (MVP Only)**
  - 생년월일시 입력
  - AI가 생성한 한 줄 운세 표시
  - 픽셀 폰트 UI
  - 로컬 저장 (브라우저 LocalStorage)

- **제외 기능 (Phase 2 이후)**
  - 알림 기능
  - 히스토리 조회
  - 설정 화면
  - 운세 카테고리
  - 공유 기능

### 2. 기술 스택

- **Framework**: React 18 + TypeScript
- **Build**: Vite
- **Styling**: Tailwind CSS
- **State**: React `useState` (Zustand 제외)
- **Storage**: LocalStorage (IndexedDB 제외)
- **AI**: Anthropic Claude API (Sonnet 4)
- **Deployment**: Vercel (향후)

### 3. 프로젝트 구조

```text
fortune-mvp/
├── src/
│   ├── App.tsx                 # 메인 앱
│   ├── main.tsx                # 엔트리 포인트
│   ├── components/
│   │   ├── OnboardingForm.tsx  # 프로필 입력 폼
│   │   ├── FortuneCard.tsx     # 운세 카드
│   │   └── PixelText.tsx       # 픽셀 폰트 텍스트
│   ├── services/
│   │   ├── fortuneService.ts   # Claude API 호출
│   │   └── storageService.ts   # LocalStorage 관리
│   ├── types/
│   │   └── index.ts            # TypeScript 타입
│   └── styles/
│       └── index.css           # Tailwind + 커스텀 CSS
├── public/
│   └── fonts/
│       └── Galmuri11.woff2     # 픽셀 폰트 (수동 추가)
├── .env                        # API 키 (로컬용)
├── .env.example                # 예시 환경변수 파일
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── tailwind.config.js
└── postcss.config.js
```

### 4. 데이터 모델

```ts
// src/types/index.ts

// 사용자 프로필
export interface UserProfile {
  birthDate: {
    year: number;
    month: number;
    day: number;
  };
  birthTime?: {
    hour: number;
    minute: number;
  };
  gender: 'male' | 'female';
}

// 운세
export interface Fortune {
  text: string;
  date: string;        // YYYY-MM-DD
  createdAt: number;   // timestamp
}

// API 응답
export interface FortuneResponse {
  success: boolean;
  fortune?: Fortune;
  error?: string;
}
```

```ts
// src/services/storageService.ts
const STORAGE_KEYS = {
  USER_PROFILE: 'fortune_user_profile',
  TODAY_FORTUNE: 'fortune_today'
} as const;
```

### 5. 주요 컴포넌트 개요

- **App.tsx**
  - 초기 로드 시 LocalStorage 에서 `UserProfile`, 오늘 운세 조회
  - 프로필 없으면 온보딩 폼 표시
  - 프로필 있으면 운세 카드 표시
  - 프로필 제출 시 저장 및 Claude API 호출로 운세 생성

- **OnboardingForm.tsx**
  - 생년월일, 출생 시간(선택), 성별 입력
  - 최소/최대값을 이용한 1차 검증 (1900년 이후, 미래 날짜 방지 등은 TODO)
  - 픽셀 스타일 UI

- **FortuneCard.tsx**
  - 로딩 상태, 에러 상태, 정상 상태 구분 렌더링
  - 운세 텍스트, 날짜, “운세 다시 받기” 버튼 제공

- **PixelText.tsx**
  - `font-pixel` 클래스를 자동으로 부여하는 래퍼 컴포넌트

### 6. 서비스 레이어

- **fortuneService.ts**
  - Anthropic Claude Sonnet 4 호출
  - `UserProfile` 기반 프롬프트 생성
  - 응답 본문에서 운세 텍스트 추출 후 40자 이내로 제한
  - 오늘 날짜를 포함한 `Fortune` 객체 반환
  - MVP에서는 `dangerouslyAllowBrowser: true` 로 클라이언트 직접 호출

- **storageService.ts**
  - LocalStorage 에 `UserProfile`, `Fortune` JSON 저장/조회
  - 저장된 운세 날짜가 오늘이 아니면 자동 무효화
  - 데이터 초기화를 위한 `clear()` 제공

### 7. 스타일링

- Tailwind CSS 사용
- `font-pixel` 커스텀 폰트 패밀리 (`Galmuri11`)
- 전체 화면 검은 배경, 네온 그린 계열의 픽셀 UI
- 입력 필드/라디오 버튼 픽셀 스타일 커스텀

### 8. 설정 파일 요약

- **package.json**
  - `react`, `react-dom`, `@anthropic-ai/sdk`
  - devDependencies: `vite`, `@vitejs/plugin-react`, `typescript`, `tailwindcss`, `postcss`, `autoprefixer`

- **vite.config.ts**
  - React 플러그인 적용, 개발 서버 포트 3000

- **tsconfig.json**
  - `strict` 모드
  - `paths` 에 `@/*` → `./src/*`

- **.env.example**
  - `VITE_ANTHROPIC_API_KEY=your_api_key_here`

### 9. 개발 플로우

1. 타입 정의 (`src/types/index.ts`)
2. 서비스 레이어 (`src/services/*.ts`)
3. 하위 컴포넌트 (`src/components/*.tsx`)
4. 메인 앱 (`src/App.tsx`)
5. 스타일링 (`src/styles/index.css`)
6. 테스트 및 버그 수정

### 10. 테스트 시나리오 요약

- **기본 플로우**
  - 첫 방문 시 온보딩 폼 표시
  - 생년월일 입력 후 운세 생성
  - 운세 카드 표시 및 새로고침 시 LocalStorage 유지
  - “운세 다시 받기” 클릭 시 새 운세 생성

- **엣지 케이스**
  - API 키 없음 / API 호출 실패 시 에러 처리 및 재시도
  - 40자 초과 운세 자동 잘림
  - LocalStorage 저장 실패 시 `console.error` 로 로깅

### 11. 보안 및 주의사항

- MVP에서는 브라우저에서 직접 Claude API 호출 (`dangerouslyAllowBrowser: true`)
- 프로덕션에서는 반드시 서버리스 함수 또는 백엔드로 우회 필요
- LocalStorage 는 시크릿 모드에서 제한될 수 있음
- 픽셀 폰트는 `public/fonts/Galmuri11.woff2` 를 수동으로 추가해야 함

### 12. 이후 확장(Phase 2)

- Vercel Serverless Functions 로 API 키 보호
- React Native 포팅 (로직 재사용)
- 히스토리, 알림, 공유, 설정 등 부가 기능 추가


