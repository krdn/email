// src/deterministic-classifier.ts
var DETERMINISTIC_VERSION = "v1.0-deterministic";
var HIGH_PATTERNS = [
  { pattern: /\bdeadline\b/i, reason: "\uB9C8\uAC10 \uC784\uBC15" },
  { pattern: /\b(asap|urgent|immediately)\b/i, reason: "\uAE34\uAE09 \uC694\uCCAD" },
  { pattern: /\bby\s+(eod|tomorrow|today|monday|tuesday|wednesday|thursday|friday|noon)\b/i, reason: "\uB9C8\uAC10 \uC784\uBC15" },
  { pattern: /(긴급|급함|급해|빨리)/, reason: "\uAE34\uAE09 \uC694\uCCAD" },
  { pattern: /(오늘 내|오늘까지|내일까지|이번주까지|마감|기한|EOD)/i, reason: "\uB9C8\uAC10 \uC784\uBC15" },
  { pattern: /(부탁드립니다|회신 부탁|회신 부탁드립니다|답변 부탁)/, reason: "\uD68C\uC2E0 \uC694\uCCAD" }
];
var MED_PATTERNS = [
  { pattern: /\?$/, reason: "\uC9C8\uBB38 \uD3EC\uD568" },
  // subject 또는 snippet 끝의 ?
  { pattern: /\?(\s|$)/, reason: "\uC9C8\uBB38 \uD3EC\uD568" },
  // 본문 중간의 ?
  { pattern: /(어떻게|언제|왜|어디|무엇|뭐|누가|얼마)/, reason: "\uC9C8\uBB38 \uD3EC\uD568" },
  { pattern: /(가능하신가요|가능할까요|어떠세요|어떨까요|괜찮으신가요)/, reason: "\uC9C8\uBB38 \uD3EC\uD568" },
  { pattern: /(부탁|요청|드립니다)/, reason: "\uC694\uCCAD \uD3EC\uD568" },
  { pattern: /\b(could you|can you|would you|please confirm|let me know|please review)\b/i, reason: "\uC694\uCCAD \uD3EC\uD568" }
];
function classifyDeterministic(input) {
  if (input.lastSenderIsOwner) return null;
  if (input.lastSenderEmail.toLowerCase() === input.ownerEmail.toLowerCase()) {
    return null;
  }
  const haystack = `${input.subject}
${input.snippet}`;
  for (const { pattern, reason } of HIGH_PATTERNS) {
    if (pattern.test(haystack)) {
      return { severity: "high", reason, classifiedBy: "deterministic" };
    }
  }
  for (const { pattern, reason } of MED_PATTERNS) {
    if (pattern.test(haystack)) {
      return { severity: "med", reason, classifiedBy: "deterministic" };
    }
  }
  return null;
}
var __INTERNAL = { HIGH_PATTERNS, MED_PATTERNS };

// src/unsubscribe-filter.ts
var NOREPLY_PATTERN = /\bno[-_.]?reply@/i;
var UNSUBSCRIBE_PATTERN = /\bunsubscribe\b/i;
var BULK_PRECEDENCE = /* @__PURE__ */ new Set(["bulk", "list", "junk"]);
function isMailingList(signals, snippet) {
  if (signals.hasListUnsubscribe) return true;
  if (signals.hasListId) return true;
  if (signals.precedence !== null && BULK_PRECEDENCE.has(signals.precedence)) {
    return true;
  }
  if (signals.fromHeader && NOREPLY_PATTERN.test(signals.fromHeader) && UNSUBSCRIBE_PATTERN.test(snippet)) {
    return true;
  }
  return false;
}

// src/gmail-parse.ts
function parseFromHeader(raw) {
  if (!raw) return {};
  const match = raw.match(/^\s*(?:"?([^"<]+?)"?\s+)?<?([^<>\s]+@[^<>\s]+)>?\s*$/);
  if (!match) return { email: void 0, name: void 0 };
  return { name: match[1]?.trim(), email: match[2]?.toLowerCase() };
}
var __INTERNAL2 = { parseFromHeader };
export {
  __INTERNAL as DETERMINISTIC_INTERNAL,
  DETERMINISTIC_VERSION,
  __INTERNAL2 as GMAIL_PARSE_INTERNAL,
  classifyDeterministic,
  isMailingList,
  parseFromHeader
};
//# sourceMappingURL=index.js.map