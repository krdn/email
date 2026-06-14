# CONTEXT — @krdn/email

## 무엇 / 왜

gons-dashboard 의 email triage 도메인에서 **부작용 없는 순수 로직 + 타입**만
별도 레포로 추출. @krdn/saju · @krdn/llm-gateway · @krdn/tickerlens 와 동일한
github-pin 분리 패턴.

추출 ROI(단일 소비자 기준): cross-repo 재사용보다 (1) 테스트 강제 (2) 깨끗한
도메인 경계 (3) Next.js `server-only` 제약 제거. 그래서 기존 테스트를 함께 이식.

## 경계 — 무엇이 안 들어왔나

대시보드에 **남는** 것:
- LLM 글루 (SYSTEM_PROMPT, Zod 스키마, classify-thread/important orchestrator,
  LLM_CLASSIFIER_VERSION). 프롬프트는 변동성이 커서 패키지로 빼면 태그-핀 의식을
  매번 치름. all-in/all-out 중 변동성이 all-out 을 가리킴.
- Gmail fetch, DB upsert, web-push, Server Action, RSC.
- `extractMailingListSignals` — Gmail API shape(GmailHeader)에 결합되므로 잔류.
  이 패키지는 그 산출물 타입 `MailingListSignals` 와 순수 판정 `isMailingList` 만.

## 불변식

- **zero runtime dependency.** `dependencies: {}`. zod 조차 없음.
- 배럴 단일 진입점. 서브패스 export 금지.
- 로직은 대시보드 원본과 byte-identical (server-only import 제거 + 타입 경로만 변경).
  회귀 시 dashboard 의 동명 테스트와 이 패키지 테스트가 동시에 깨져야 정상.

## 소비자

현재 `krdn/gons-dashboard` (apps/dashboard) 1개.
