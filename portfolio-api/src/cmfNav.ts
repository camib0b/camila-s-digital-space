/**
 * CMF daily mutual-fund NAV reader.
 *
 * The HTML table at fm.fm_bpr_dia.php currently returns a template error.
 * The same endpoint with out=excel returns a BIFF5 OLE workbook (stream "Book").
 * This parser is a small CFB + BIFF5 reader so the Worker does not need SheetJS.
 */

const CFB_MAGIC = [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1];
const ENDOFCHAIN = 0xfffffffe;
const FREESECT = 0xffffffff;

export interface CmfNavRow {
  date: string;
  run: string;
  series: string;
  valorCuota: number;
}

export interface SpreadsheetCell {
  row: number;
  column: number;
  text: string | null;
  number: number | null;
}

function readUint16(bytes: Uint8Array, offset: number): number {
  return bytes[offset]! | (bytes[offset + 1]! << 8);
}

function readUint32(bytes: Uint8Array, offset: number): number {
  return (
    (bytes[offset]! |
      (bytes[offset + 1]! << 8) |
      (bytes[offset + 2]! << 16) |
      (bytes[offset + 3]! << 24)) >>>
    0
  );
}

function readFloat64(bytes: Uint8Array, offset: number): number {
  return new DataView(bytes.buffer, bytes.byteOffset + offset, 8).getFloat64(0, true);
}

function decodeLatin1(bytes: Uint8Array): string {
  let text = "";
  for (const value of bytes) {
    text += String.fromCharCode(value);
  }
  return text;
}

function sectorOffset(sector: number, sectorSize: number): number {
  return 512 + sector * sectorSize;
}

function readFat(bytes: Uint8Array, sectorSize: number, fatSectors: readonly number[]): Uint32Array {
  const entriesPerSector = sectorSize / 4;
  const fat = new Uint32Array(fatSectors.length * entriesPerSector);
  let writeIndex = 0;
  for (const sector of fatSectors) {
    const offset = sectorOffset(sector, sectorSize);
    for (let index = 0; index < entriesPerSector; index += 1) {
      fat[writeIndex] = readUint32(bytes, offset + index * 4);
      writeIndex += 1;
    }
  }
  return fat;
}

function readChain(bytes: Uint8Array, fat: Uint32Array, startSector: number, sectorSize: number, byteLength: number | null): Uint8Array {
  const chunks: Uint8Array[] = [];
  let sector = startSector;
  const seen = new Set<number>();
  while (sector !== ENDOFCHAIN) {
    if (sector === FREESECT || sector >= fat.length || seen.has(sector)) {
      throw new Error("CMF workbook sector chain is invalid.");
    }
    seen.add(sector);
    const offset = sectorOffset(sector, sectorSize);
    chunks.push(bytes.subarray(offset, offset + sectorSize));
    sector = fat[sector] ?? ENDOFCHAIN;
  }
  const total = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
  const joined = new Uint8Array(total);
  let written = 0;
  for (const chunk of chunks) {
    joined.set(chunk, written);
    written += chunk.length;
  }
  if (byteLength === null) {
    return joined;
  }
  if (joined.length < byteLength) {
    throw new Error("CMF workbook stream is truncated.");
  }
  return joined.subarray(0, byteLength);
}

function readMiniChain(
  miniStream: Uint8Array,
  miniFat: Uint32Array,
  startSector: number,
  miniSectorSize: number,
  byteLength: number,
): Uint8Array {
  const output = new Uint8Array(byteLength);
  let written = 0;
  let sector = startSector;
  const seen = new Set<number>();
  while (sector !== ENDOFCHAIN && written < byteLength) {
    if (sector === FREESECT || sector >= miniFat.length || seen.has(sector)) {
      throw new Error("CMF workbook mini-sector chain is invalid.");
    }
    seen.add(sector);
    const offset = sector * miniSectorSize;
    const take = Math.min(miniSectorSize, byteLength - written);
    output.set(miniStream.subarray(offset, offset + take), written);
    written += take;
    sector = miniFat[sector] ?? ENDOFCHAIN;
  }
  if (written < byteLength) {
    throw new Error("CMF workbook mini stream is truncated.");
  }
  return output;
}

