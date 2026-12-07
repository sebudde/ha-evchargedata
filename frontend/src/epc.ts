// Payment QR code for a SEPA credit transfer (EPC069-12, known in Germany as "GiroCode"):
// banking apps read the payee, IBAN, amount and reference from it.
/*! QR encoder: uqr (https://github.com/unjs/uqr), MIT License,
 * Copyright (c) Project Nayuki, Copyright (c) 2023 Anthony Fu */
import { encode } from "uqr";

export interface Payee {
  name: string;
  iban: string;
  bic?: string | null;
}

const cut = (text: string, max: number) => Array.from(text.trim()).slice(0, max).join("");

/** EPC069-12 payload, version 002 (BIC optional), UTF-8. Without an amount (the banking app
 * asks for it) when it is missing or below 0.01. */
export function epcPayload(payee: Payee, amount: number | null, reference: string): string {
  const cents = amount == null ? 0 : Math.round(amount * 100);
  return [
    "BCD",
    "002",
    "1", // UTF-8
    "SCT",
    (payee.bic ?? "").replace(/\s+/g, "").toUpperCase(),
    cut(payee.name, 70),
    payee.iban.replace(/\s+/g, "").toUpperCase(),
    cents >= 1 && cents <= 99_999_999_999 ? `EUR${(cents / 100).toFixed(2)}` : "",
    "", // purpose code
    "", // structured reference
    cut(reference, 140),
  ].join("\n");
}

/** The QR modules (true = dark), error correction M as EPC069-12 requires. */
export function epcMatrix(payload: string): boolean[][] {
  return encode(payload, { ecc: "M", boostEcc: false, border: 0, maxVersion: 13 }).data;
}

/** "DE89 3704 0044 0532 0130 00". */
export const formatIban = (iban: string) => iban.replace(/\s+/g, "").replace(/(.{4})(?=.)/g, "$1 ");

/** SVG path of the dark modules (one unit per module), drawn row by row in runs. */
export function qrPath(matrix: boolean[][]): string {
  const parts: string[] = [];
  matrix.forEach((row, y) => {
    for (let x = 0; x < row.length; ) {
      if (!row[x]) {
        x++;
        continue;
      }
      let end = x;
      while (end < row.length && row[end]) end++;
      parts.push(`M${x} ${y}h${end - x}v1h${x - end}z`);
      x = end;
    }
  });
  return parts.join("");
}
