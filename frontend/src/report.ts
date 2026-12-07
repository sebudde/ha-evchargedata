// Monthly statement as a PDF: the reimbursement at a flat price per kWh (e.g. for an employer)
// or the recorded cost (e.g. for a landlord), one line per charging session.
import type { Session } from "./api";
import { epcMatrix, epcPayload, type Payee } from "./epc";
import { DASH, formatCost, formatTime } from "./format";
import { t, type Key, type Lang } from "./i18n";
import { PdfDoc, fit, textWidth } from "./pdf";

export type StatementKind = "reimbursement" | "cost";

export interface StatementInput {
  kind: StatementKind;
  month: string; // "YYYY-MM"
  sessions: Session[]; // finished sessions of the month (any order)
  vehicle: string | null; // vehicle name; null = all vehicles (a vehicle column instead)
  plates?: Record<string, string | null | undefined>; // vehicle id -> license plate
  vehicleId?: string | null; // the vehicle shown (its plate goes on the employer statement)
  holder?: string | null; // name shown on both statements
  payee?: Payee | null; // landlord's bank details: payment QR code on the cost statement
  price: number | null; // reimbursement per kWh (kind "reimbursement")
  currency: string;
  lang: Lang;
  locale: string;
  timeZone: string;
  now: number; // Unix seconds (creation date)
}

export interface StatementLine {
  start: number | null;
  end: number | null;
  vehicle: string | null;
  vehicleId: string | null;
  charger: string | null;
  kwh: number;
  price: number | null; // per kWh: the flat price, or the session's mean price
  amount: number | null;
  estimated: boolean;
}

export interface Statement {
  lines: StatementLine[];
  kwh: number;
  amount: number | null; // null: no line has an amount
  unpriced: number; // lines without an amount (cost statement only)
  estimated: boolean;
}

const startOf = (s: Session) => s.charge_start ?? s.plugged_at;

/** Lines and totals: sessions with energy, oldest first. The reimbursement is the energy at the
 * flat price; the cost total is the recorded cost, the same figure as the Statistics month row. */
export function statement(kind: StatementKind, sessions: Session[], price: number | null): Statement {
  const charged = sessions
    .filter((s) => s.energy_kwh > 0)
    .sort((a, b) => (startOf(a) ?? 0) - (startOf(b) ?? 0));
  const lines = charged.map((s): StatementLine => {
    const base = {
      start: startOf(s),
      end: s.charge_end ?? s.unplugged_at,
      vehicle: s.vehicle_name ?? null,
      vehicleId: s.vehicle_id,
      charger: s.charger_name ?? null,
      kwh: s.energy_kwh,
    };
    if (kind === "reimbursement") {
      return { ...base, price, amount: price == null ? null : s.energy_kwh * price, estimated: false };
    }
    return {
      ...base,
      price: s.cost == null ? null : s.cost / s.energy_kwh,
      amount: s.cost,
      estimated: s.cost != null && s.estimated,
    };
  });
  const kwh = lines.reduce((sum, l) => sum + l.kwh, 0);
  const priced = lines.filter((l) => l.amount != null);
  const amount =
    kind === "reimbursement"
      ? price == null ? null : kwh * price
      : priced.length ? priced.reduce((sum, l) => sum + l.amount!, 0) : null;
  return {
    lines,
    kwh,
    amount,
    unpriced: lines.length - priced.length,
    estimated: lines.some((l) => l.estimated),
  };
}