export function extractCfbStream(bytes: Uint8Array, streamName: string): Uint8Array {
  if (bytes.length < 512) {
    throw new Error("CMF workbook is too small to be an OLE file.");
  }
  for (let index = 0; index < CFB_MAGIC.length; index += 1) {
    if (bytes[index] !== CFB_MAGIC[index]) {
      throw new Error("CMF workbook is not an OLE compound file.");
    }
  }
  const sectorSize = 1 << readUint16(bytes, 30);
  const miniSectorSize = 1 << readUint16(bytes, 32);
  const fatSectorCount = readUint32(bytes, 44);
  const firstDirectorySector = readUint32(bytes, 48);
  const miniCutoff = readUint32(bytes, 56);
  const firstMiniFatSector = readUint32(bytes, 60);
  const miniFatSectorCount = readUint32(bytes, 64);
  const firstDifatSector = readUint32(bytes, 68);
  const difatSectorCount = readUint32(bytes, 72);

  const fatSectors: number[] = [];
  for (let index = 0; index < 109; index += 1) {
    const sector = readUint32(bytes, 76 + index * 4);
    if (sector !== FREESECT) {
      fatSectors.push(sector);
    }
  }
  let difatSector = firstDifatSector;
  for (let count = 0; count < difatSectorCount && difatSector !== ENDOFCHAIN; count += 1) {
    const offset = sectorOffset(difatSector, sectorSize);
    const entries = sectorSize / 4 - 1;
    for (let index = 0; index < entries; index += 1) {
      const sector = readUint32(bytes, offset + index * 4);
      if (sector !== FREESECT) {
        fatSectors.push(sector);
      }
    }
    difatSector = readUint32(bytes, offset + entries * 4);
  }
  if (fatSectors.length < fatSectorCount) {
    throw new Error("CMF workbook FAT is incomplete.");
  }
  const fat = readFat(bytes, sectorSize, fatSectors.slice(0, fatSectorCount));
  const directory = readChain(bytes, fat, firstDirectorySector, sectorSize, null);

  let rootStart = ENDOFCHAIN;
  let rootSize = 0;
  let streamStart = ENDOFCHAIN;
  let streamSize = 0;
  for (let offset = 0; offset + 128 <= directory.length; offset += 128) {
    const nameLength = readUint16(directory, offset + 64);
    const entryType = directory[offset + 66];
    if (entryType === 0 || nameLength < 2) {
      continue;
    }
    const nameBytes = directory.subarray(offset, offset + nameLength - 2);
    let name = "";
    for (let index = 0; index + 1 < nameBytes.length; index += 2) {
      name += String.fromCharCode(nameBytes[index]! | (nameBytes[index + 1]! << 8));
    }
    const startSector = readUint32(directory, offset + 116);
    const size = readUint32(directory, offset + 120);
    if (entryType === 5) {
      rootStart = startSector;
      rootSize = size;
    }
    if (entryType === 2 && (name === streamName || name === "Workbook" || name === "Book")) {
      if (name === streamName || streamStart === ENDOFCHAIN) {
        streamStart = startSector;
        streamSize = size;
      }
    }
  }
  if (streamStart === ENDOFCHAIN || streamSize === 0) {
    throw new Error(`CMF workbook stream ${streamName} is missing.`);
  }
  if (streamSize < miniCutoff) {
    if (rootStart === ENDOFCHAIN) {
      throw new Error("CMF workbook mini stream is missing.");
    }
    const miniStream = readChain(bytes, fat, rootStart, sectorSize, rootSize);
    const miniFatBytes = miniFatSectorCount > 0 && firstMiniFatSector !== ENDOFCHAIN
      ? readChain(bytes, fat, firstMiniFatSector, sectorSize, null)
      : new Uint8Array();
    const miniFat = new Uint32Array(miniFatBytes.length / 4);
    for (let index = 0; index < miniFat.length; index += 1) {
      miniFat[index] = readUint32(miniFatBytes, index * 4);
    }
    return readMiniChain(miniStream, miniFat, streamStart, miniSectorSize, streamSize);
  }
  return readChain(bytes, fat, streamStart, sectorSize, streamSize);
}

function decodeRk(rk: number): number {
  const divided = (rk & 1) === 1;
  const integer = (rk & 2) === 2;
  let value: number;
  if (integer) {
    value = rk >> 2;
  } else {
    const buffer = new ArrayBuffer(8);
    new DataView(buffer).setUint32(4, rk & 0xfffffffc, true);
    value = new DataView(buffer).getFloat64(0, true);
  }
  return divided ? value / 100 : value;
}

function parseSharedStrings(payload: Uint8Array): string[] {
  if (payload.length < 8) {
    return [];
  }
  const uniqueCount = readUint32(payload, 4);
  const strings: string[] = [];
  let offset = 8;
  while (strings.length < uniqueCount && offset + 3 <= payload.length) {
    const characterCount = readUint16(payload, offset);
    const flags = payload[offset + 2] ?? 0;
    offset += 3;
    const wide = (flags & 0x01) === 0x01;
    const byteCount = wide ? characterCount * 2 : characterCount;
    if (offset + byteCount > payload.length) {
      break;
    }
    if (wide) {
      let text = "";
      for (let index = 0; index < characterCount; index += 1) {
        text += String.fromCharCode(readUint16(payload, offset + index * 2));
      }
      strings.push(text);
    } else {
      strings.push(decodeLatin1(payload.subarray(offset, offset + byteCount)));
    }
    offset += byteCount;
    if ((flags & 0x08) === 0x08 && offset + 2 <= payload.length) {
      const richRuns = readUint16(payload, offset);
      offset += 2 + richRuns * 4;
    }
    if ((flags & 0x04) === 0x04 && offset + 4 <= payload.length) {
      const extra = readUint32(payload, offset);
      offset += 4 + extra;
    }
  }
  return strings;
}

