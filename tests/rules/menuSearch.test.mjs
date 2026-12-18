// ค้นหาในหน้าจัดการเมนู — ชื่อไทย/อังกฤษ ไม่สนตัวพิมพ์และช่องว่าง
import { test } from "node:test";
import assert from "node:assert/strict";
import { menuNameMatches, normalizeSearch } from "../../src/app/menuSearch";

const khaoSoi = { th: "ข้าวซอยไก่", en: "Khao Soi Chicken" };
test("matches Thai or English name, ignoring case and spaces", () => {
  assert.equal(menuNameMatches(khaoSoi, "ข้าวซอย"), true);
  assert.equal(menuNameMatches(khaoSoi, "ข้าว ซอย"), true);
  assert.equal(menuNameMatches(khaoSoi, "khaosoi"), true);
  assert.equal(menuNameMatches(khaoSoi, "  KHAO soi CHI "), true);
  assert.equal(menuNameMatches(khaoSoi, "ไก่"), true);
  assert.equal(menuNameMatches(khaoSoi, "หมู"), false);
  assert.equal(menuNameMatches(khaoSoi, "pork"), false);
});
test("empty search matches everything; zero-width spaces ignored; missing names are fine", () => {
  assert.equal(menuNameMatches(khaoSoi, ""), true);
  assert.equal(menuNameMatches(khaoSoi, "   "), true);
  assert.equal(normalizeSearch("ข้าว\u200bซอย"), "ข้าวซอย");
  assert.equal(menuNameMatches({ th: "ลาบ" }, "lab"), false);
  assert.equal(menuNameMatches({ en: "Larb" }, "larb"), true);
});
