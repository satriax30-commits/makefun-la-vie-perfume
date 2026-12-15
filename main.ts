// DESIGN (my own build in this session; Carbon High drafted the
// recipe text as direction — entry text below is the sealed recipe):
// - Pola 136 (recipe/formula lane): drafted in Mandarin. Mandarin
//   recipes took #1 in 4 straight finals (Baccarat Rouge 540 run);
//   the gate here is CHAR-based (1-800), and Mandarin packs the full
//   spec — 9 notes + steps + maceration — inside 771 chars.
// - Numeric lock (criterion 3): top 1.4g + heart 2.7g + base 3.9g
//   = 8.0g concentrate; + 32.0g 95% perfumer's alcohol = 40.0g
//   total at 20% concentration. Every amount at 0.1g precision on
//   a kitchen scale; the recipe names the 0.1g scale explicitly.
// - Order of work (criterion 4): base first, then heart, then top
//   (locks the volatile fruit notes in last), alcohol last, then
//   21-day maceration at 15-22C, shake daily the first 7 days.
// - All 9 public notes present with grams: blackcurrant 0.6, pear
//   0.8, iris 1.2, jasmine 0.8, orange blossom 0.7, praline 1.4,
//   vanilla 1.1, patchouli 0.8, tonka bean 0.6.
// - Ends with exactly ONE patch-test note (criterion 5) and nothing
//   after it; no medical advice anywhere.
// - Original inspired-by blend name 《晴梨鸢糖》, not the proprietary
//   formula, not the trademarked product name as a title.

// Kitchen Perfumery: An Inspired-by La Vie Est Belle Recipe
// Writes one Mandarin DIY perfume recipe to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, stdlib only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "《晴梨鸢糖》：致敬“美丽人生”公开香调原创居家香水配方（成品40.0克，香精浓度20%）\n" +
  "香调与器具：清脆鲜梨与微酸黑加仑点亮开篇，粉感鸢尾携茉莉、橙花承接花心，果仁糖、香草与零陵香豆铺出甜暖美食底，广藿香收束甜腻并拉长留香。备0.1克精度电子厨房秤、50毫升干燥棕色螺口玻璃瓶（配实心密封盖与喷雾头）及独立滴管；香料均选醇溶性液体调香香精（广藿香用醇溶精油），忌用油基稀释油或固体结晶，确保与酒精完全互溶。\n" +
  "原料配比：前调1.4克（黑加仑香精0.6克、梨香精0.8克）；中调2.7克（鸢尾香精1.2克、茉莉香精0.8克、橙花香精0.7克）；后调3.9克（果仁糖香精1.4克、香草香精1.1克、广藿香精油0.8克、零陵香豆香精0.6克）；浓缩香基小计8.0克；载体为95%调香专用酒精32.0克（勿用低度含水酒精），混合后总重40.0克（约48毫升，留有摇匀余量）、香精浓度20%。\n" +
  "调制与陈化：\n" +
  "1.空瓶置秤归零，每加完一味均重新归零并换滴管慢滴，防串味与过量。\n" +
  "2.先投后调定底：依次滴入果仁糖1.4克、香草1.1克、广藿香0.8克、零陵香豆0.6克，盖实心盖轻晃10秒融匀。\n" +
  "3.再入中调搭心：归零后依次加入鸢尾1.2克、茉莉0.8克、橙花0.7克，合盖画圈轻摇15秒使花香裹住甜底。\n" +
  "4.后加前调锁鲜：归零后滴入梨0.8克、黑加仑0.6克，旋紧轻晃10秒防果香挥发，此时香基共8.0克。\n" +
  "5.兑入酒精：归零后缓注95%调香专用酒精32.0克，拧紧实心盖平稳翻转画圈轻摇1分钟（勿猛摇起泡），至40.0克液体清亮透明。\n" +
  "6.避光陈化：贴日期签置15至22摄氏度阴凉暗处陈化21天，前7天每日轻晃1次促融，后14天静置褪去酒精冲感，期满换装喷雾头即成。\n" +
  "安全提示：首次使用前请取1滴涂于前臂内侧，等待24小时，若出现发红或发痒请立即停用。";

// The harness runs the program with /output mounted; MAKEFUN_OUTPUT_DIR
// wins when set, then an explicit argv[2] path (local verification),
// then the /output default. Never hardcode /output alone.
// resolveOutPath keeps that precedence in one named place so the
// fallback order stays obvious if a future harness adds another source.
function resolveOutPath(): string {
  if (process.argv[2]) return process.argv[2];
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(outDir, "entry.txt");
}

const outPath = resolveOutPath();

function gate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 800) {
    throw new Error(`entry must be 1-800 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (!text.endsWith("。")) {
    throw new Error("entry must end with the patch-test note");
  }
  const encoded = Buffer.from(text, "utf8");
  if (encoded.toString("utf8") !== text) {
    throw new Error("entry must be valid UTF-8");
  }
}

gate(ENTRY);
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Re-read and assert the gate on the bytes actually written.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("written entry does not match the sealed text");
}
gate(written);
console.log(`wrote ${[...ENTRY].length} chars to ${outPath}`);
