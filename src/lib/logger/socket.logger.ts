const isDev = import.meta.env.DEV;
// console.log('isDev', isDev);


export function socketLog(ns: string, ...args: any[]) {
  if (!isDev) return;
  console.log(`[socket:${ns}]`, ...args);
}

export function socketWarn(ns: string, ...args: any[]) {
  if (!isDev) return;
  console.warn(`[socket:${ns}]`, ...args);
}

export function socketError(ns: string, ...args: any[]) {
  if (!isDev) return;
  console.error(`[socket:${ns}]`, ...args);
}