export function parseBiff5Cells(book: Uint8Array): SpreadsheetCell[] {
  const cells: SpreadsheetCell[] = [];
  const sharedStrings: string[] = [];
  let offset = 0;
  while (offset + 4 <= book.length) {
    const recordType = readUint16(book, offset);
    const length = readUint16(book, offset + 2);
    const dataOffset = offset + 4;
    if (dataOffset + length > book.length) {
      break;
    }
    if (recordType === 0x00fc) {
      sharedStrings.push(...parseSharedStrings(book.subarray(dataOffset, dataOffset + length)));
    } else if (recordType === 0x0203 && length >= 14) {
      cells.push({
        row: readUint16(book, dataOffset),
        column: readUint16(book, dataOffset + 2),
        text: null,
        number: readFloat64(book, dataOffset + 6),
      });
    } else if (recordType === 0x027e && length >= 10) {
      cells.push({
        row: readUint16(book, dataOffset),
        column: readUint16(book, dataOffset + 2),
        text: null,
        number: decodeRk(readUint32(book, dataOffset + 6)),
      });
    } else if (recordType === 0x0204 && length >= 8) {
      const characterCount = readUint16(book, dataOffset + 6);
      const textStart = dataOffset + 8;
      const textEnd = Math.min(book.length, textStart + characterCount);
      cells.push({
        row: readUint16(book, dataOffset),
        column: readUint16(book, dataOffset + 2),
        text: decodeLatin1(book.subarray(textStart, textEnd)),
        number: null,
      });
    } else if (recordType === 0x00fd && length >= 10) {
      const stringIndex = readUint32(book, dataOffset + 6);
      cells.push({
        row: readUint16(book, dataOffset),
        column: readUint16(book, dataOffset + 2),
        text: sharedStrings[stringIndex] ?? null,
        number: null,
      });
    }
    offset = dataOffset + length;
  }
  return cells;
}

function chileanDateToIso(value: string): string | null {
  const match = value.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (match === null) {
    return null;
  }
  return `${match[3]}-${match[2]}-${match[1]}`;
}

export function cmfRowsFromCells(cells: readonly SpreadsheetCell[]): CmfNavRow[] {
  const byRow = new Map<number, SpreadsheetCell[]>();
  for (const cell of cells) {
    const row = byRow.get(cell.row) ?? [];
    row.push(cell);
    byRow.set(cell.row, row);
  }
  const rows: CmfNavRow[] = [];
  for (const rowCells of byRow.values()) {
    const dateText = rowCells.find((cell) => cell.column === 0)?.text ?? "";
    const run = (rowCells.find((cell) => cell.column === 1)?.text ?? "").trim();
    const series = (rowCells.find((cell) => cell.column === 4)?.text ?? "").trim();
    const valorCuota = rowCells.find((cell) => cell.column === 8)?.number;
    const date = chileanDateToIso(dateText);
    if (date === null || run.length === 0 || series.length === 0 || valorCuota === undefined || valorCuota === null || !(valorCuota > 0)) {
      continue;
    }
    rows.push({ date, run, series, valorCuota });
  }
  rows.sort((left, right) => left.date.localeCompare(right.date) || left.series.localeCompare(right.series));
  return rows;
}

export function parseCmfWorkbook(bytes: Uint8Array): CmfNavRow[] {
  let book: Uint8Array;
  try {
    book = extractCfbStream(bytes, "Book");
  } catch {
    book = extractCfbStream(bytes, "Workbook");
  }
  return cmfRowsFromCells(parseBiff5Cells(book));
}

export function selectCmfSeriesNav(
  rows: readonly CmfNavRow[],
  run: string,
  seriesForDate: (date: string) => string,
): { date: string; valorCuota: number }[] {
  const selected: { date: string; valorCuota: number }[] = [];
  for (const row of rows) {
    if (row.run !== run) {
      continue;
    }
    if (row.series !== seriesForDate(row.date)) {
      continue;
    }
    selected.push({ date: row.date, valorCuota: row.valorCuota });
  }
  return selected;
}

export function cmfExcelUrl(fundId: string, startDate: string, endDate: string): string {
  const start = startDate.split("-");
  const end = endDate.split("-");
  const params = new URLSearchParams({
    admins: "96530900",
    ffmm: fundId,
    dia2_select: String(Number(start[2])),
    mes2: start[1] ?? "01",
    anno2: start[0] ?? "2025",
    dia3_select: String(Number(end[2])),
    mes3: end[1] ?? "12",
    anno3: end[0] ?? "2026",
    out: "excel",
    lang: "es",
  });
  return `https://www.cmfchile.cl/institucional/estadisticas/fm.fm_bpr_dia.php?${params.toString()}`;
}
