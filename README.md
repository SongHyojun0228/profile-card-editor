# 프로필 카드 에디터

Claude Code와 함께 만든 실시간 프로필 카드 편집 웹 애플리케이션

## 프로젝트 소개

이 프로젝트는 **Claude Code를 활용한 AI 페어 프로그래밍**으로 제작되었습니다.
처음 심플한 프로필 카드 컴포넌트 요청부터 시작하여, 실시간 편집 기능, 텍스트 기반 CSS 커스터마이징, 그리고 Vercel 배포까지 Claude와의 대화를 통해 단계적으로 발전시켰습니다.

## 배포 사이트

🌐 **Live Demo:** https://profile-card-editor-p2h5k4uvk-songhyojuns-projects.vercel.app

## 주요 기능

### 1. 실시간 프로필 정보 편집
- 이름, 역할, 이메일을 입력창에서 실시간으로 수정 가능
- 변경사항이 즉시 프로필 카드에 반영

### 2. 텍스트 기반 CSS 커스터마이징
자연어로 스타일을 변경할 수 있는 혁신적인 기능:
```
배경을 파란색으로
카드를 검정색으로
이름을 흰색으로
역할을 주황색으로
```

**지원 색상:**
- 한글: 빨간색, 파란색, 노란색, 초록색, 검정색, 흰색, 회색, 주황색, 보라색, 분홍색, 갈색, 하늘색
- 영어: red, blue, yellow, green, black, white, gray, orange, purple, pink, brown, skyblue
- HEX 코드: #FF5733 형식

**커스터마이징 가능 요소:**
- 전체 배경색
- 카드 배경색
- 프로필 원 배경색
- 프로필 원 텍스트 색상
- 이름 텍스트 색상
- 역할 텍스트 색상
- 이메일 텍스트 색상

## 사용 기술

### Frontend
- **HTML5** - 시맨틱 마크업
- **CSS3** - Tailwind CSS CDN을 통한 스타일링
- **JavaScript (ES6+)** - 바닐라 JS로 실시간 상호작용 구현
- **TypeScript** - 초기 React 컴포넌트 설계

### Deployment
- **Vercel** - 프로덕션 배포 플랫폼
- **Vercel CLI** - 자동화된 배포 파이프라인

### Development
- **Claude Code** - AI 페어 프로그래밍 도구
- **Git** - 버전 관리

## 개발 과정 (Claude Code와의 협업)

### 1단계: 기본 컴포넌트 생성
- React/TypeScript 기반의 심플한 프로필 카드 컴포넌트 제작
- Tailwind CSS를 활용한 스타일링

### 2단계: 웹 접근성 개선
- HTML 파일로 변환하여 브라우저에서 바로 실행 가능하도록 개선
- 로컬 HTTP 서버 설정

### 3단계: 실시간 편집 기능 추가
- 사용자가 이름, 역할, 이메일을 실시간으로 변경할 수 있는 입력 폼 구현
- Color Picker를 통한 CSS 커스터마이징 기능 추가

### 4단계: UX 혁신 - 텍스트 기반 CSS 편집
- Color Picker 방식에서 자연어 텍스트 입력 방식으로 전환
- 한글/영어/HEX 코드 모두 지원하는 파싱 로직 구현
- 변경 내역을 사용자에게 피드백으로 제공

### 5단계: 프로덕션 배포
- Vercel CLI를 통한 자동 배포
- 프로덕션 URL 생성 및 공유

## 로컬 실행 방법

```bash
# 저장소 클론
git clone [repository-url]

# 디렉토리 이동
cd Vibe_1

# 간단한 HTTP 서버 실행 (Python 3 필요)
python3 -m http.server 8000

# 브라우저에서 접속
# http://localhost:8000
```

## 프로젝트 구조

```
Vibe_1/
├── index.html          # 메인 애플리케이션 파일
├── ProfileCard.tsx     # 초기 React 컴포넌트 (레퍼런스)
├── package.json        # 프로젝트 메타데이터
└── README.md          # 프로젝트 문서
```

## 배운 점

이 프로젝트를 통해 **Claude Code를 활용한 효율적인 개발 프로세스**를 경험했습니다:
- AI와의 대화를 통한 요구사항 정제
- 단계적 기능 개선 및 반복 개발
- 자동화된 배포 파이프라인 구축
- 사용자 중심의 UX 개선 (Color Picker → 자연어 입력)

## 라이선스

MIT License

---

**Made with Claude Code** 🤖✨
