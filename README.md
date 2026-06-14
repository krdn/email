# @krdn/email

Email triage core — extracted from gons-dashboard.

부작용 없는 순수 로직과 타입만 담은 zero-dependency 패키지. LLM 호출·Gmail
fetch·DB·푸시 같은 I/O 는 소비자(대시보드)에 남는다.

## 포함

- `classifyDeterministic(input)` — 결정적 1차 reply-needed 분류기 (한/영 마감·질문 키워드). LLM 호출 전 명백한 케이스를 걸러 비용·환각 절감.
- `isMailingList(signals, snippet)` — 메일링 리스트·자동발송 1차 컷 (List-Unsubscribe/List-ID/Precedence/noreply+unsubscribe).
- `parseFromHeader(raw)` — RFC822 `"Name <email>"` 파서.
- 공유 타입: `Severity`, `ClassifiedBy`, `ThreadInput`, `ClassificationResult`, `Category`, `ImportantImportance`, `ImportantInput`, `ImportantClassification`, `MailingListSignals`.
- 버전 상수: `DETERMINISTIC_VERSION`.

## 사용

```ts
import {
  classifyDeterministic,
  isMailingList,
  parseFromHeader,
  type ThreadInput,
  type MailingListSignals,
} from "@krdn/email";
```

배럴(barrel) 단일 진입점. 서브패스 export 없음.

## 빌드

```bash
pnpm install
pnpm typecheck
pnpm test
pnpm build   # dist/ 생성 (github-pin 설치를 위해 커밋됨)
```

## 릴리스

`package.json` version 을 올리고 `pnpm build` 후 `dist/` 커밋 →
`git tag vX.Y.Z && git push --tags`. 소비자는 `github:krdn/email#vX.Y.Z` 로 핀.
