/**
 * Repoint the Welsh (CY) condensed script links on the Stori Cymru portal to
 * Manon's corrected drafts.
 *
 * Manon returned draft 2 of Eating Disorders and Self Harm on 30 Nov 2026,
 * amendments in red, after Dave queried seven things on 30 Nov. Six were real:
 *
 *   Self Harm 5 narration   missing safeguarding sentence, now added
 *   Self Harm 5 visuals     "Ti'n ddewr" became "Ti'n galed" ("You're hard"),
 *                           "Trend setters" added and left in English because
 *                           Welsh has no usable teenage equivalent
 *   Self Harm 3 visuals     closing quote added
 *   Self Harm 10 visuals    full stop added inside the closing quote
 *   Self Harm 11 narration  "symud" (moving) added
 *   Self Harm 13 narration  stray leading full stop removed
 *   Eating Disorders 7      "blas" (taste) added
 *
 * Drive has no content-update tool on this connection, so the corrected docx
 * went up as NEW Google Docs and the old ones were trashed. That changes the
 * URLs, hence this patch. Nothing had been sent to the client, so no links
 * were live anywhere but here.
 *
 * The labels and stages are untouched: still "Script (CY, v2, condensed)" and
 * still scriptCy in-progress, because Elenor has not approved anything.
 *
 *   node --use-system-ca scripts/repoint-stori-cy-script-links.mjs [--dry-run]
 */
const token = process.env.SANITY_WRITE_TOKEN || process.env.SANITY_API_TOKEN;
if (!token) throw new Error("SANITY_WRITE_TOKEN or SANITY_API_TOKEN is required (a Sanity editor token).");
const dryRun = process.argv.includes("--dry-run");

const PROJECT = "kr13x7nd";
const DATASET = "production";
const API = "2025-05-01";
const KEY = "asset-script-cy-v2";

const TARGETS = [
  {
    id: "storiTopic-ks3-4-eating-disorders",
    name: "Eating Disorders",
    url: "https://docs.google.com/document/d/17gjiuNKFKrzgSUPPPlSNjFM3E2tEsQk--DPVR2g6hBM/edit?usp=sharing",
  },
  {
    id: "storiTopic-ks3-4-online-safety-secondary",
    name: "Self-Harm",
    url: "https://docs.google.com/document/d/1J76bIoCfxhv20hyqGu7YvMrHMSYTO-hdsH5_Zqd59XI/edit?usp=sharing",
  },
];

const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };

async function query(groq, params = {}) {
  const url = new URL(`https://${PROJECT}.api.sanity.io/v${API}/data/query/${DATASET}`);
  url.searchParams.set("query", groq);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(`$${k}`, JSON.stringify(v));
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`query failed ${res.status}: ${await res.text()}`);
  return (await res.json()).result;
}

const mutations = [];

for (const target of TARGETS) {
  const doc = await query(
    '*[_id == $id][0]{_id, "asset": assets[_key == $key][0]{_key, label, url}, "scriptCy": stages.scriptCy}',
    { id: target.id, key: KEY },
  );

  if (!doc) {
    console.log(`SKIP ${target.name}: document ${target.id} not found`);
    continue;
  }
  if (!doc.asset) {
    console.log(`SKIP ${target.name}: no asset with _key "${KEY}" on the topic`);
    continue;
  }
  if (doc.asset.url === target.url) {
    console.log(`SKIP ${target.name}: already points at the corrected doc`);
    continue;
  }

  console.log(`${dryRun ? "WOULD REPOINT" : "REPOINTING"} ${target.name} (${doc.asset.label}, scriptCy ${doc.scriptCy})`);
  console.log(`  from ${doc.asset.url}`);
  console.log(`    to ${target.url}`);

  mutations.push({
    patch: {
      id: target.id,
      set: { [`assets[_key=="${KEY}"].url`]: target.url },
    },
  });
}

if (mutations.length === 0) {
  console.log("Nothing to do.");
} else if (dryRun) {
  console.log("Dry run, nothing written.");
  console.log(JSON.stringify({ mutations }, null, 2));
} else {
  const res = await fetch(`https://${PROJECT}.api.sanity.io/v${API}/data/mutate/${DATASET}?returnIds=true`, {
    method: "POST",
    headers,
    body: JSON.stringify({ mutations }),
  });
  const body = await res.text();
  if (!res.ok) throw new Error(`mutate failed ${res.status}: ${body}`);
  console.log(`Done. ${JSON.parse(body).results?.length ?? 0} document(s) patched.`);
}
