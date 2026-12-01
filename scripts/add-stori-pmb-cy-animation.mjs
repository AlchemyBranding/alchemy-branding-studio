/**
 * Add the Welsh deliverables for Positive Male Behaviours to its portal topic.
 * Idempotent: it skips anything already on the topic, so it is safe to re-run.
 *
 * 1. Welsh cut, delivered 30 Nov 2026, 3840x2160, 24fps, 2:57, 303MB. The
 *    on-screen Welsh in this cut is OUR OWN translation, not Stori's: the five
 *    lines Gareth listed on 27 Oct use Dave's drafts, and the rest is his
 *    machine translation, put in so the cut can be reviewed rather than stay
 *    blocked. That is said in the label, because the portal is what Elenor sees.
 * 2. Welsh voiceover, received 18 Nov 2026 and filed in Dropbox, but never put
 *    on the portal, unlike Grooming and Body Image. Existing public Dropbox
 *    link reused; no new link was created.
 *
 * stages are deliberately untouched. TopicCard derives both Welsh pills from
 * the assets themselves: a video or audio asset whose label matches (CY), with
 * animationCyApproved / voiceoverCyApproved falsy, renders orange, "in
 * progress". Setting either flag would mark it approved by the client, and
 * animationCyApproved also turns the whole card green as complete.
 *
 *   node --use-system-ca scripts/add-stori-pmb-cy-animation.mjs [--dry-run]
 */
const token = process.env.SANITY_WRITE_TOKEN || process.env.SANITY_API_TOKEN;
if (!token) throw new Error("SANITY_WRITE_TOKEN or SANITY_API_TOKEN is required (a Sanity editor token).");
const dryRun = process.argv.includes("--dry-run");

const PROJECT = "kr13x7nd";
const DATASET = "production";
const API = "2025-05-01";

const TARGET_ID = "storiTopic-ks3-4-positive-male-behaviours";

const ITEMS = [
  {
    _key: "asset-anim-cy-v1",
    _type: "storiAsset",
    kind: "video",
    label: "Animation v1 (CY), on-screen text not yet confirmed",
    url: "https://www.dropbox.com/scl/fi/j9qhxm9t8gaai3jflthmh/Stori_KS34_PositiveMaleBehaviours_CYM_V01.mp4?rlkey=p73sy1urg6pktx0k9f58s4o3q&dl=0",
  },
  {
    _key: "asset-vo-cy-pmb",
    _type: "storiAsset",
    kind: "audio",
    label: "Voiceover (CY)",
    url: "https://www.dropbox.com/scl/fi/kkicofepr89xxpf8voy9u/Stori-Cymru_PositiveMaleBehaviours_Cym.wav?rlkey=1pm0f6n9e5csdsxzaksiue55c&dl=0",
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

const doc = await query('*[_id == $id][0]{_id, "labels": assets[].label, stages}', { id: TARGET_ID });
if (!doc) throw new Error(`document ${TARGET_ID} not found`);

const labels = doc.labels ?? [];
if (doc.stages?.animationCyApproved || doc.stages?.voiceoverCyApproved) {
  throw new Error("A CY approval flag is already true; stop and check before adding unapproved work.");
}

const toAdd = [];
for (const item of ITEMS) {
  if (labels.includes(item.label)) {
    console.log(`SKIP: "${item.label}" is already on the topic`);
    continue;
  }
  console.log(`${dryRun ? "WOULD ADD" : "ADDING"}: ${item.label}`);
  toAdd.push(item);
}
if (toAdd.length === 0) {
  console.log("Nothing to do.");
  process.exit(0);
}

const patch = { id: TARGET_ID };
if (labels.length > 0) patch.insert = { after: "assets[-1]", items: toAdd };
else patch.set = { assets: toAdd };

console.log(`  ${TARGET_ID}, existing assets: ${labels.length}, CY approval flags left unset`);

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
