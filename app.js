// Shared header, footer and helpers for every page.

const SITE = {
  name: "The Undergrad-Before Review",
  tagline: "An open preprint archive for high school research",
  founders: "Dhruv Jha & Heram Nagabhairu",
};

// Light or dark follows the device setting.
(function theme() {
  const dark = matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
})();

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Small inline icon set (stroke icons, 24px grid).
const ICON_PATHS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  up: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9Z" fill="currentColor" stroke="none"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  download: '<path d="M12 3v12M6 11l6 6 6-6M4 21h16"/>',
  flag: '<path d="M4 21V4M4 4h13l-2 4 2 4H4"/>',
  file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6"/>',
  upload: '<path d="M12 16V4M6 9l6-6 6 6M4 21h16"/>',
  flame: '<path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8a7 7 0 0 0 7 7Z"/>',
  sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  school: '<path d="m3 9 9-5 9 5-9 5-9-5Z"/><path d="M7 11v5c0 1.5 2.5 3 5 3s5-1.5 5-3v-5"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  book: '<path d="M4 19V5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2Zm0 0a2 2 0 0 0 2 2h13"/><path d="M9 7h6"/>',
};
const icon = (name) =>
  `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ""}</svg>`;

// Each subject gets a colour (hue) and an emoji for tiles.
const SUBJECT_STYLE = {
  "Humanities": [262, "📜"], "History": [28, "🏛️"], "Social Sciences": [200, "🌐"], "Psychology": [290, "🧠"],
  "Economics & Business": [150, "📈"], "Biology": [130, "🧬"], "Chemistry": [180, "⚗️"], "Physics": [225, "⚛️"],
  "Environmental Science": [100, "🌱"], "Medicine & Health": [350, "🩺"], "Mathematics": [245, "∑"],
  "Computer Science": [210, "💻"], "Engineering": [35, "⚙️"], "Arts & Music": [320, "🎨"], "Education": [50, "🎓"],
  "Other": [230, "✦"],
};
const subjectHue = (s) => (SUBJECT_STYLE[s] || [250])[0];
const subjectEmoji = (s) => (SUBJECT_STYLE[s] || [0, "✦"])[1];
// A stable identifier used in citations, e.g. UBR-2026-5B5768
function paperCode(p) {
  const year = p.year || new Date(p.createdAt * 1000).getFullYear();
  const suffix = String(p.id).split("-").pop().toUpperCase();
  return `UBR-${year}-${suffix}`;
}
const subjectPill = (s) => `<span class="subj subj-pill" style="--h:${subjectHue(s)}">${esc(s)}</span>`;

function hashHue(s) { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 360; return h; }
function initials(name) {
  const first = String(name || "").split(/,|&| and /)[0].trim().split(/\s+/);
  return ((first[0] || "?")[0] + (first.length > 1 ? first[first.length - 1][0] : "")).toUpperCase();
}
const avatar = (name) => `<span class="avatar" style="--ah:${hashHue(name)}">${esc(initials(name))}</span>`;

async function api(path, options = {}) {
  const res = await fetch(path, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    body: options.body && typeof options.body !== "string" ? JSON.stringify(options.body) : options.body,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Something went wrong.");
  return data;
}

function voterId() {
  let id = localStorage.getItem("cr.voter");
  if (!id) {
    id = crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now();
    localStorage.setItem("cr.voter", id);
  }
  return id;
}

function timeAgo(seconds) {
  const s = Date.now() / 1000 - seconds;
  if (s < 60) return "just now";
  const units = [["y", 31536000], ["mo", 2592000], ["w", 604800], ["d", 86400], ["h", 3600], ["m", 60]];
  for (const [u, n] of units) if (s >= n) return `${Math.floor(s / n)}${u} ago`;
}

const fmt = (n) => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + "k" : String(n);
const paperUrl = (p) => `paper.html?id=${encodeURIComponent(p.id)}`;
const schoolUrl = (s) => `explore.html?school=${encodeURIComponent(s)}`;

const postedDate = (seconds) =>
  new Date(seconds * 1000).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

// One paper in a listing: title, who wrote it, a short abstract, then plain details.
function card(p) {
  const el = document.createElement("article");
  el.className = "card";
  const counts = [];
  if (p.upvotes) counts.push(`${fmt(p.upvotes)} upvote${p.upvotes === 1 ? "" : "s"}`);
  if (p.views) counts.push(`${fmt(p.views)} read${p.views === 1 ? "" : "s"}`);
  el.innerHTML = `
    <h3><a href="${paperUrl(p)}">${esc(p.title)}</a></h3>
    <p class="byline">${esc(p.authors)}, <a href="${schoolUrl(p.school)}">${esc(p.school)}</a></p>
    <p class="abstract">${esc(p.abstract)}</p>
    <p class="foot">${esc(p.subject)} · ${esc(p.type)} · Posted ${postedDate(p.createdAt)}${counts.length ? " · " + counts.join(", ") : ""}${p.pick ? ' · <span class="pick">Curators’ pick</span>' : ""}</p>`;
  return el;
}

function emptyBox(html, ico = "file") {
  const d = document.createElement("div");
  d.className = "empty";
  d.innerHTML = html;
  return d;
}

function skeletons(id, n = 3) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = Array.from({ length: n }, () => '<div class="skeleton"></div>').join("");
}

(function shell() {
  const page = document.body.dataset.page;
  const link = (href, key, label) => `<a href="${href}"${key === page ? ' aria-current="page"' : ""}>${label}</a>`;
  const header = document.createElement("header");
  header.className = "topbar";
  header.innerHTML = `<div class="wrap">
      <a class="logo" href="index.html">${esc(SITE.name)}</a>
      <nav class="topnav">${link("explore.html", "explore", "Browse")}${link("post.html", "post", "Post a paper")}${link("about.html", "about", "About")}</nav>
      <span class="spacer"></span>
      <form action="explore.html" class="top-search" role="search">
        <input name="q" type="search" placeholder="Search" aria-label="Search papers" id="top-q" /></form>
    </div>`;
  document.body.prepend(header);

  const footer = document.createElement("footer");
  footer.innerHTML = `<div class="wrap">
      <p>${esc(SITE.name)} is run by ${esc(SITE.founders)}, two students who wanted somewhere for high school research to live after it’s graded.
        Papers here are preprints posted by their authors; they are not peer reviewed or formally published.
        Not affiliated with the College Board.</p>
      <p><a href="about.html">About</a> · <a href="about.html#guidelines">Posting guidelines</a> · <a href="post.html">Post a paper</a> · <a href="explore.html">Browse</a></p>
    </div>`;
  document.body.append(footer);
  document.title = document.title ? `${document.title} · ${SITE.name}` : SITE.name;
})();
