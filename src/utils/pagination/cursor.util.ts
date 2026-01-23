// common/pagination/cursor.util.ts
export type CursorPayload = Record<string, any>;

export function encodeCursor(payload: CursorPayload) {
  return Buffer.from(JSON.stringify(payload)).toString("base64");
}

export function decodeCursor<T = CursorPayload>(cursor: string): T {
  return JSON.parse(Buffer.from(cursor, "base64").toString());
}
