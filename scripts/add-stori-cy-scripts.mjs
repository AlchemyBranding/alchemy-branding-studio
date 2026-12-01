/**
 * Add the Welsh (CY) condensed scripts to their Stori Cymru portal topics and
 * move stages.scriptCy off not-started.
 *
 * Manon delivered Eating Disorders and Self Harm on 27 Nov 2026. Both are
 * client-readable Google Docs (anyone-with-link reader) living beside the
 * English condensed copies in Drive folder 1Ck6iaEivVSPiekLqUPnS2bANNquB5K81.
 *
 * scriptCy goes to in-progress, not signed-off: Elenor has not approved them,
 * and Self Harm scene 5 is missing a safeguarding line that is going back to
 * Manon.
 *
 * Uses the HTTP mutate endpoint and built-in fetch, so it needs no node_modules.
 * The Sanity MCP tools are not used here because they mangle array parameters
 * on this project.
 *
 *   SANITY_WRITE_TOKEN=... node --use-system-ca scripts/add-stori-cy-scripts.mjs [--dry-run]
 */
const token = process.env.SANITY_WRITE_TOKEN || process.env.SANITY_API_TOKEN;
if (!token) throw new Error("SANITY_WRITE_TOKEN or SANITY_API_TOKEN is required (a Sanity editor token).");
const dryRun = process.argv.includes("--dry-run");

const PROJECT = "kr13x7nd";
const DATASET = "production";
const API = "2025-05-01";
const LABEL = "Script (CY, v2, condensed)";

const TARGETS = [
  {
    id: "storiTopic-ks3-4-eating-disorders",
    name: "Eating Disorders",
    url: "https://docs.google.com/document/d/1oEwux4GmYN0F2SIkPwspk-lnnWolXxm1SsP5dFs_EYE/edit?usp=sharing",
  },
  {
    id: "storiTopic-ks3-4-online-safety-secondary",
    name: "Self-Harm",
    url: "https://docs.google.com/document/d/1o_B1nJG_RRxrTilvDE1DFWtxWKVHLRxWLE6OK7gn79k/edit?usp=sharing",
  },
];

const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };

async function query(groq, params = {}) {
  const url = new URL(`https://${PROJECT}.api.sanity.io/v${API}/data/query/${DATASET}`);
  url.searchParams.set("query", groq);
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(`$${k}`, JSON.stringify(v));
  }
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`query failed ${res.status}: ${await res.text()}`);
  return (await res.json()).result;
}

const mutations = [];

for (const target of TARGETS) {
  const doc = await query('*[_id == $id][0]{_id, "labels": assets[].label, stages}', {
    id: target.id,
  });

  if (!doc) {
    console.log(`SKIP ${target.name}: document ${target.id} not found`);
    continue;
  }
  if ((doc.labels ?? []).includes(LABEL)) {
    console.log(`SKIP ${target.name}: "${LABEL}" is already on the topic`);
    continue;
  }

  const hasAssets = (doc.labels ?? []).length > 0;

  console.log(
    `${dryRun ? "WOULD ADD" : "ADDING"} ${target.name}: ${LABEL}` +
      `, scriptCy ${doc.stages?.scriptCy ?? "unset"} -> in-progress`,
  );

  const patch = {
    id: target.id,
    setIfMissing: { assets: [] },
    set: { "stages.scriptCy": "in-progress" },
  };
  const item = {
    _key: "asset-script-cy-v2",
    _type: "storiAsset",
    kind: "document",
    label: LABEL,
    url: target.url,
  };
  if (hasAssets) {
    patch.insert = { after: "assets[-1]", items: [item] };
  } else {
    patch.set.assets = [item];
  }

  mutations.push({ patch });
}

if (dryRun) {
  console.log("Dry run complete, nothing written.");
  console.log(JSON.stringify({ mutations }, null, 2));
} else if (mutations.length === 0) {
  console.log("Nothing to do.");
} else {
  const res = await fetch(
    `https://${PROJECT}.api.sanity.io/v${API}/data/mutate/${DATASET}?returnIds=true`,
    { method: "POST", headers, body: JSON.stringify({ mutations }) },
  );
  const body = await res.text();
  if (!res.ok) throw new Error(`mutate failed ${res.status}: ${body}`);
  console.log(`Done. ${JSON.parse(body).results?.length ?? 0} document(s) patched.`);
}
