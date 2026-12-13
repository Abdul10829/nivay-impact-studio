/** Western digits to Arabic-Indic ones for text the visitor reads: 149 -> "١٤٩". */
export function ar(value: number | string) {
  return String(value)
    .replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]!)
    .replace(/([٠-٩])\.([٠-٩])/g, "$1٫$2");
}
