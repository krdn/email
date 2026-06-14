// @krdn/email — barrel (단일 진입점).
//
// email 분류 코어: 결정적 reply-needed 분류기, 메일링 리스트 필터,
// RFC822 From 헤더 파서, 공유 타입. 런타임 의존성 0.

export {
  classifyDeterministic,
  DETERMINISTIC_VERSION,
  __INTERNAL as DETERMINISTIC_INTERNAL,
} from "./deterministic-classifier";

export { isMailingList } from "./unsubscribe-filter";

export {
  parseFromHeader,
  __INTERNAL as GMAIL_PARSE_INTERNAL,
} from "./gmail-parse";

export type {
  Severity,
  ClassifiedBy,
  ThreadInput,
  ClassificationResult,
  Category,
  ImportantImportance,
  ImportantInput,
  ImportantClassification,
  MailingListSignals,
} from "./types";
