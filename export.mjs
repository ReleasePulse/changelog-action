import fs from "node:fs";

const FORMULA_PREFIX = /^[=+\-@\t\r]/;
const MAX_ITEMS = 200;

export function neutralizeCsvCell(value) {
  const str = String(value ?? "").replace(/\r?\n/g, " ").trim();
  const safe = FORMULA_PREFIX.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function exportReleases(items) {
  if (!Array.isArray(items)) {
    throw new Error("Input must be a JSON array of release items.");
  }
  const capped = items.slice(0, MAX_ITEMS);
  const csvRows = ["date,category,title,reference"];
  const mdLines = ["# Changelog Draft", ""];

  for (const item of capped) {
    const date = String(item?.date ?? "").slice(0, 10) || "1970-01-01";
    const category = String(item?.category ?? "Changed").replace(/<[^>]*>/g, "").trim() || "Changed";
    const title = String(item?.title ?? "").replace(/<[^>]*>/g, "").trim();
    const ref = String(item?.reference ?? "").replace(/<[^>]*>/g, "").trim();
    if (!title) continue;
    csvRows.push([date, category, title, ref].map(neutralizeCsvCell).join(","));
    mdLines.push(`- **${category}** (${date}): ${title}${ref ? ` (${ref})` : ""}`);
  }

  return {
    csv: csvRows.join("\n") + "\n",
    markdown: mdLines.join("\n") + "\n",
    count: csvRows.length - 1,
  };
}

if (process.argv[1] && process.argv[1].endsWith("export.mjs") && process.env.INPUT_INPUT_JSON) {
  const raw = JSON.parse(fs.readFileSync(process.env.INPUT_INPUT_JSON, "utf8"));
  const { csv, markdown } = exportReleases(raw);
  fs.writeFileSync(process.env.INPUT_OUTPUT_CSV || "releases.csv", csv, "utf8");
  fs.writeFileSync(process.env.INPUT_OUTPUT_MD || "CHANGELOG-draft.md", markdown, "utf8");
}
