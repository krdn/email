import { describe, it, expect } from "vitest";
import { parseFromHeader } from "./gmail-parse";

describe("parseFromHeader", () => {
  it("'Name <email>' 형태에서 name·email 분리", () => {
    expect(parseFromHeader("Hong Gildong <hong@example.com>")).toEqual({
      name: "Hong Gildong",
      email: "hong@example.com",
    });
  });

  it("따옴표 감싼 이름 처리", () => {
    expect(parseFromHeader('"Alice Kim" <alice@acme.kr>')).toEqual({
      name: "Alice Kim",
      email: "alice@acme.kr",
    });
  });

  it("이름 없이 꺾쇠만 있는 경우", () => {
    const r = parseFromHeader("<bob@example.com>");
    expect(r.email).toBe("bob@example.com");
    expect(r.name).toBeUndefined();
  });

  it("이메일은 소문자로 정규화", () => {
    expect(parseFromHeader("Carol <CAROL@Example.COM>").email).toBe(
      "carol@example.com",
    );
  });

  it("undefined 입력 → 빈 객체", () => {
    expect(parseFromHeader(undefined)).toEqual({});
  });

  it("파싱 불가 문자열 → email·name 모두 undefined", () => {
    expect(parseFromHeader("not an email at all")).toEqual({
      email: undefined,
      name: undefined,
    });
  });
});
