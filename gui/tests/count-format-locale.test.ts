import { describe, expect, test } from "bun:test";
import { formatRequestCount, formatTokenCount } from "../src/provider-workspace/usage";

describe("count formatting locales", () => {
  test("zh renders the myriad scale through the shared formatter", () => {
    expect(formatRequestCount(9652000000, "zh")).toBe("96.5亿");
    expect(formatRequestCount(15000, "zh")).toBe("1.5万");
    expect(formatRequestCount(100000000, "zh")).toBe("1亿");
    expect(formatRequestCount(9999, "zh")).toBe("9999");
  });
  test("zh-TW keeps traditional glyphs and ko gains the shared scale", () => {
    expect(formatRequestCount(150000000, "zh-TW")).toBe("1.5億");
    expect(formatRequestCount(15000, "zh-TW")).toBe("1.5萬");
    expect(formatRequestCount(150000000, "ko")).toBe("1.5억");
  });
  test("western and German formats are unchanged", () => {
    expect(formatRequestCount(2500000000)).toBe("2.5B");
    expect(formatRequestCount(1500000, "de")).toBe("1,5 Mio.");
    expect(formatRequestCount(undefined)).toBe("\u2014");
  });
  test("formatTokenCount stays an alias for count quantities", () => {
    expect(formatTokenCount(15000, "zh")).toBe("1.5万");
  });
});
