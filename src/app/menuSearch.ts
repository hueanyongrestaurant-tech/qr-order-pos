// ─── ค้นหาในหน้าจัดการเมนู — ตรรกะล้วน ───
// เทียบกับชื่อไทยหรืออังกฤษ ไม่สนตัวพิมพ์เล็ก/ใหญ่และช่องว่าง ("khao soi" = "KhaoSoi", "ข้าว ซอย" = "ข้าวซอย")

// ตัดช่องว่างทุกชนิด (รวม zero-width ที่ติดมากับการคัดลอกข้อความไทย) + ตัวพิมพ์เล็ก
export const normalizeSearch = (s: string): string => (s ?? "").normalize("NFC").toLowerCase().replace(/[\s\u200b-\u200d\ufeff]+/g, "");

export function menuNameMatches(name: { th?: string; en?: string }, query: string): boolean {
  const q = normalizeSearch(query);
  if (!q) return true;
  return normalizeSearch(name.th ?? "").includes(q) || normalizeSearch(name.en ?? "").includes(q);
}
