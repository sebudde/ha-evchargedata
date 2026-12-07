import { describe, expect, it } from "vitest";
import { epcMatrix, epcPayload, formatIban, qrPath } from "../src/epc";

const payee = { name: "Max Vermieter", iban: "de89 3704 0044 0532 0130 00", bic: null };

describe("epc", () => {
  it("writes the EPC069-12 lines for a SEPA transfer", () => {
    expect(epcPayload(payee, 44.414, "Ladestrom November 2026").split("\n")).toEqual([
      "BCD",
      "002",
      "1",
      "SCT",
      "",
      "Max Vermieter",
      "DE89370400440532013000",
      "EUR44.41",
      "",
      "",
      "Ladestrom November 2026",
    ]);
  });

  it("keeps a BIC and leaves out an amount below one cent", () => {
    const lines = epcPayload({ ...payee, bic: "cobadeffxxx" }, 0.004, "x").split("\n");
    expect(lines[4]).toBe("COBADEFFXXX");
    expect(lines[7]).toBe("");
    expect(epcPayload(payee, null, "x").split("\n")[7]).toBe("");
  });

  it("cuts the name to 70 and the reference to 140 characters", () => {
    const lines = epcPayload({ ...payee, name: "Ä".repeat(80) }, 1, "x".repeat(200)).split("\n");
    expect(Array.from(lines[5])).toHaveLength(70);
    expect(lines[10]).toHaveLength(140);
  });

  it("encodes a square QR matrix within version 13", () => {
    const m = epcMatrix(epcPayload(payee, 44.41, "Ladestrom November 2026"));
    expect(m.length).toBe(m[0].length);
    expect(m.length).toBeLessThanOrEqual(17 + 4 * 13);
    expect(m.flat().some(Boolean)).toBe(true);
  });

  it("draws runs of dark modules as SVG path", () => {
    expect(qrPath([[true, true, false], [false, true, false]])).toBe("M0 0h2v1h-2zM1 1h1v1h-1z");
  });

  it("groups the IBAN in fours", () => {
    expect(formatIban("DE89370400440532013000")).toBe("DE89 3704 0044 0532 0130 00");
  });
});
