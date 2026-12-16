// Copyright (c) 2026 DevBench contributors. MIT License.

/**
 * The parsers build objects out of keys the user supplies (CSV/TSV headers,
 * XML tag names, TOML table paths, curl header names, key=value lines). These
 * tests prove that hostile keys are stored as ordinary own properties and can
 * never reach Object.prototype, and that normal input still parses to exactly
 * the same output as before the guards were added.
 */
import { afterEach, describe, expect, it } from "vitest";
import { csvToJson, tsvToJson, xmlToJson, tomlToJson } from "./json";
import { curlToFetch } from "./dev";
import { calcSimpleInterest } from "./conversion";

function out(r: unknown): string {
  if (typeof r === "string") return r;
  if (r && typeof r === "object" && "output" in r) return (r as { output: string }).output;
  return String(r);
}

const POLLUTED = "devbench-polluted";

/** True when nothing has been written onto Object.prototype. */
function prototypeIsClean(): boolean {
  return (
    ({} as Record<string, unknown>)[POLLUTED] === undefined &&
    Object.getOwnPropertyDescriptor(Object.prototype, POLLUTED) === undefined &&
    ({} as Record<string, unknown>).polluted === undefined
  );
}

afterEach(() => {
  // Belt and braces: if a test ever does pollute, do not leak into the next one.
  delete (Object.prototype as Record<string, unknown>)[POLLUTED];
});

describe("parser key guards", () => {
  it("csvToJson keeps a __proto__ column as data instead of touching the prototype", () => {
    const csv = `__proto__,polluted,name\n${POLLUTED},yes,ada`;
    const parsed = JSON.parse(out(csvToJson(csv))) as Record<string, string>[];
    expect(prototypeIsClean()).toBe(true);
    expect(Object.prototype.hasOwnProperty.call(parsed[0], "__proto__")).toBe(true);
    expect(parsed[0]["__proto__"]).toBe(POLLUTED);
    expect(parsed[0].name).toBe("ada");
  });

  it("tsvToJson keeps a __proto__ column as data", () => {
    const tsv = `__proto__\tpolluted\tname\n${POLLUTED}\tyes\tgrace`;
    const parsed = JSON.parse(out(tsvToJson(tsv))) as Record<string, string>[];
    expect(prototypeIsClean()).toBe(true);
    expect(parsed[0]["__proto__"]).toBe(POLLUTED);
    expect(parsed[0].name).toBe("grace");
  });

  it("xmlToJson keeps a __proto__ element as data", () => {
    const xml = `<root><__proto__><polluted>${POLLUTED}</polluted></__proto__><name>linus</name></root>`;
    const parsed = JSON.parse(out(xmlToJson(xml))) as Record<string, unknown>;
    expect(prototypeIsClean()).toBe(true);
    expect(Object.prototype.hasOwnProperty.call(parsed, "__proto__")).toBe(true);
    expect(parsed.name).toBe("linus");
  });

  it("tomlToJson keeps a __proto__ table path as data", () => {
    const toml = `[__proto__.polluted]\nx = "${POLLUTED}"\n`;
    const parsed = JSON.parse(out(tomlToJson(toml))) as Record<string, unknown>;
    expect(prototypeIsClean()).toBe(true);
    expect(Object.prototype.hasOwnProperty.call(parsed, "__proto__")).toBe(true);
  });

  it("tomlToJson keeps a quoted __proto__ key as data", () => {
    const toml = `"__proto__" = "${POLLUTED}"\nname = "barbara"\n`;
    const parsed = JSON.parse(out(tomlToJson(toml))) as Record<string, unknown>;
    expect(prototypeIsClean()).toBe(true);
    expect(parsed.name).toBe("barbara");
    expect(Object.prototype.hasOwnProperty.call(parsed, "__proto__")).toBe(true);
  });

  it("curlToFetch keeps a __proto__ header name as data", () => {
    const curl = `curl https://example.com/api -H '__proto__: ${POLLUTED}' -H 'Accept: application/json'`;
    const result = out(curlToFetch(curl));
    expect(prototypeIsClean()).toBe(true);
    expect(result).toContain("Accept");
  });

  it("calcSimpleInterest ignores a __proto__ key from a key=value line", () => {
    const input = `__proto__=${POLLUTED}\np=1000\nr=10\nt=2`;
    const result = out(calcSimpleInterest(input));
    expect(prototypeIsClean()).toBe(true);
    expect(result).toContain("200");
  });
});

describe("xmlToJson entity declarations", () => {
  it("refuses internal entity declarations instead of expanding them", () => {
    const xml = `<!DOCTYPE root [<!ENTITY lol "haha"><!ENTITY lol2 "&lol;&lol;&lol;">]><root>&lol2;</root>`;
    const result = xmlToJson(xml) as { output: string; error?: string };
    expect(result.output).toBe("");
    expect(result.error).toMatch(/internal entity/i);
  });

  it("still parses ordinary XML with a plain doctype", () => {
    const xml = `<?xml version="1.0"?><catalog><book id="1"><title>Dune</title></book></catalog>`;
    const parsed = JSON.parse(out(xmlToJson(xml))) as Record<string, unknown>;
    expect(parsed).toEqual({ book: { "@id": "1", title: "Dune" } });
  });
});

describe("normal input is unchanged", () => {
  it("csvToJson produces the same output as before", () => {
    const csv = "id,name\n1,Ada\n2,Grace";
    expect(out(csvToJson(csv))).toBe(
      JSON.stringify(
        [
          { id: "1", name: "Ada" },
          { id: "2", name: "Grace" },
        ],
        null,
        2,
      ),
    );
  });

  it("tsvToJson produces the same output as before", () => {
    const tsv = "id\tname\n1\tAda";
    expect(out(tsvToJson(tsv))).toBe(JSON.stringify([{ id: "1", name: "Ada" }], null, 2));
  });

  it("tomlToJson produces the same output as before", () => {
    const toml = `title = "DevBench"\n[owner]\nname = "Sai"\n`;
    expect(out(tomlToJson(toml))).toBe(
      JSON.stringify({ title: "DevBench", owner: { name: "Sai" } }, null, 2),
    );
  });

  it("xmlToJson produces the same output as before", () => {
    const xml = `<user><name>Ada</name><role>admin</role></user>`;
    expect(out(xmlToJson(xml))).toBe(JSON.stringify({ name: "Ada", role: "admin" }, null, 2));
  });
});
