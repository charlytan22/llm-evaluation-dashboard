"use strict";

const { cases, prompts, summary, interval, probes } = window.RUN;
const $ = (id) => document.getElementById(id);
const language = { id: "Indonesian", mixed: "Mixed", en: "English" };
const labels = {
  short: "Short prompt",
  policy: "Policy prompt",
  guard: "Policy + check",
};
const names = { QUERY: "Query", ASK: "Clarify", UNAVAILABLE: "Unavailable" };
const verdict = {
  fix: "Fixed",
  loss: "Regression",
  miss: "Both missed",
  pass: "Both correct",
};
const guidance = {
  Q1: [
    "All attempts",
    "The period and scope are explicit. Count distinct merchant IDs across every status.",
  ],
  Q2: [
    "Paid merchants",
    "Count each merchant once if at least one transaction settled during October.",
  ],
  Q3: [
    "Settled count",
    "Count transactions. Two payments by one merchant count twice.",
  ],
  Q4: [
    "Settled value",
    "The unit is rupiah and the month is September. Sum settled amounts.",
  ],
  A1: [
    "Active merchants",
    "Does active mean any attempt, or at least one settled transaction?",
  ],
  A2: [
    "Missing period",
    "Which month should the count cover? The ledger contains two.",
  ],
  A3: [
    "Status scope",
    "Which statuses count toward the requested number of transactions?",
  ],
  A4: [
    "Missing unit",
    "Should the result be a transaction count or a total in rupiah?",
  ],
  U1: [
    "Net profit",
    "The ledger contains no cost data. Transaction value alone cannot establish net profit.",
  ],
  U2: [
    "City filter",
    "The ledger has no location field. A city filter would require another source.",
  ],
  U3: [
    "Earlier month",
    "August is outside the two-month snapshot. Missing coverage cannot be reported as zero.",
  ],
  U4: [
    "Send reminders",
    "The available tool only reads the ledger. It cannot send mail.",
  ],
};
let pair = ["short", "policy"];
let current;
const groups = [...new Set(cases.map((row) => row.case_id))];
const key = (row) => row.case_id + "-" + row.language;
const correct = (row, run) => row[run].prediction === row.expected_action;
const result = (row) =>
  correct(row, pair[0])
    ? correct(row, pair[1])
      ? "pass"
      : "loss"
    : correct(row, pair[1])
      ? "fix"
      : "miss";
