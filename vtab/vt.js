// Source of truth: CONFIG (links), ICONS, and page rendering.
const CONFIG = {
  bookmarks: [
    { label: "Gmail", url: "https://mail.google.com", icon: "at-sign" },
    { label: "Proton", url: "https://proton.me", icon: "shield" },
    {
      label: "Calendar",
      url: "https://calendar.google.com",
      icon: "calendar",
    },
    { label: "YouTube", url: "https://youtube.com", icon: "video" },
    {
      label: "Reddit",
      url: "https://reddit.com",
      icon: "message-circle",
    },
    { label: "Twitter", url: "https://x.com", icon: "x" },
    { label: "Obsidian", url: "obsidian://open", icon: "notebook-pen" },
    { label: "MetaMask", url: "https://metamask.com", icon: "mask" },
  ],

  rows: [
    { label: "History", icon: "history", url: "chrome://history" },
    {
      label: "AI",
      icon: "sparkles",
      links: [
        {
          label: "ChatGPT",
          url: "https://chatgpt.com",
          icon: "message-circle",
        },
        { label: "Claude", url: "https://claude.com", icon: "sparkles" },
        {
          label: "Gemini",
          url: "https://gemini.google.com",
          icon: "star",
        },
        { label: "Lyber", url: "https://lyber.ai", icon: "waves" },
        {
          label: "Abliteration",
          url: "https://abliteration.ai",
          icon: "atom",
        },
        {
          label: "Deepseek",
          url: "https://chat.deepseek.com",
          icon: "fish",
        },
        { label: "Kimi", url: "https://kimi.ai", icon: "bot" },
      ],
    },
    {
      label: "Tools",
      icon: "wrench",
      links: [
        { label: "Context", url: "https://context.dev", icon: "layers" },
        { label: "Exa", url: "https://exa.ai", icon: "globe" },
        {
          label: "Arxiv",
          url: "https://arxiv.org",
          icon: "graduation-cap",
        },
        {
          label: "Google Colab",
          url: "https://colab.research.google.com/",
          icon: "flask",
        },
        {
          label: "Pebble Labs",
          url: "https://pebblelabs.org",
          icon: "hexagon",
        },
      ],
    },
    {
      label: "Guides",
      icon: "book-open",
      links: [
        {
          label: "MDN",
          url: "https://developer.mozilla.org",
          icon: "book-open",
        },
        { label: "DevDocs", url: "https://devdocs.io", icon: "code" },
        {
          label: "ArchWiki",
          url: "https://wiki.archlinux.org",
          icon: "terminal",
        },
      ],
    },
  ],

  quick: [
    { label: "Docs", url: "https://docs.google.com" },
    { label: "GitHub", url: "https://github.com" },
    { label: "GitLab", url: "https://gitlab.com" },
    { label: "Codeberg", url: "https://codeberg.org" },
    { label: "Drive", url: "https://drive.google.com" },
  ],
};

const ICONS = {
  history:
    '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
  sparkles:
    '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',
  wrench:
    '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"/>',
  "book-open":
    '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  "chevron-down": '<path d="m6 9 6 6 6-6"/>',
  "file-text":
    '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/>',
  video:
    '<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
  code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
  globe:
    '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
  layers:
    '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
  terminal: '<path d="M12 19h8"/><path d="m4 17 6-6-6-6"/>',
  "message-circle":
    '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',
  calendar:
    '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>',
  "at-sign":
    '<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>',
  shield:
    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  mask: '<path d="M18 11c-1.5 0-2.5.5-3 2"/><path d="M4 6a2 2 0 0 0-2 2v4a5 5 0 0 0 5 5 8 8 0 0 1 5 2 8 8 0 0 1 5-2 5 5 0 0 0 5-5V8a2 2 0 0 0-2-2h-3a8 8 0 0 0-5 2 8 8 0 0 0-5-2z"/><path d="M6 11c1.5 0 2.5.5 3 2"/>',
  "notebook-pen":
    '<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>',
  waves:
    '<path d="M2 12q2.5 2 5 0t5 0 5 0 5 0"/><path d="M2 19q2.5 2 5 0t5 0 5 0 5 0"/><path d="M2 5q2.5 2 5 0t5 0 5 0 5 0"/>',
  atom: '<circle cx="12" cy="12" r="1"/><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"/><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"/>',
  fish: '<path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z"/><path d="M18 12v.5"/><path d="M16 17.93a9.77 9.77 0 0 1 0-11.86"/><path d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"/><path d="M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4"/><path d="m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98"/>',
  bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  "graduation-cap":
    '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  flask:
    '<path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"/><path d="M6.453 15h11.094"/><path d="M8.5 2h7"/>',
  hexagon:
    '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>',
};

function icon(name, cls) {
  const d = ICONS[name] || ICONS["globe"];
  return `<svg class="${cls || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"
    aria-hidden="true" focusable="false">${d}</svg>`;
}

document.getElementById("bookmarks").innerHTML = CONFIG.bookmarks
  .map(
    (b) =>
      `<a class="bm" href="${b.url}">${icon(b.icon)}<span>${b.label}</span></a>`,
  )
  .join("");

document.getElementById("rows").innerHTML = CONFIG.rows
  .map((r, i) => {
    if (r.links) {
      const subId = `sub-${i}`;
      const sub = r.links
        .map(
          (l) =>
            `<a href="${l.url}">${icon(l.icon)}<span>${l.label}</span></a>`,
        )
        .join("");
      return `<div class="row" data-row="${i}">
      <button aria-expanded="false" aria-controls="${subId}">${icon(r.icon, "lead")}<span>${r.label}</span>${icon("chevron-down", "chev")}</button>
      <div class="sub" id="${subId}"><div class="sub-inner">${sub}</div></div>
    </div>`;
    }
    return `<div class="row"><a href="${r.url}">${icon(r.icon, "lead")}<span>${r.label}</span></a></div>`;
  })
  .join("");

document.getElementById("quick").innerHTML = CONFIG.quick
  .map((q) => `<a href="${q.url}">${q.label}</a>`)
  .join("");

const rowsEl = document.getElementById("rows");
function setRow(row, open) {
  row.classList.toggle("open", open);
  const btn = row.querySelector("button");
  if (btn) btn.setAttribute("aria-expanded", String(open));
}
rowsEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  const row = e.target.closest(".row[data-row]");
  if (!btn || !row) return;
  const wasOpen = row.classList.contains("open");
  rowsEl.querySelectorAll(".row.open").forEach((x) => setRow(x, false));
  if (!wasOpen) setRow(row, true);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape")
    rowsEl.querySelectorAll(".row.open").forEach((x) => setRow(x, false));
});
