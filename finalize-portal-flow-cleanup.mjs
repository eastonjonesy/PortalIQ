const fs = await import("node:fs/promises");

const repo = "C:/Users/easto/Documents/Codex/2026-05-10/i-need-to-make-a-website";
const indexPath = `${repo}/index.html`;
const stylesPath = `${repo}/styles.css`;

let html = await fs.readFile(indexPath, "utf8");

html = html.replace(
  /<header class="topbar">[\s\S]*?<\/header>/,
  `    <header class="topbar">
      <a class="brand" href="#top" aria-label="Portal IQ">
        <span class="brand-mark">IQ</span>
        <span>Portal IQ</span>
      </a>
      <nav class="nav" aria-label="Primary navigation">
        <a href="#finder" data-nav-tab="overview">Overview</a>
        <a href="#finder" data-nav-tab="roster">Roster/Transfers</a>
        <a href="#finder" data-nav-tab="coaches">Coaches</a>
      </nav>
    </header>`,
);

html = html.replaceAll("schoolâ€™s", "school's").replaceAll("school’s", "school's");

await fs.writeFile(indexPath, html);

let styles = await fs.readFile(stylesPath, "utf8");

styles = styles.replace(/body\.account-required \.topbar,\r?\nbody\.account-required main \{\r?\n  display: none;\r?\n\}\r?\n\r?\n/, "");
styles = styles.replace(/,\r?\n\.comment-form,\r?\n\.comment-feed/g, "");
styles = styles.replace(/,\r?\n\s*\.comments-grid/g, "");
styles = styles.replace(/,\r?\n\s*\.comment-actions,\r?\n\s*\.feed-heading/g, "");
styles = styles.replace(/\r?\n\s*\.comments-grid \{\r?\n\s*grid-template-columns: repeat\(2, 1fr\);\r?\n\s*\}/g, "");
styles = styles.replace(/\r?\n\s*\.account-summary \{[\s\S]*?\r?\n\s*\}/g, "");

await fs.writeFile(stylesPath, styles);
