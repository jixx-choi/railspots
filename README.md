# RailSpot

RailSpot은 지도 기반 철도 사진 스팟 추천 앱입니다.

## 시작하기

1. Node.js를 설치합니다.
2. 프로젝트 루트에서 의존성을 설치합니다.

```bash
npm install
```

3. `.env.example`를 `.env`로 복사하고, 네이버 클라우드 콘솔에서 발급 받은 `NCP_CLIENT_ID`를 설정합니다.

```bash
copy .env.example .env
```

4. `.env`에 다음 값을 입력합니다.

```env
VITE_NAVER_MAP_CLIENT_ID=YOUR_NAVER_MAP_CLIENT_ID
```

5. 개발 서버를 실행합니다.

```bash
npm run dev
```

6. 브라우저에서 `http://localhost:5173`를 엽니다.

## 주요 구조

- `src/main.jsx`: React 진입점
- `src/App.jsx`: 앱 레이아웃
- `src/components/NaverMap.jsx`: 네이버 지도 로딩/렌더링
