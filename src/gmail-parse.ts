// RFC 822 From 헤더 파서 — "Name <email>" 형태에서 name·email 추출.
//
// 순수 함수. Gmail API 의존 없음 — 어떤 메일 백엔드의 From 헤더 문자열에도 적용 가능.

/**
 * "Hong Gildong <hong@example.com>" → { name, email }
 */
export function parseFromHeader(
  raw?: string,
): { name?: string; email?: string } {
  if (!raw) return {};
  const match = raw.match(/^\s*(?:"?([^"<]+?)"?\s+)?<?([^<>\s]+@[^<>\s]+)>?\s*$/);
  if (!match) return { email: undefined, name: undefined };
  return { name: match[1]?.trim(), email: match[2]?.toLowerCase() };
}

export const __INTERNAL = { parseFromHeader };
