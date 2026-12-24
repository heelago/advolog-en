// Checks the dashboard's pure functions on the invented record. Node, no packages.
//
//     node tools/dash_check.mjs
//
// It runs the block between PURE-START and PURE-END in package/dashboard.html. It does
// not open a page, so clicking through the dashboard is a separate, human step.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = (rel) => readFileSync(new URL(rel, root), "utf8");

const html = read("package/dashboard.html");
const block = html.match(/\/\* PURE-START \*\/([\s\S]*?)\/\* PURE-END \*\//);
assert.ok(block, "PURE-START and PURE-END are missing from package/dashboard.html");
const d = vm.runInNewContext(`${block[1]}
;({RECORDS, FILE_TO_SECTION, NAMES, template, fileFor, today, parseSingle, buildSingle, entryLines, openQuestionLines,
   allergyLine, allergyIndex, allergyState, parseSync, subjectNames, scrubDetect})`);

let count = 0;
function check(name, run) {
  try {
    run();
    count += 1;
  } catch (err) {
    console.error(`dash_check: failed: ${name}\n${err.message}`);
    process.exitCode = 1;
  }
}
// Objects made in the other context have other prototypes, so compare as JSON.
const same = (got, want, note) => assert.equal(JSON.stringify(got), JSON.stringify(want), note);

const fixture = (name) => read(`tests/fixtures/record-en/${name}`);
const single = fixture("my-record.md");

check("the seven titles, their lines and the targets match the package", () => {
  const templates = read("package/references/report-templates.md");
  const records = read("package/references/records.md");
  for (const file of d.RECORDS) {
    const [title, about] = d.template(file).split("\n");
    assert.ok(templates.includes(`\`${title}\` · "${about}"`), `${file} header`);
    assert.ok(records.includes(`#${title}`), `${file} heading in my-record.md`);
  }
  for (const names of Object.values(d.NAMES)) {
    assert.ok(records.includes(`\`${names[0]}\``), `target ${names[0]}`);
  }
});

check("my-record.md parses into seven sections", () => {
  const { files, lead } = d.parseSingle(single);
  same(Object.keys(files).sort(), [...d.RECORDS].sort());
  assert.equal(lead, "");
  for (const file of d.RECORDS) {
    same(d.entryLines(files[file]), d.entryLines(fixture(file)), file);
    assert.ok(d.entryLines(files[file]).length > 0, file);
  }
});

check("saving my-record.md loses nothing", () => {
  const one = d.parseSingle(single);
  assert.equal(d.buildSingle(one.files, one.lead, "2026-12-03").trim(), single.trim());
  const extra = single.replace("## My profile", "A line of my own.\n\n## Insurance\nCall about the bill.\n\n## My profile")
    + "\n## Timeline\n- 2024-01 · note · a second timeline\n";
  const two = d.parseSingle(extra);
  const saved = d.buildSingle(two.files, two.lead, "2026-12-04");
  for (const line of ["A line of my own.", "## Insurance", "Call about the bill.", "a second timeline", "2026-11-18 · encounter"]) {
    assert.ok(saved.includes(line), line);
  }
  assert.equal(d.buildSingle(d.parseSingle(saved).files, d.parseSingle(saved).lead, "2026-12-04"), saved);
});

check("a fresh file has no entries", () => {
  for (const file of d.RECORDS) same(d.entryLines(d.template(file)), []);
});

check("the open questions leave out what was answered or set aside, and nothing else", () => {
  const ids = (text) => d.openQuestionLines(text).map((l) => l.match(/Q-\d+/)[0]);
  same(ids(fixture("open-questions.md")), ["Q-02", "Q-03"]);
  same(ids(d.parseSingle(single).files["open-questions.md"]), ["Q-02", "Q-03"]);
  // The dashboard adds a new question right under the Last updated line.
  const text = "# Open questions\nLast updated: 2026-12-03 · chat\n\nQ-09 · new\n## Open\n- Q-01 · a\n## Asked\n- Q-02 · b\n"
    + "## Answered (answer kept)\n- Q-03 · c\n## Deferred\n- Q-04 · d\n## **Set aside by the team**\n- Q-05 · e\n## Something else\n- Q-06 · f";
  same(ids(text), ["Q-09", "Q-01", "Q-02", "Q-04", "Q-06"]);
  same(d.openQuestionLines(d.template("open-questions.md")), []);
});

check("allergy states", () => {
  const state = (text) => d.allergyState(text).state;
  same(d.allergyState(fixture("medications.md")), { state: "listed", value: "penicillin" });
  assert.equal(state(d.parseSingle(single).files["medications.md"]), "listed");
  const rows = {
    "listed": ["Allergies: penicillin", "**Allergies:** penicillin", "- Allergy: latex", "allergies : sulfa drugs",
      "Allergies: penicillin (reaction not recorded)", "Allergies: no drug allergies, but peanuts",
      "Allergies: none known to food; penicillin gives hives", "Allergies: nonsteroidal pain relievers",
      "Allergies: not recorded\nAllergies: penicillin", "Allergies: none known\nAllergies: penicillin"],
    "none-known": ["Allergies: none known (reported 2026-12-03)", "Allergies: none", "Allergies: No known drug allergies.", "Allergies: NKDA"],
    "not-recorded": ["Allergies: not recorded", "**Allergies:** not recorded", "Allergies:", "", d.template("medications.md")],
    "check": ["Allergies: not recorded\n- told the ER about a penicillin allergy", "## Allergies\n- penicillin",
      "Allergies: not recorded\nAllergies (previous): penicillin"],
  };
  for (const [want, texts] of Object.entries(rows)) for (const text of texts) assert.equal(state(text), want, text);
});

// The headers of a record from the Hebrew edition, as escapes so this file stays in one alphabet.
const old = {
  title: "\u05d4\u05e8\u05e9\u05d5\u05de\u05d4 \u05e9\u05dc\u05d9",
  updated: "\u05e2\u05d5\u05d3\u05db\u05df \u05dc\u05d0\u05d7\u05e8\u05d5\u05e0\u05d4: 02.08.2026",
  allergies: "\u05d0\u05dc\u05e8\u05d2\u05d9\u05d5\u05ea",
  none: "\u05d0\u05d9\u05df \u05d9\u05d3\u05d5\u05e2\u05d5\u05ea (\u05e0\u05de\u05e1\u05e8 02.08.2026)",
  missing: "\u05dc\u05d0 \u05ea\u05d5\u05e2\u05d3",
  sections: [
    "\u05d4\u05e4\u05e8\u05d5\u05e4\u05d9\u05dc \u05e9\u05dc\u05d9",
    "\u05ea\u05e8\u05d5\u05e4\u05d5\u05ea",
    "\u05e6\u05d9\u05e8 \u05d4\u05d6\u05de\u05df",
    "\u05d9\u05d5\u05de\u05df \u05ea\u05e1\u05de\u05d9\u05e0\u05d9\u05dd",
    "\u05e9\u05d0\u05dc\u05d5\u05ea \u05e4\u05ea\u05d5\u05d7\u05d5\u05ea",
    "\u05de\u05de\u05e6\u05d0\u05d9\u05dd \u05de\u05d0\u05e0\u05e9\u05d9 \u05de\u05e7\u05e6\u05d5\u05e2",
    "\u05ea\u05d9\u05d1\u05ea \u05e7\u05dc\u05d9\u05d8\u05d4",
  ],
};

check("a record with the old headings reads, and is written with English ones", () => {
  const text = [`# ${old.title}`, old.updated, ""].concat(old.sections.flatMap((name, i) => [
    `## ${name}`, "about line", old.updated, i === 1 ? `${old.allergies}: ${old.none}` : "", `- entry ${i}`, "",
  ])).join("\n");
  const { files, lead } = d.parseSingle(text);
  same(Object.keys(files), d.RECORDS);
  assert.equal(lead, "");
  d.RECORDS.forEach((file, i) => assert.ok(d.entryLines(files[file]).includes(`- entry ${i}`), file));
  assert.equal(d.allergyState(files["medications.md"]).state, "none-known");
  assert.equal(d.allergyState(`${old.allergies}: ${old.missing}`).state, "not-recorded");
  assert.equal(d.allergyState(`${old.allergies}: penicillin`).state, "listed");
  const saved = d.buildSingle(files, lead, "2026-12-04");
  assert.deepEqual(saved.match(/^##? .+$/gm), ["# My record", ...d.RECORDS.map((f) => `## ${d.FILE_TO_SECTION[f]}`)]);
});

const targets = {
  "Symptoms": "symptoms.md", "Timeline": "timeline.md", "Medications": "medications.md", "Questions": "open-questions.md",
  "Inbox": "inbox.md", "Profile": "profile.md", "Findings": "professional-review.md",
};

check("an update block with seven targets maps all seven", () => {
  const block7 = ["◇ Update from the chat · 2026-12-03", ...Object.keys(targets).map((t, i) => `${t} + · 2026-12-03 · entry ${i}`)].join("\n");
  const { items, orphans } = d.parseSync(block7);
  same(items.map((p) => p.file), Object.values(targets));
  same(items.map((p) => p.entry), items.map((p, i) => `2026-12-03 · entry ${i}`));
  same(orphans, []);
  const near = { "Meds": "medications.md", "Medicines": "medications.md", "Open questions": "open-questions.md",
    "Symptom log": "symptoms.md", "- **Timeline**": "timeline.md", "inbox": "inbox.md", "symptoms.md": "symptoms.md" };
  for (const [name, file] of Object.entries(near)) same(d.parseSync(`${name} + · x`).items.map((p) => p.file), [file], name);
});

check("a line that can't be read is shown, not dropped", () => {
  same(d.parseSync("Billing + · a\nSymptoms: headache\nHere is your block.").orphans, ["Billing + · a", "Symptoms: headache"]);
  same(d.parseSync("constructor + · a").orphans, ["constructor + · a"]);
});

const save = html.match(/async function flushSingle\(\)[\s\S]*?(?=\nasync function loadAll)/);
assert.ok(save, "the save functions are missing from package/dashboard.html");
for (const single of [false, true]) {
  const box = vm.runInNewContext(`var files={'symptoms.md':'old'}, singleFile=${single}, singleLead='', broken=true, saved=null;
    function buildSingle(f){ return f['symptoms.md']; } function today(){ return ''; } function toast(){}
    var dir={getFileHandle:async function(){ return {createWritable:async function(){ if(broken) throw new Error('no');
      return {write:async function(t){ saved=t; }, close:async function(){}}; }}; }};
    ${save[0]}
    ;({run:async function(){ var failed=false; try{ await write('symptoms.md','new',true); }catch(e){ failed=true; }
      var kept=files['symptoms.md']; broken=false; await write('symptoms.md','new',true);
      return [failed, kept, saved, files['symptoms.md']]; }})`);
  const got = await box.run();
  check(`a save that fails can be tried again, ${single ? "one file" : "seven files"}`, () => same(got, [true, "old", "new", "new"]));
}

const marked = (text, names = "") => d.scrubDetect(text, names).map((r) => [r.t, text.slice(r.s, r.e)]);

check("the text cleanup marks eight planted identifiers, not the clinician", () => {
  const text = `Visit summary for Jordan Ellis, date of birth 04/12/1984.
SSN 219-09-9999. Member ID: XQJ 884 201 77, group number 0043817.
Home: 418 Maple Hollow Road, Apt 6, Springfield, IL 62704. Phone (217) 555-0142, jordan.ellis@example.com.
Seen by Dr. Priya Raman at Lakeside Neurology on 2026-11-18. Jordan's next visit is Jan 12, 2027.
Sumatriptan 50 mg, blood pressure 128/82, B12 range 200-1100.`;
  same(marked(text, "Jordan Ellis"), [
    ["name", "Jordan Ellis"],
    ["dob", "04/12/1984"],
    ["ssn", "219-09-9999"],
    ["num", "XQJ 884 201 77"],
    ["num", "0043817"],
    ["addr", "418 Maple Hollow Road, Apt 6, Springfield, IL 62704"],
    ["phone", "(217) 555-0142"],
    ["email", "jordan.ellis@example.com"],
    ["name", "Jordan"],
  ]);
});

check("more shapes the text cleanup marks", () => {
  const rows = [
    ["ssn", "SSN: 219099999", "219099999"], ["ssn", "last four XXX-XX-9999 on file", "XXX-XX-9999"],
    ["mbi", "card 1EG4-TE5-MK73", "1EG4-TE5-MK73"], ["mbi", "Medicare number: 1EG4TE5MK73", "1EG4TE5MK73"],
    ["num", "MRN 5582013", "5582013"], ["num", "Claim #: 26-338812-A", "26-338812-A"], ["num", "Account 7719302", "7719302"],
    ["num", "Medical record number\n884213", "884213"], ["num", "Medicaid ID AB12345C", "AB12345C"],
    ["dob", "DOB: April 12, 1984", "April 12, 1984"], ["dob", "D.O.B. 1984-04-12", "1984-04-12"],
    ["phone", "call 217-555-0142", "217-555-0142"], ["phone", "+1 217.555.0142", "+1 217.555.0142"], ["phone", "cell: 555-0142", "555-0142"],
    ["addr", "PO Box 118, Springfield, IL 62704", "PO Box 118, Springfield, IL 62704"], ["addr", "ZIP 62704", "62704"],
    ["addr", "at 22 W 86th St", "22 W 86th St"], ["addr", "12 Oak Dr, Dayton, Ohio 45402", "12 Oak Dr, Dayton, Ohio 45402"],
  ];
  for (const [type, text, want] of rows) same(marked(text), [[type, want]], text);
  same(marked("JORDAN and jordan\u2019s sister, Jordana", "Jordan"), [["name", "JORDAN"], ["name", "jordan"]]);
  same(marked("Will said it will help", "Will"), [["name", "Will"]]);
});

check("ordinary record text stays unmarked", () => {
  for (const file of d.RECORDS.filter((f) => f !== "profile.md")) same(marked(fixture(file)), [], file);
  for (const text of ["Visit notes 2026-12-03", "Patient no longer takes 20 mg", "Dec 3 follow up with Dr. Lopez",
    "In the US, call or text 988, or call 911", "took 2 pills on the way", "Case 2026-12-03", "group identified 40 people"]) {
    same(marked(text), [], text);
  }
});

check("names come from the profile", () => {
  same(d.subjectNames(fixture("profile.md")), ["Jordan Ellis"]);
  same(d.subjectNames("- **Name:** Ana Ruiz (she keeps her own record)\nMaintained by: Leo Ruiz\nSharing name: Bluebird\nAbout: living with migraines"), ["Ana Ruiz", "Leo Ruiz"]);
  same(d.subjectNames("- For: self\n- Display name: \u2014 (not yet given)"), []);
});

check("dates are YYYY-MM-DD", () => {
  assert.equal(d.today(new Date(2026, 11, 3)), "2026-12-03");
  assert.match(d.today(), /^\d{4}-\d{2}-\d{2}$/);
});

if (!process.exitCode) console.log(`dash_check.mjs: ok, ${count} checks`);
