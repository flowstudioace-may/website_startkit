# 나만의 MVP 스타터 템플릿

허들링 클럽 6회차 사이클 **"나만의 MVP 만들고 홍보하기"** 수업에서 쓰는 시작용 프로젝트예요.
Claude Code와 함께 이 폴더에서 내 서비스를 만들어요.

## 기술 스택

- Next.js (App Router, TypeScript) + Tailwind CSS
- 배포: Vercel
- 데이터베이스와 로그인(Supabase)은 필요한 주차에 연결해요.

## 실행하기

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:3000 을 열면 첫 화면이 보여요.

## 폴더 안내

| 위치 | 내용 |
|---|---|
| `CLAUDE.md` | Claude가 작업 전에 먼저 읽는 규칙. 아래쪽 "내 서비스" 칸을 채워 주세요. |
| `docs/` | 1주차 문서 4개 (시장조사, 인터뷰, 도메인 스토리, PRD) 양식 |
| `app/page.tsx` | 첫 화면 |
| `app/layout.tsx` | 모든 화면에 공통으로 들어가는 틀, 사이트 제목 |
| `app/globals.css` | 기본 색과 글꼴 |
| `public/` | 이미지 같은 파일을 두는 곳 |

## 주의

비밀 키(`.env.local`, API 키, 비밀번호)는 코드나 GitHub에 올리지 않아요. `.env*` 파일은 `.gitignore`로 제외돼 있어요.
