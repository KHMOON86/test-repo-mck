# 일정 대시보드 (Schedule Dashboard)

Google 스프레드시트(공개 CSV)의 일정 데이터를 읽어 **일정 조회에 최적화된** 읽기 전용 대시보드입니다. [shadcn/ui](https://ui.shadcn.com) preset `b5DTcQPSmO` + Next.js App Router 기반입니다.

## 기능

- 오늘 일정 / 다음 7일 타임라인
- 아젠다(날짜별 목록) · 월간 달력 뷰
- 부서·완료 상태·키워드 필터
- 부서별 일정 수 차트
- 이벤트 상세 Sheet + 원본 스프레드시트 링크
- 일정별 **완료 체크** (이 브라우저 `localStorage`에 저장; 시트에는 자동 반영 안 됨)

## 시작하기

```bash
cd schedule-dashboard
cp .env.example .env.local
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 을 엽니다.

## 환경 변수

| 변수 | 설명 |
|------|------|
| `SCHEDULE_CSV_URL` | Google Sheets CSV export URL |
| `SCHEDULE_SHEET_URL` | 편집용 스프레드시트 URL (상세 패널 링크) |
| `SCHEDULE_REVALIDATE_SECONDS` | Next.js `fetch` revalidate 간격(초). 기본 `300` |
| `TODAY_OVERRIDE` | (선택) `YYYY-MM-DD` — UI에서 “오늘” 기준일 고정 |

시트는 **공개 CSV export 가능**해야 합니다. 비공개로 바꾸면 서버 fetch가 실패합니다.

## 스크립트

```bash
npm run dev        # 개발 서버
npm run build      # 프로덕션 빌드
npm run test       # CSV 파싱 단위 테스트 (Vitest)
npm run typecheck
```

## 프로젝트 구조

- `lib/sheets/` — CSV fetch 및 파싱
- `lib/schedule/` — 필터, 통계, 포맷
- `components/dashboard/` — 대시보드 UI

## 배포 (Vercel)

Vercel에 연결한 뒤 위 환경 변수를 프로젝트 설정에 추가하세요.