/** Reference of the transfer for a month: "Ladestrom November 2026". */
export function paymentReference(lang: Lang, month: string, locale: string): string {
  const name = new Date(`${month}-15T12:00:00Z`).toLocaleString(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  return t(lang, "pdf_payment_reference", { month: name });
}

const TITLES: Record<StatementKind, Key> = {
  reimbursement: "pdf_title_reimbursement",
  cost: "pdf_title_cost",
};

/** "Ladestrom-Erstattung-2026-11.pdf". */
export function statementFileName(kind: StatementKind, month: string, lang: Lang): string {
  return `${t(lang, TITLES[kind]).replace(/[\s/]+/g, "-")}-${month}.pdf`;
}

const MARGIN = 50;
const ROW = 17;
const SIZE = 9.5;
const BOTTOM = 70; // space kept for the footer

interface Column {
  label: Key;
  width: number; // 0: takes the space left
  align: "left" | "right";
  cell: (l: StatementLine, i: number) => string;
}

/** The statement as a PDF file. */
export function statementPdf(input: StatementInput): Uint8Array {
  const { kind, month, lang, locale, timeZone, currency } = input;
  const tr = (key: Key, vars?: Record<string, string>) => t(lang, key, vars);
  const data = statement(kind, input.sessions, input.price);
  const title = tr(TITLES[kind]);
  const monthName = new Date(`${month}-15T12:00:00Z`).toLocaleString(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const plain = (s: string) => s.replace(/[  ]/g, " ");
  const kwhText = (v: number) =>
    plain(v.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
  const money = (v: number | null) => formatCost(v, currency, locale);
  // Prices per kWh with two decimals, like the amounts.
  const rate = (v: number | null) => formatCost(v, currency, locale);
  const date = (ts: number, zone = timeZone) =>
    new Intl.DateTimeFormat(locale, { day: "2-digit", month: "2-digit", year: "numeric", timeZone: zone }).format(
      new Date(ts * 1000),
    );
  // Start and end alike: "02.11.2026 21:20".
  const dateTime = (ts: number | null) => (ts == null ? DASH : `${date(ts)} ${formatTime(ts, locale, timeZone)}`);

  // The employer statement names the car by its plate (the vehicle column: plate, else name).
  const plateOf = (vid: string | null | undefined) =>
    kind === "reimbursement" && vid ? input.plates?.[vid]?.trim() || null : null;
  const vehicleCell = (l: StatementLine) => plateOf(l.vehicleId) ?? l.vehicle ?? DASH;
  const columns: Column[] = [
    { label: "col_nr", width: 24, align: "right", cell: (_, i) => String(i + 1) },
    { label: "col_start", width: 92, align: "left", cell: (l) => dateTime(l.start) },
    { label: "col_end", width: input.vehicle == null ? 92 : 0, align: "left", cell: (l) => dateTime(l.end) },
    ...(input.vehicle == null
      ? [{ label: "col_vehicle" as Key, width: 0, align: "left" as const, cell: vehicleCell }]
      : []),
    { label: "col_kwh", width: 54, align: "right", cell: (l) => kwhText(l.kwh) },
    { label: "col_price", width: 64, align: "right", cell: (l) => rate(l.price) },
    {
      label: "col_amount",
      width: 68,
      align: "right",
      cell: (l) => (l.amount == null ? DASH : `${money(l.amount)}${l.estimated ? " *" : ""}`),
    },
  ];
  const doc = new PdfDoc(`${title} ${monthName}`);
  const contentWidth = doc.width - 2 * MARGIN;
  const fixed = columns.reduce((sum, c) => sum + c.width, 0);
  const flex = columns.filter((c) => !c.width).length;
  let x = MARGIN;
  const placed = columns.map((c) => {
    const width = c.width || (contentWidth - fixed) / flex;
    const at = { ...c, x, width };
    x += width;
    return at;
  });
  const cellX = (c: (typeof placed)[number]) => (c.align === "right" ? c.x + c.width - 4 : c.x + 4);
  const cellText = (c: (typeof placed)[number], text: string, font: "regular" | "bold" = "regular") =>
    c.align === "right" ? text : fit(text, c.width - 8, font, SIZE);

  // Header: title, month and what the statement covers.
  doc.addPage();
  doc.text(MARGIN, 72, title, { font: "bold", size: 18 });
  doc.text(MARGIN, 94, monthName, { size: 13, gray: 0.25 });
  const [year, mon] = month.split("-").map(Number);
  const first = Date.UTC(year, mon - 1, 1) / 1000;
  const last = Date.UTC(year, mon, 0, 12) / 1000;
  const chargers = [...new Set(data.lines.map((l) => l.charger).filter((c): c is string => !!c))];
  const holder = input.holder?.trim();
  const plate = input.vehicle == null ? null : plateOf(input.vehicleId);
  const meta: [Key, string][] = [
    ...(holder ? [["pdf_name", holder] as [Key, string]] : []),
    ["pdf_vehicle", input.vehicle ?? tr("all_vehicles")],
    ...(plate ? [["pdf_plate", plate] as [Key, string]] : []),
    ["pdf_charger", chargers.length ? chargers.join(", ") : DASH],
    ["pdf_period", `${date(first, "UTC")} – ${date(last, "UTC")}`],
    ...(kind === "reimbursement" ? [["pdf_rate", tr("pdf_rate_value", { price: rate(input.price) })] as [Key, string]] : []),
    ["pdf_created", date(input.now)],
  ];
  let y = 124;
  for (const [label, value] of meta) {
    doc.text(MARGIN, y, `${tr(label)}:`, { size: 10, gray: 0.4 });
    doc.text(MARGIN + 110, y, fit(value, contentWidth - 110, "regular", 10), { size: 10 });
    y += 15;
  }
  y += 14;

  const tableHead = () => {
    doc.box(MARGIN, y, contentWidth, ROW + 2, 0.92);
    for (const c of placed) {
      doc.text(cellX(c), y + 12.5, tr(c.label), { font: "bold", size: SIZE, align: c.align });
    }
    y += ROW + 2;
  };
  tableHead();
  if (!data.lines.length) {
    y += 14;
    doc.text(MARGIN + 4, y, tr("pdf_no_sessions"), { size: SIZE, gray: 0.4 });
  }
  data.lines.forEach((l, i) => {
    if (y + ROW > doc.height - BOTTOM) {
      doc.addPage();
      y = 60;
      tableHead();
    }
    for (const c of placed) {
      doc.text(cellX(c), y + 12, cellText(c, c.cell(l, i)), { size: SIZE, align: c.align });
    }
    y += ROW;
    doc.line(MARGIN, y, MARGIN + contentWidth, y, 0.3, 0.85);
  });

  // Totals, then what the figures mean.
  if (y + ROW + 60 > doc.height - BOTTOM) {
    doc.addPage();
    y = 60;
  }
  doc.line(MARGIN, y, MARGIN + contentWidth, y, 0.8, 0.2);
  const col = (label: Key) => placed.find((c) => c.label === label)!;
  const ty = y + 13;
  const totalLabel = tr("pdf_total");
  doc.text(MARGIN + 4, ty, totalLabel, { font: "bold", size: SIZE + 0.5 });
  const countX = MARGIN + 4 + textWidth(totalLabel, "bold", SIZE + 0.5) + 8;
  doc.text(countX, ty, `(${tr("sessions_n", { n: String(data.lines.length) })})`, { size: SIZE, gray: 0.3 });
  doc.text(cellX(col("col_kwh")), ty, kwhText(data.kwh), { font: "bold", size: SIZE + 0.5, align: "right" });
  // Rounded to the cent once, so the total and the payment QR code show the same amount.
  const total = data.amount == null ? null : Math.round(data.amount * 100) / 100;
  doc.text(cellX(col("col_amount")), ty, money(total), { font: "bold", size: SIZE + 0.5, align: "right" });
  y += ROW + 22;

  const notes: string[] = [tr(kind === "reimbursement" ? "pdf_note_reimbursement" : "pdf_note_cost")];
  if (data.unpriced) notes.push(tr("pdf_unpriced", { n: String(data.unpriced) }));
  if (data.estimated) notes.push(tr("estimated_note"));
  for (const note of notes) {
    for (const part of wrap(note, contentWidth, 8.5)) {
      doc.text(MARGIN, y, part, { size: 8.5, gray: 0.35 });
      y += 12;
    }
  }

  // Signature: on the right an empty signature field (signable in a PDF reader such as Adobe
  // Acrobat Reader) over the signature line. On the landlord statement with bank details, a small
  // payment QR code for the total in the bottom right corner, above the footer (SEPA: euros only);
  // the transfer itself is made from the panel, so the statement only carries it discreetly.
  const SIGN_H = 46;
  const SIGN_W = 220;
  const QR_SIZE = 42;
  const qrTop = doc.height - 54 - QR_SIZE;
  const payee = input.payee;
  const qr =
    kind === "cost" && payee?.iban && currency === "EUR" && total != null && total >= 0.01
      ? epcMatrix(epcPayload(payee, total, paymentReference(lang, month, locale)))
      : null;
  // The signature and the QR code share the last page; keep clear of the code's quiet zone.
  const limit = qr ? qrTop - 12 : doc.height - BOTTOM;
  if (y + 30 + SIGN_H + 14 > limit) {
    doc.addPage();
    y = 60;
  }
  y += 30;
  const signX = MARGIN + contentWidth - SIGN_W;
  doc.signatureField(signX, y, SIGN_W, SIGN_H, tr("pdf_signature"));
  y += SIGN_H;
  doc.line(signX, y, signX + SIGN_W, y, 0.5, 0.3);
  doc.text(signX, y + 11, tr("pdf_signature"), { size: 8.5, gray: 0.35 });
  if (qr) {
    const left = MARGIN + contentWidth - QR_SIZE;
    const m = QR_SIZE / qr.length;
    qr.forEach((row, r) => {
      // One box per run of dark modules; a hair of overlap so no seams show between them.
      for (let c = 0; c < row.length; ) {
        if (!row[c]) {
          c++;
          continue;
        }
        let end = c;
        while (end < row.length && row[end]) end++;
        doc.box(left + c * m, qrTop + r * m, (end - c) * m + 0.02, m + 0.02, 0);
        c = end;
      }
    });
  }

  // Footer on every page.
  const pages = doc.pageCount;
  for (let p = 0; p < pages; p++) {
    const fy = doc.height - 36;
    doc.line(MARGIN, fy - 12, MARGIN + contentWidth, fy - 12, 0.3, 0.8, p);
    doc.text(MARGIN, fy, `${title} · ${monthName}`, { size: 8, gray: 0.5 }, p);
    doc.text(MARGIN + contentWidth, fy, tr("pdf_page", { n: String(p + 1), total: String(pages) }), {
      size: 8,
      gray: 0.5,
      align: "right",
    }, p);
  }
  return doc.output();
}

/** Words of a text in lines of at most `width` points. */
function wrap(text: string, width: number, size: number): string[] {
  const lines: string[] = [];
  let current = "";
  for (const word of text.split(" ")) {
    const next = current ? `${current} ${word}` : word;
    if (current && textWidth(next, "regular", size) > width) {
      lines.push(current);
      current = word;
    } else current = next;
  }
  if (current) lines.push(current);
  return lines;
}
