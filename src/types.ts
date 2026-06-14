// @krdn/email — 공유 타입.
//
// email 분류 코어가 입출력으로 쓰는 canonical 타입 집합. 소비자(대시보드 등)는
// 이 타입을 단일 출처로 재export 한다.

export type Severity = "high" | "med" | "low";
export type ClassifiedBy = "deterministic" | "llm-haiku";

/**
 * 분류기 입력 — 단일 스레드의 마지막 메시지 메타데이터.
 * deterministic 분류기와 llm 분류기 둘 다 이 형태를 받는다.
 */
export interface ThreadInput {
  threadId: string;
  /** 메시지 헤더 From의 이메일 부분 (소문자 정규화). */
  lastSenderEmail: string;
  lastSenderName?: string;
  subject: string;
  /** Gmail snippet — 본문의 처음 200자 정도. */
  snippet: string;
  /** 메시지 받은 시각 (KST 변환은 호출자 책임). */
  receivedAt: Date;
  /** 사용자 본인 이메일 (allowlist의 첫 항목). */
  ownerEmail: string;
  /** 본인이 같은 스레드에 답장한 적이 있는지. polling 시 lastSender로 판단. */
  lastSenderIsOwner: boolean;
}

/**
 * 분류 결과 — 소비자가 reply_needed 행 등으로 변환.
 * null 반환은 "답장 불필요"를 의미.
 */
export interface ClassificationResult {
  severity: Severity;
  /** UI 뱃지로 표시될 1줄 사유. */
  reason: string;
  classifiedBy: ClassifiedBy;
}

/* ─────────────────────────────────────────────────────────────────────
 * 중요 이메일 분류 (별개 분류 차원, reply_needed와 독립)
 * ───────────────────────────────────────────────────────────────────── */

/** 4종 카테고리. "none"은 분류 결과의 일종이지만 저장 X. */
export type Category = "money" | "security" | "schedule" | "notice";

/** "low"는 노이즈로 간주, 저장 X. high·med만. */
export type ImportantImportance = "high" | "med";

export interface ImportantInput {
  subject: string;
  fromName: string | null;
  fromEmail: string;
  /** Gmail snippet ≤ 200자. */
  snippet: string;
  /** "2026-05-09 14:30 KST" 형태. */
  receivedAtKst: string;
}

export interface ImportantClassification {
  category: Category;
  importance: ImportantImportance;
  /** 1~3줄, 최대 200자, KST 한국어. */
  summary: string;
  /** 분류 단서 — 디버깅·eval용. */
  rationale: string;
  classifiedBy: "llm-haiku";
  /** 분류기 버전 — 소비자가 classifier_version 컬럼에 저장. */
  classifierVersion: string;
}

/* ─────────────────────────────────────────────────────────────────────
 * 메일링 리스트 신호 (unsubscribe-filter 입력)
 * ───────────────────────────────────────────────────────────────────── */

/**
 * Gmail 헤더에서 추출한 메일링 리스트·자동발송 신호.
 * 헤더 추출 함수(extractMailingListSignals)는 Gmail API shape 에 결합되므로
 * 소비자에 남고, 이 패키지는 순수 판정 함수 isMailingList 만 제공한다.
 */
export interface MailingListSignals {
  hasListUnsubscribe: boolean;
  hasListId: boolean;
  precedence: string | null;
  fromHeader: string | null;
}
