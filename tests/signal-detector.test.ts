import { describe, expect, it } from "vitest";
import { analyzeMoodNote } from "@/lib/signal-detector";

describe("analyzeMoodNote",() => {
  it("detects red signal by crisis keywords",() => {
    const result = analyzeMoodNote(
      "Мені дуже погано є думки про самогубство"
    );
    expect(result.signal).toBe("red");
    expect(result.keywords.length).toBeGreaterThan(0);
    expect(result.recommendation).toContain("підтримку");
  });

  it("detects orange signal by stress keywords",() => {
    const result = analyzeMoodNote(
      "Сильний стрес через дедлайн, нервую "
    );
    expect(result.signal).toBe("orange");
    expect(result.keywords).toContain("стрес");
    expect(result.keywords).toContain("дедлайн");
  });

  it("detects green signal by positive keywords",() => {
    const result = analyzeMoodNote(
      "Сьогодні справився із завданням зробив частину курсової, стало краще"
    ); 
    expect(result.signal).toBe("green");
    expect(result.keywords).toContain("справився");
    expect(result.keywords).toContain("зробив");
  });
  it("returns neutral signal when no keywords are found",() => {
    const result = analyzeMoodNote("Звичайний день без особливих подій");
    expect(result.signal).toBe("neutral");
    expect(result.keywords).toEqual([]);
  });

  it("prioritizes red signal over orange and green",() => {
    const result = analyzeMoodNote(
      "Я справився, але маю думки про самогубство і дуже стльний стрес"
);
    expect(result.signal).toBe("red");
  });
});