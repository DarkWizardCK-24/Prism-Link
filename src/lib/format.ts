const compactNumber = new Intl.NumberFormat("en", { notation: "compact" });

/** 1234 -> "1.2K" */
export function compact(n: number) {
  return compactNumber.format(n);
}

export function plural(count: number, noun: string) {
  return `${count} ${noun}${count === 1 ? "" : "s"}`;
}