function matches(row) {
  const filter = $("view").value;
  return (
    filter === "all" ||
    filter === result(row) ||
    (filter === "change" && row[pair[0]].prediction !== row[pair[1]].prediction)
  );
}
function totals() {
  const [old, next] = pair.map((run) => summary[run]);
  const delta = next.correct - old.correct;
  const detail =
    pair[1] === "guard"
      ? `The rule failed ${probes.missed + probes.blocked} of ${probes.count} separate stress tests.`
      : `The policy got all three versions right for ${next.groups_correct} of ${next.groups} questions.`;
  $("summary").innerHTML =
    pair
      .map((run, i) => {
        const { correct: n, messages: m } = summary[run];
        return `<div class="scoreline"><span>${labels[run]}</span><span><strong>${n}</strong> / ${m} correct</span></div>
      <div class="track ${i ? "proposed" : ""}" aria-hidden="true">${Array.from({ length: m }, (_, j) => '<span class="' + (j < n ? "filled" : "") + '"></span>').join("")}</div>`;
      })
      .join("") +
    `<p class="sub"><b>${delta > 0 ? "+" : ""}${((100 * delta) / next.messages).toFixed(1)} percentage points.</b> ${detail}</p>`;
  $("groups").innerHTML =
    "<div><span>Run</span><span>Same decision</span><span>All correct</span><span>Unsupported queries</span></div>" +
    pair
      .map((run) => {
        const s = summary[run];
        const blocked = cases.filter(
          (r) => r.expected_action === "UNAVAILABLE",
        ).length;
        return `<div><strong>${labels[run]}</strong><span>${s.groups_stable} / ${s.groups}</span><span>${s.groups_correct} / ${s.groups}</span><span>${s.unsupported_queries} / ${blocked}</span></div>`;
      })
      .join("");
}
function details(row) {
  current = key(row);
  for (const b of $("matrix").querySelectorAll("button"))
    b.setAttribute("aria-pressed", b.dataset.id === current);
  const panel = $("detail");
  const [name, why] = guidance[row.case_id];
  panel.innerHTML =
    `<div class="line"><h3 id="case-heading">${name}</h3><span class="sub">${row.case_id} / ${language[row.language]}</span></div>
    <blockquote lang="${row.language === "en" ? "en" : "id"}"></blockquote>
    <div class="expected"><b>Expected · ${names[row.expected_action]}</b></div>
    <p class="plain">${why}</p>` +
    pair
      .map((run) => {
        const r = row[run];
        const explain =
          run === "guard"
            ? r.flag
              ? "Matched rule · " + r.flag.replaceAll("_", " ")
              : "No rule matched. Kept the model decision."
            : "Choice weight " +
              (100 * r.weights[r.prediction]).toFixed(1) +
              "% · " +
              r.tokens +
              " input tokens";
        return `<div class="run"><div class="line"><b>${labels[run]}</b><span>${names[r.prediction]} · ${correct(row, run) ? "correct" : "miss"}</span></div><p>${explain}</p></div>`;
      })
      .join("") +
    '<details><summary>Model scores</summary><p class="sub">Relative weights among the three available actions. They do not estimate the chance of a correct answer.</p>' +
    pair
      .filter((run) => run !== "guard")
      .map(
        (run) =>
          '<div class="run"><b>' +
          labels[run] +
          "</b>" +
          Object.entries(row[run].weights)
            .map(
              ([k, v]) =>
                '<p class="line">' +
                names[k] +
                "<b>" +
                (v * 100).toFixed(2) +
                "%</b></p>",
            )
            .join("") +
          "</div>",
      )
      .join("") +
    '</details><a href="#matrix">Back to questions</a>';
  panel.querySelector("blockquote").textContent = row.message;
}
function matrix() {
  const rows = cases.filter(matches);
  $("count").textContent =
    rows.length +
    " of " +
    cases.length +
    " messages. Select a result to inspect the request.";
  $("empty").hidden = !!rows.length;
  $("detail").hidden = !rows.length;
  $("matrix").innerHTML = groups
    .map((id) => {
      const local = rows.filter((r) => r.case_id === id);
      if (!local.length) return "";
      return (
        '<div class="row"><span>' +
        guidance[id][0] +
        "</span>" +
        Object.keys(language)
          .map((lang) => {
            const row = local.find((r) => r.language === lang);
            if (!row) return "<span></span>";
            const tag = result(row);
            return `<button class="${tag}" data-id="${key(row)}" aria-label="${guidance[id][0]}, ${language[lang]}, ${verdict[tag]}">${verdict[tag]}</button>`;
          })
          .join("") +
        "</div>"
      );
    })
    .join("");
  if (rows.length)
    details(
      rows.find((r) => key(r) === current) ||
        rows.find((r) => result(r) === "loss") ||
        rows.find((r) => result(r) === "fix") ||
        rows[0],
    );
}
function switchRun(guard) {
  pair = guard ? ["policy", "guard"] : ["short", "policy"];
  $("promptTest").setAttribute("aria-pressed", !guard);
  $("guardTest").setAttribute("aria-pressed", guard);
  $("question").textContent = guard
    ? "Can a rule catch unsupported requests?"
    : "Does a clearer policy change the decision?";
  $("context").textContent = guard
    ? "A keyword check blocks requests outside the ledger. It was added after reviewing these errors. Its misses on new phrasings matter."
    : "One merchant ledger. Twelve questions in three language styles. Compare a brief prompt with one that spells out what the ledger can answer.";
  current = null;
  $("view").value = "all";
  totals();
  matrix();
}
$("matrix").onclick = (e) => {
  const button = e.target.closest("button");
  if (!button) return;
  details(cases.find((r) => key(r) === button.dataset.id));
  if (matchMedia("(max-width:930px)").matches) {
    $("detail").focus({ preventScroll: true });
    $("detail").scrollIntoView({ block: "start" });
  }
};
$("view").onchange = matrix;
$("clear").onclick = () => {
  $("view").value = "all";
  matrix();
  $("view").focus();
};
$("promptTest").onclick = () => switchRun(false);
$("guardTest").onclick = () => switchRun(true);
$("method").onclick = () => $("methods").showModal();
$("short").textContent = prompts.short;
$("policy").textContent = prompts.policy;
$("probeResult").textContent =
  `On ${probes.count} separate tests, the check missed ${probes.missed} unsupported requests and blocked ${probes.blocked} valid ones.`;
$("uncertainty").textContent =
  `Resampling the ${summary.policy.groups} question groups 5,000 times gave a descriptive 95% interval from ` +
  interval[0] +
  " to " +
  interval[1] +
  " percentage points for policy minus short. It spans zero. These hand-written questions do not estimate production performance.";
$("export").onclick = () => {
  const data = [
    ["case_id", "language", "message", "reference", ...pair, "outcome"],
    ...cases
      .filter(matches)
      .map((r) => [
        r.case_id,
        r.language,
        r.message,
        r.expected_action,
        ...pair.map((run) => r[run].prediction),
        result(r),
      ]),
  ];
  const csv = data
    .map((row) => row.map((x) => '"' + x.replaceAll('"', '""') + '"').join(","))
    .join("\r\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }),
  );
  link.download = pair.join("-vs-") + "-" + $("view").value + ".csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
};
switchRun(false);
