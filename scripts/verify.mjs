// Smoke test against a running production server: node scripts/verify.mjs http://localhost:3055
const base = process.argv[2] ?? "http://localhost:3000";

const required = [
  "মুহা. আমিনুল হক (আমিন)",
  "আসন্ন মাধবদী পৌরসভা নির্বাচনে মেয়র প্রার্থী",
  "বি.এস.এস (অনার্স) অর্থনীতি (জা.বি.), কামিল (মাস্টার্স) ফার্স্ট ক্লাস।",
  "সাবেক সফল ক্রীড়া বিষয়ক সম্পাদক, ছাত্র সংসদ, নরসিংদী সরকারি কলেজ।",
  "সাবেক চেয়ারম্যান, নরসিংদী ছাত্র কল্যাণ ফাউন্ডেশন।",
  "সভাপতি, মাধবদী উন্নয়ন ফোরাম।",
  "আমীর, মাধবদী শহর শাখা, বাংলাদেশ জামায়াতে ইসলামী।",
];
const banned = /সেলিম|Selim|Msuddin|Rizzency|ডিএনসিসি|ঢাকা উত্তর|ওয়ার্ড|স্বেচ্ছাসেবী|ভিডিও গ্যালারি|মিডিয়া/i;
const pages = ["/", "/about", "/vision", "/news", "/news/clean-and-green-madhabdi", "/events", "/projects", "/gallery", "/contact", "/complaints", "/meetings", "/survey"];
const gone = ["/wards", "/videos", "/volunteers", "/media", "/news/nope"];

let fail = 0;
const check = (ok, msg) => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${msg}`);
  if (!ok) fail++;
};

for (const p of pages) {
  const r = await fetch(base + p);
  const html = await r.text();
  check(r.status === 200, `${p} -> ${r.status}`);
  check(!banned.test(html), `${p} has no old-name / removed-feature strings${banned.test(html) ? " (" + html.match(banned)[0] + ")" : ""}`);
  check(!html.includes("\uFFFD"), `${p} has no corrupted (U+FFFD) characters`);
  check(/<html[^>]*lang="bn"/.test(html), `${p} lang=bn`);
  check(/<title>[^<]+<\/title>/.test(html), `${p} has <title>`);
  if (p === "/") for (const s of required) check(html.includes(s), `home contains: ${s}`);
  if (p === "/about") for (const s of required.slice(2)) check(html.includes(s), `about contains: ${s}`);
}
for (const p of gone) {
  const r = await fetch(base + p);
  const html = await r.text();
  const notFound = r.status === 404 || html.includes("৪০৪");
  check(notFound, `${p} -> ${r.status} ${r.status === 200 ? "(status 200 but shows not-found UI: " + notFound + ")" : ""}`);
}
const home = await (await fetch(base + "/")).text();
check(!/href="\/(wards|videos|volunteers)"/.test(home), "no links to removed pages");
console.log(fail ? `\n${fail} check(s) failed` : "\nAll checks passed");
process.exit(fail ? 1 : 0);
