// Downloads topic-relevant, freely licensed photos from Wikimedia Commons into public/images.
// Usage: node scripts/fetch-images.mjs             (all slots)
//        node scripts/fetch-images.mjs news-3 hero  (only the given slots)
//        set SKIP="File:A.jpg|File:B.jpg" to reject specific results and pick the next match.
// Writes attribution data to public/images/CREDITS.json (required by the CC licenses).
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { slots, banned, mustMatch, rejected } from "./image-slots.mjs";

const UA = "AminulHoqueSite/1.0 (campaign website; image fetcher)";
const root = join(process.cwd(), "public", "images");
const creditsFile = join(root, "CREDITS.json");
const strip = (h = "") => h.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();

async function search(query, width) {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    generator: "search",
    gsrsearch: `filetype:bitmap ${query}`,
    gsrnamespace: "6",
    gsrlimit: "30",
    prop: "imageinfo",
    iiprop: "url|size|mime|extmetadata",
    iiurlwidth: String(width),
  });
  let res;
  for (let attempt = 0; attempt < 6; attempt++) {
    res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, { headers: { "User-Agent": UA } });
    if (res.status !== 429) break;
    const wait = Number(res.headers.get("retry-after")) * 1000 || 5000 * (attempt + 1);
    console.warn(`  ~ rate limited, waiting ${wait / 1000}s`);
    await new Promise((r) => setTimeout(r, wait));
  }
  if (!res.ok) throw new Error(`search HTTP ${res.status}`);
  const json = await res.json();
  return Object.values(json.query?.pages ?? {}).sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
}

function suitable(page, orientation, used, skip) {
  const ii = page.imageinfo?.[0];
  if (!ii || ii.mime !== "image/jpeg") return false;
  if (used.has(page.title) || skip.has(page.title)) return false;
  const desc = strip(ii.extmetadata?.ImageDescription?.value);
  if (rejected.has(page.title) || banned.test(page.title) || banned.test(desc)) return false;
  if (!mustMatch.test(page.title) && !mustMatch.test(desc)) return false;
  if (!/cc|public domain|pd/i.test(ii.extmetadata?.LicenseShortName?.value ?? "")) return false;
  if (ii.width < 1000 || ii.height < 600) return false;
  const ratio = ii.width / ii.height;
  if (orientation === "landscape" && (ratio < 1.25 || ratio > 2.2)) return false;
  if (orientation === "any" && (ratio < 0.6 || ratio > 2.2)) return false;
  return true;
}

const credits = existsSync(creditsFile) ? JSON.parse(readFileSync(creditsFile, "utf8")) : {};
const only = process.argv.slice(2);
const used = new Set(Object.entries(credits).filter(([k]) => !only.includes(k)).map(([, c]) => c.title));
const skip = new Set((process.env.SKIP ?? "").split("|").filter(Boolean));

for (const [id, [out, width, queries, orientation]] of Object.entries(slots)) {
  if (only.length && !only.includes(id)) continue;
  let picked = null;
  for (const q of queries) {
    try {
      picked = (await search(q, width)).find((p) => suitable(p, orientation, used, skip));
      if (picked) {
        picked.query = q;
        break;
      }
    } catch (e) {
      console.warn(`  ! ${id} "${q}": ${e.message}`);
    }
  }
  if (!picked) {
    console.log(`MISS ${id}`);
    continue;
  }
  const ii = picked.imageinfo[0];
  const img = await fetch(ii.thumburl ?? ii.url, { headers: { "User-Agent": UA } });
  if (!img.ok) {
    console.log(`FAIL ${id} download HTTP ${img.status}`);
    continue;
  }
  const file = join(root, out);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, Buffer.from(await img.arrayBuffer()));
  used.add(picked.title);
  credits[id] = {
    file: `/images/${out}`,
    title: picked.title,
    source: ii.descriptionurl,
    author: strip(ii.extmetadata?.Artist?.value) || "Unknown",
    license: ii.extmetadata?.LicenseShortName?.value ?? "",
    licenseUrl: ii.extmetadata?.LicenseUrl?.value ?? "",
    width: ii.thumbwidth ?? ii.width,
    height: ii.thumbheight ?? ii.height,
    query: picked.query,
  };
  console.log(`OK   ${id.padEnd(10)} ${credits[id].width}x${credits[id].height}  [${picked.query}]  ${picked.title}`);
  await new Promise((r) => setTimeout(r, 1500));
}

writeFileSync(creditsFile, JSON.stringify(credits, null, 2));
console.log("credits written");
