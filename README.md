# JurisAtlas Web Microsite (`jurisatlas.github.io`)

The calm, non-technical front-door website for **[JurisAtlas](https://github.com/jurisatlas)** — designed for lawyers, legal researchers, and law-firm IT teams.

Live URL (GitHub Pages): **https://jurisatlas.github.io**

## Highlights

- **Zero dependencies & zero build step:** Pure static `index.html`, `styles.css`, `app.js`, and `data/jurisdictions.json`.
- **Works everywhere:** Opens cleanly on GitHub Pages, on any local static server (`python -m http.server`), and even directly from disk (`file://`) for offline or classroom demos.
- **Bilingual UI (English / Türkçe)** and **Light / Dark editorial theme toggle**.
- **Interactive Legal Demo:** Preview structured citation verification (`VERIFIED_OFFICIAL_RECORD` vs `UNCONFIRMED_WEB_MATCH`) on US Federal (`42 U.S.C. § 1983`), EU GDPR (`CELEX:32016R0679`), and New Zealand (`legislation.govt.nz`) queries.
- **Interactive 43-Jurisdiction Setup Builder:** Search, region filters, 1-click regional presets (`Common Law`, `EU + UK + CH`, `DACH`, `Nordics`, `Western Balkans`, `Türkiye + EU`, `All 43`), 3-tier court hierarchy explorer, and tailored non-technical setup guides for Claude Desktop (`.mcpb`), Cursor (`cursor://` deep link), VS Code (`vscode:mcp/install` deep link), and direct 1-file auto-downloading Windows (`.bat`) / macOS (`.command`) Visual Setup Wizards (no ZIP extraction needed) for Windsurf, Google Antigravity, LM Studio, and OpenAI Codex CLI.
- **Plain-Language "How MCP Works & Direct MCP Links" Guide:** Explains `.mcpb`, 1-click Cursor/VS Code deep links, local `mcpServers` JSON directly from GitHub, and optional live `https://.../mcp` hosting via FastMCP Cloud or Render.
- **Law Firm IT & Security Section:** Clear "What It Touches vs. Never Touches" table, local-to-official data flow overview, inspectable allowlist of official public domains, and MIT / `SECURITY.md` links.

## Local Preview

Open `index.html` directly in any modern browser, or start a local static server:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Adding a New Jurisdiction

All jurisdiction counts, region filters, search results, court modals, and setup links are data-driven from [`data/jurisdictions.json`](data/jurisdictions.json) (currently 43 jurisdictions, including Türkiye `tr` with its 24 judicial & regulatory modules). To add another jurisdiction, append one object to the `jurisdictions` array in `data/jurisdictions.json` (and mirror it in the offline `file://` fallback block in `app.js`):

```json
{
  "code": "tr",
  "repo": "tr-legal-mcp",
  "name": "Türkiye",
  "name_tr": "Türkiye",
  "region": "western_balkans",
  "group": "Türkiye",
  "citation_example": "Yargıtay HGK E. 2023/123 K. 2024/45 or 6098 s. TBK m. 112",
  "legislation": {
    "name": "Mevzuat Bilgi Sistemi (mevzuat.gov.tr)",
    "url": "https://www.mevzuat.gov.tr"
  },
  "caselaw": {
    "name": "Yargıtay, Danıştay & Anayasa Mahkemesi Karar Portalları",
    "url": "https://karararama.yargitay.gov.tr"
  },
  "courts": ["Anayasa Mahkemesi", "Yargıtay", "Danıştay", "Bölge Adliye Mahkemeleri"],
  "court_hierarchy": {
    "tier_1_first_instance": "Asliye Hukuk / Ceza, Sulh, İş, Ticaret, Tüketici & İdare Mahkemeleri",
    "tier_2_appellate_regional": "Bölge Adliye Mahkemeleri (BAM) & Bölge İdare Mahkemeleri (BİM)",
    "tier_3_supreme_constitutional": "Anayasa Mahkemesi (AYM), Yargıtay & Danıştay",
    "tiered_database_name": "UYAP Emsal, Yargıtay, Danıştay & AYM Karar Portalları",
    "tiered_database_url": "https://emsal.uyap.gov.tr"
  },
  "domains": ["www.mevzuat.gov.tr", "karararama.yargitay.gov.tr", "emsal.uyap.gov.tr"],
  "repo_url": "https://github.com/jurisatlas/tr-legal-mcp"
}
```

## License

Released under the [MIT License](LICENSE).
