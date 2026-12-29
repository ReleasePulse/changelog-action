# ReleasePulse Read-Only Changelog Export (Draft-Only Blueprint)

> **Status:** Draft-only MIT blueprint awaiting owner 1-tap approval before publishing to GitHub Marketplace.

Strictly read-only GitHub Action (`permissions: contents: read`, `pull-requests: read`) that converts merged PR metadata into a formula-injection-neutralized `releases.csv` and `CHANGELOG-draft.md` with **zero repository write scopes**, **zero secrets**, and **zero external network egress**.

## Example Workflow (`permissions: contents: read`)

```yaml
name: Export Changelog Draft
on:
  workflow_dispatch:
permissions:
  contents: read
  pull-requests: read
jobs:
  export:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: releasepulse/changelog-action@v1
        with:
          input_json: merged-prs.json
          output_csv: releases.csv
          output_md: CHANGELOG-draft.md
```

Upload `releases.csv` at [getreleasepulse.com](https://getreleasepulse.com) for deterministic pre-publish PII redaction and hosted `/c/:slug`, zero-JS `/embed/:slug`, RSS 2.0, and JSON Feed 1.1 publishing.

*ReleasePulse is not SOC 2 Type II or ISO 27001 certified; deterministic redaction is a technical guardrail, not a compliance attestation.*
