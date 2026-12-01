/**
 * Add the condensed English Sextortion script to its portal topic.
 * Idempotent: it skips if the asset is already there, so it is safe to re-run.
 *
 * Stori rewrote Sextortion on 10 Nov 2026 and it came back at 3:29, up from
 * about 1:38. Jess condensed it to 1:55 on 13 Nov and returned it by email,
 * four hours after the "five condensed scripts for approval" email had gone to
 * Elenor, so it missed that batch and was never filed or sent. Filed to
 * Dropbox and converted to a Google Doc on 1 Dec 2026, and now on the portal.
 *
 * Cut and merged, not rewritten. 17 scenes, safeguarding messages and support
 * routes left whole, and the detail that no longer fits the narration is kept
 * at the end of the doc for the lesson plan or teacher webinar.
 *
 * The key, label and shape copy So-called Honour-Based Abuse, which went the
 * same route (draft, then v2 from Stori, then v3 condensed by us).
 *
 * stages are deliberately untouched: scriptEn stays in-progress, because
 * Elenor has not signed any of the condensed scripts off yet.
 *
 *   node --use-system-ca scripts/add-stori-sextortion-condensed-script.mjs [--dry-run]
 */
const token = process.env.SANITY_WRITE_TOKEN || process.env.SANITY_API_TOKEN;
if (!token) throw new Error("SANITY_WRITE_TOKEN or SANITY_API_TOKEN is required (a Sanity editor token).");
const dryRun = process.argv.includes("--dry-run");

const PROJECT = "kr13x7nd";
const DATASET = "production";
const API = "2025-05-01";

const TARGET_ID = "storiTopic-ks3-4-sextortion";

const ITEM = {
  _key: "asset-script-en-v3-cond",
  _type: "storiAsset",
  kind: "document",
  label: "Script (EN, v3, condensed)",
  url: "https://docs.google.com/document/d/1_qP_ZJyno4dm-fWzd2dC-E_Ly54pMkUYibVYJD-prdM/edit?usp=sharing",
};

const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };

async function query(groq, params = {}) {
  const url = new URL(`https://${PROJECT}.api.sanity.io/v${API}/data/query/${DATASET}`);
  url.searchParams.set("query", groq);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(`$${k}`, JSON.stringify(v));
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`query failed ${res.status}: ${await res.text()}`);
  return (await res.json()).result;
}

const doc = await query('*[_id == $id][0]{_id, "keys": assets[]._key, "labels": assets[].label, stages}', {
  id: TARGET_ID,
});
if (!doc) throw new Error(`document ${TARGET_ID} not found`);

const keys = doc.keys ?? [];
const labels = doc.labels ?? [];

if (keys.includes(ITEM._key) || labels.includes(ITEM.label)) {
  console.log(`SKIP: "${ITEM.label}" is already on the topic. Nothing to do.`);
  process.exit(0);
}

console.log(`${dryRun ? "WOULD ADD" : "ADDING"}: ${ITEM.label}`);
console.log(`  ${TARGET_ID}, existing assets: ${labels.length}, scriptEn stays "${doc.stages?.scriptEn}"`);

const patch = { id: TARGET_ID };
if (labels.length > 0) patch.insert = { after: "assets[-1]", items: [ITEM] };
else patch.set = { assets: [ITEM] };

if (dryRun) {
  console.log("Dry run, nothing written.");
  console.log(JSON.stringify({ mutations: [{ patch }] }, null, 2));
} else {
  const res = await fetch(`https://${PROJECT}.api.sanity.io/v${API}/data/mutate/${DATASET}?returnIds=true`, {
    method: "POST",
    headers,
    body: JSON.stringify({ mutations: [{ patch }] }),
  });
  const body = await res.text();
  if (!res.ok) throw new Error(`mutate failed ${res.status}: ${body}`);
  console.log(`Done. ${JSON.parse(body).results?.length ?? 0} document(s) patched.`);
}
