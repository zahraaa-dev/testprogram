"use strict";

/* #thegoatedwebsiteofalltime
   A small database for college applications, internship applications,
   and financial aid — with sticky notes per section and a checklist
   on every application. Data lives in localStorage. */

const SECTIONS = {
  home: {
    label: "Main Page",
    subtitle: "Everything at a glance — deadlines, applications, checklists, and portfolio, condensed into widgets.",
    kicker: "Welcome back",
    notesHint: "General sticky notes — anything that doesn't belong to one page.",
    statuses: [],
    starterChecklist: [],
    isHome: true,
  },
  college: {
    label: "College Applications",
    kicker: "Applications",
    subtitle: "Your college application database — schools, deadlines, essays, and checklists.",
    nameLabel: "College / university name",
    namePlaceholder: "e.g. State University",
    detailLabel: "Major / program",
    detailPlaceholder: "e.g. Computer Science",
    addLabel: "+ Add college",
    notesHint: "Sticky notes for your college applications — deadlines, essay ideas, questions to ask.",
    statuses: ["Researching", "In progress", "Submitted", "Accepted", "Waitlisted", "Rejected", "Enrolled"],
    starterChecklist: [
      "Create application account",
      "Write personal statement / essays",
      "Request recommendation letters",
      "Send transcripts",
      "Send test scores (if needed)",
      "Pay application fee / request waiver",
      "Submit application",
      "Check portal for missing items",
    ],
  },
  internship: {
    label: "Internship Applications",
    kicker: "Applications",
    subtitle: "Your internship application database — companies, roles, deadlines, and checklists.",
    nameLabel: "Company / organization",
    namePlaceholder: "e.g. Acme Labs",
    detailLabel: "Role / position",
    detailPlaceholder: "e.g. Software Engineering Intern (Summer)",
    addLabel: "+ Add internship",
    notesHint: "Sticky notes for your internship hunt — contacts, referrals, interview prep.",
    statuses: ["Researching", "In progress", "Applied", "Interviewing", "Offer", "Rejected", "Accepted"],
    starterChecklist: [
      "Tailor resume for this role",
      "Write cover letter (if needed)",
      "Ask for a referral",
      "Submit application",
      "Prepare for interview",
      "Send thank-you note",
      "Follow up if no reply in 2 weeks",
    ],
  },
  aid: {
    label: "Financial Aid",
    kicker: "Applications",
    subtitle: "Your financial aid database — FAFSA, scholarships, grants, and renewal dates.",
    nameLabel: "Program / scholarship name",
    namePlaceholder: "e.g. FAFSA, Local Rotary Scholarship",
    detailLabel: "Amount / type",
    detailPlaceholder: "e.g. $2,500 scholarship, grant, loan",
    addLabel: "+ Add aid item",
    notesHint: "Sticky notes for financial aid — documents to gather, amounts, renewal dates.",
    statuses: ["Researching", "In progress", "Submitted", "Awarded", "Denied", "Renewal due"],
    starterChecklist: [
      "Check eligibility requirements",
      "Gather documents (tax forms, ID, etc.)",
      "Complete the application form",
      "Write required essay (if any)",
      "Submit before the deadline",
      "Confirm receipt / check status",
      "Note renewal requirements",
    ],
  },
  portfolio: {
    label: "My Portfolio",
    kicker: "Profile",
    subtitle: "Document your projects, research, extracurriculars, past internships, and accomplishments — so they're ready when college applications ask.",
    nameLabel: "Title",
    namePlaceholder: "e.g. Robotics club — regional finalist",
    detailLabel: "Organization / role",
    detailPlaceholder: "e.g. Lincoln High Robotics, Team Captain",
    addLabel: "+ Add portfolio item",
    dateLabel: "Date",
    statusLabel: "Category",
    linkLabel: "Link (paper, project page, certificate, etc.)",
    notesLabel: "Description — what you did and what you achieved",
    notesHint: "Sticky notes for your portfolio — achievements to write up, photos to find, people to ask for proof.",
    statuses: ["Project", "Research Paper", "Extracurricular", "Past Internship", "Award / Accomplishment", "Volunteering", "Other"],
    starterChecklist: [],
    isPortfolio: true,
  },
};

/* Sticky-note colors are stored as hex values. The preset swatches are
   quick picks; the color wheel (native color input) allows any RGB color.
   Older notes saved with color names still work via LEGACY_NOTE_COLORS. */
const NOTE_COLORS = [
  "#fff3a6", "#ffd6e0", "#c9e4ff", "#cdf0cd", "#e4d6ff", "#ffe0b8",
  "#ffc9c9", "#b8f1e8", "#d9f99d", "#fbcfe8", "#bfdbfe", "#e7e5e4",
];
const LEGACY_NOTE_COLORS = {
  yellow: "#fff3a6", pink: "#ffd6e0", blue: "#c9e4ff",
  green: "#cdf0cd", purple: "#e4d6ff",
};
let openPickerNoteId = null;

function noteColorValue(note) {
  if (/^#[0-9a-f]{6}$/i.test(note.color ?? "")) return note.color;
  return LEGACY_NOTE_COLORS[note.color] ?? NOTE_COLORS[0];
}

/* Dark text on light notes, white text on dark custom colors. */
function noteTextColor(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.55 ? "#1d2433" : "#ffffff";
}
const STORAGE_KEY = "application-hq-v1";

let state = load();
let currentSection = "home";

function emptyState() {
  return {
    entries: { college: [], internship: [], aid: [], portfolio: [] },
    notes: { home: [], college: [], internship: [], aid: [], portfolio: [] },
  };
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw);
    const base = emptyState();
    for (const key of Object.keys(base.entries)) {
      if (Array.isArray(parsed.entries?.[key])) base.entries[key] = parsed.entries[key];
    }
    for (const key of Object.keys(base.notes)) {
      if (Array.isArray(parsed.notes?.[key])) base.notes[key] = parsed.notes[key];
    }
    return base;
  } catch {
    return emptyState();
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    alert("Storage is full — try removing a portfolio photo or exporting your data as a backup.");
  }
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function escapeHtml(text) {
  return String(text ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

function deadlineInfo(deadline) {
  if (!deadline) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(deadline + "T00:00:00");
  const days = Math.round((due - today) / 86400000);
  const pretty = due.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  if (days < 0) return { text: `⏰ ${pretty} (${-days}d overdue)`, cls: "overdue", days };
  if (days === 0) return { text: `⏰ Due today (${pretty})`, cls: "soon", days };
  if (days <= 14) return { text: `⏰ ${pretty} (${days}d left)`, cls: "soon", days };
  return { text: `${pretty} (${days}d left)`, cls: "", days };
}

function checklistProgress(entry) {
  if (!entry.checklist.length) return null;
  const done = entry.checklist.filter((i) => i.done).length;
  return { done, total: entry.checklist.length, pct: Math.round((done / entry.checklist.length) * 100) };
}

/* ---------- rendering ---------- */

const els = {
  entries: document.getElementById("entries"),
  empty: document.getElementById("emptyState"),
  notes: document.getElementById("notes"),
  notesHint: document.getElementById("notesHint"),
  search: document.getElementById("searchInput"),
  statusFilter: document.getElementById("statusFilter"),
  sort: document.getElementById("sortSelect"),
  addEntryBtn: document.getElementById("addEntryBtn"),
};

function render() {
  renderDashboard();
  if (currentSection === "home") renderHome();
  else renderEntries();
  renderNotes();
}

function renderDashboard() {
  for (const key of Object.keys(SECTIONS)) {
    const badge = document.querySelector(`[data-count="${key}"]`);
    if (badge && state.entries[key]) badge.textContent = state.entries[key].length;
  }
  document.getElementById("notesTabCount").textContent =
    state.notes[currentSection].length;

  const all = ["college", "internship", "aid"].flatMap((k) => state.entries[k]);
  document.getElementById("statTotal").textContent = all.length;

  const upcoming = all
    .map((e) => ({ entry: e, info: deadlineInfo(e.deadline) }))
    .filter((x) => x.info && x.info.days >= 0)
    .sort((a, b) => a.info.days - b.info.days);

  document.getElementById("statDueSoon").textContent =
    upcoming.filter((x) => x.info.days <= 14).length;

  const items = all.flatMap((e) => e.checklist);
  const done = items.filter((i) => i.done).length;
  document.getElementById("statChecklist").textContent =
    items.length ? Math.round((done / items.length) * 100) + "%" : "—";

  document.getElementById("statNext").textContent = upcoming.length
    ? `${upcoming[0].entry.name} — ${upcoming[0].info.text.replace(/^[^ ]+ /, "")}`
    : "—";
}


/* ---------- main page widgets ---------- */


function widgetShell(title, body, gotoSection) {
  return `
  <article class="widget">
    <div class="widget-head">
      <h2>${title}</h2>
      ${gotoSection ? `<button class="btn btn-small btn-ghost" type="button" data-goto="${gotoSection}">Open page →</button>` : ""}
    </div>
    ${body}
  </article>`;
}

function miniEntryRow(section, entry) {
  const info = section === "portfolio" ? null : deadlineInfo(entry.deadline);
  return `
    <li>
      <button class="mini-row" type="button" data-goto="${section}">
        <span class="mini-name">${escapeHtml(entry.name)}</span>
        <span class="badge">${escapeHtml(entry.status)}</span>
        ${info ? `<span class="deadline ${info.cls}">${info.text}</span>` : ""}
      </button>
    </li>`;
}

function sectionWidget(section) {
  const cfg = SECTIONS[section];
  const entries = state.entries[section];
  const sorted = [...entries].sort((a, b) =>
    (a.deadline || "9999").localeCompare(b.deadline || "9999"));
  const items = entries.flatMap((e) => e.checklist);
  const done = items.filter((i) => i.done).length;
  const body = entries.length ? `
    <p class="widget-stat"><strong>${entries.length}</strong> tracked
      ${items.length ? `· checklist ${done}/${items.length} done` : ""}</p>
    <ul class="mini-list">${sorted.slice(0, 3).map((e) => miniEntryRow(section, e)).join("")}</ul>
    ${entries.length > 3 ? `<p class="widget-more">+ ${entries.length - 3} more on the page</p>` : ""}`
    : `<p class="widget-empty">Nothing here yet.</p>
       <button class="btn btn-small" type="button" data-quick-add="${section}">${cfg.addLabel}</button>`;
  return widgetShell(cfg.label, body, section);
}

function renderHome() {
  const appSections = ["college", "internship", "aid"];
  const all = appSections.flatMap((k) =>
    state.entries[k].map((entry) => ({ section: k, entry })));

  // Upcoming deadlines (overdue first, then soonest)
  const dated = all
    .map((x) => ({ ...x, info: deadlineInfo(x.entry.deadline) }))
    .filter((x) => x.info)
    .sort((a, b) => a.info.days - b.info.days)
    .slice(0, 5);
  const deadlinesBody = dated.length ? `
    <ul class="mini-list">${dated.map(({ section, entry, info }) => `
      <li><button class="mini-row" type="button" data-goto="${section}">
        <span class="mini-name">${escapeHtml(entry.name)}</span>
        <span class="deadline ${info.cls}">${info.text}</span>
      </button></li>`).join("")}</ul>`
    : `<p class="widget-empty">No deadlines yet — add an application with a deadline and it will show up here.</p>`;

  // Checklist progress per section
  const progressRows = appSections.map((k) => {
    const items = state.entries[k].flatMap((e) => e.checklist);
    const done = items.filter((i) => i.done).length;
    const pct = items.length ? Math.round((done / items.length) * 100) : 0;
    return `
      <div class="widget-progress">
        <span>${SECTIONS[k].label}</span>
        <span>${items.length ? `${done}/${items.length} (${pct}%)` : "no items"}</span>
      </div>
      <div class="progress"><div style="width:${pct}%"></div></div>`;
  }).join("");

  // Portfolio snapshot
  const portfolio = [...state.entries.portfolio]
    .sort((a, b) => (b.deadline || "").localeCompare(a.deadline || ""));
  const categories = {};
  for (const item of portfolio) categories[item.status] = (categories[item.status] ?? 0) + 1;
  const portfolioBody = portfolio.length ? `
    <p class="widget-stat"><strong>${portfolio.length}</strong> achievements documented</p>
    <p class="widget-chips">${Object.entries(categories)
      .map(([c, n]) => `<span class="badge">${escapeHtml(c)} · ${n}</span>`).join(" ")}</p>
    <ul class="mini-list">${portfolio.slice(0, 3).map((e) => miniEntryRow("portfolio", e)).join("")}</ul>`
    : `<p class="widget-empty">No achievements documented yet — projects, papers, extracurriculars, and past internships belong here.</p>
       <button class="btn btn-small" type="button" data-quick-add="portfolio">+ Add portfolio item</button>`;

  // Quick add
  const quickBody = `
    <div class="quick-add">
      ${[...appSections, "portfolio"].map((k) => `
        <button class="btn" type="button" data-quick-add="${k}">
          ${SECTIONS[k].addLabel.replace("+ ", "")}
        </button>`).join("")}
    </div>
    ${all.length === 0 && portfolio.length === 0 ? `
      <p class="widget-empty">New here? <button class="btn btn-small" type="button" id="homeSampleBtn">Load sample data</button>
      to see the widgets filled in.</p>` : ""}`;

  document.getElementById("homeWidgets").innerHTML = [
    widgetShell("Upcoming deadlines", deadlinesBody),
    sectionWidget("college"),
    sectionWidget("internship"),
    sectionWidget("aid"),
    widgetShell("Checklist progress", progressRows),
    widgetShell("My Portfolio", portfolioBody, "portfolio"),
    widgetShell("Quick add", quickBody),
  ].join("");

  document.getElementById("homeSampleBtn")?.addEventListener("click", loadSampleData);
}

function visibleEntries() {
  const query = els.search.value.trim().toLowerCase();
  const status = els.statusFilter.value;
  let list = state.entries[currentSection].filter((e) => {
    if (status && e.status !== status) return false;
    if (!query) return true;
    return [e.name, e.detail, e.notes, e.status].join(" ").toLowerCase().includes(query);
  });

  const by = els.sort.value;
  list = [...list].sort((a, b) => {
    if (by === "name") return a.name.localeCompare(b.name);
    if (by === "progress") {
      return (checklistProgress(b)?.pct ?? -1) - (checklistProgress(a)?.pct ?? -1);
    }
    // deadline: soonest first, no deadline last
    // (portfolio dates: most recent first)
    if (!a.deadline && !b.deadline) return a.name.localeCompare(b.name);
    if (!a.deadline) return 1;
    if (!b.deadline) return -1;
    return currentSection === "portfolio"
      ? b.deadline.localeCompare(a.deadline)
      : a.deadline.localeCompare(b.deadline);
  });
  return list;
}

function renderEntries() {
  els.entries.classList.toggle("portfolio-grid", currentSection === "portfolio");
  const list = visibleEntries();
  els.empty.hidden = state.entries[currentSection].length > 0;
  els.entries.innerHTML = list.map(entryHtml).join("");
  if (!list.length && state.entries[currentSection].length) {
    els.entries.innerHTML = `<div class="empty"><p>No applications match your search/filter.</p></div>`;
  }
}

function entryHtml(entry) {
  const isPortfolio = currentSection === "portfolio";
  const info = isPortfolio ? null : deadlineInfo(entry.deadline);
  const plainDate = isPortfolio && entry.deadline
    ? new Date(entry.deadline + "T00:00:00").toLocaleDateString(undefined,
        { month: "short", day: "numeric", year: "numeric" })
    : null;
  const progress = checklistProgress(entry);
  const checklist = entry.checklist.map((item) => `
    <li class="${item.done ? "done" : ""}">
      <label class="checklist-label">
        <input type="checkbox" data-action="toggle-item" data-entry="${entry.id}" data-item="${item.id}" ${item.done ? "checked" : ""} />
        <span>${escapeHtml(item.text)}</span>
      </label>
      <button class="icon-btn" data-action="delete-item" data-entry="${entry.id}" data-item="${item.id}" title="Remove item" type="button">✕</button>
    </li>`).join("");

  return `
  <article class="entry">
    ${entry.image ? `<img class="entry-photo" src="${entry.image}" alt="Photo for ${escapeHtml(entry.name)}" />` : ""}
    <div class="entry-head">
      <div>
        <h3>${escapeHtml(entry.name)}</h3>
        ${entry.detail ? `<p class="detail">${escapeHtml(entry.detail)}</p>` : ""}
      </div>
      <div class="entry-actions">
        <button class="icon-btn" data-action="edit-entry" data-entry="${entry.id}" title="Edit" type="button">Edit</button>
        <button class="icon-btn" data-action="delete-entry" data-entry="${entry.id}" title="Delete" type="button">Delete</button>
      </div>
    </div>
    <div class="meta">
      <span class="badge">${escapeHtml(entry.status)}</span>
      ${info ? `<span class="deadline ${info.cls}">${info.text}</span>` : ""}
      ${plainDate ? `<span class="deadline">${plainDate}</span>` : ""}
      ${entry.link ? `<a href="${escapeHtml(entry.link)}" target="_blank" rel="noopener">Open link ↗</a>` : ""}
    </div>
    ${entry.notes ? `<p class="notes-text">${escapeHtml(entry.notes)}</p>` : ""}
    ${isPortfolio ? "" : `
    ${progress ? `
      <div class="progress"><div style="width:${progress.pct}%"></div></div>
      <span class="progress-label">Checklist: ${progress.done}/${progress.total} done (${progress.pct}%)</span>` : ""}
    <ul class="checklist">${checklist}</ul>
    <form class="add-item" data-add-item="${entry.id}">
      <input name="text" placeholder="Add a checklist item…" aria-label="New checklist item" />
      <button class="btn btn-small" type="submit">Add</button>
    </form>`}
  </article>`;
}

function renderNotes() {
  els.notesHint.textContent = SECTIONS[currentSection].notesHint +
    " Drag a note by its handle to stick it on the page.";
  document.getElementById("notesTabCount").textContent =
    state.notes[currentSection].length;
  els.notes.innerHTML = state.notes[currentSection].map((note) => {
    const color = noteColorValue(note);
    const pickerOpen = openPickerNoteId === note.id;
    return `
    <div class="sticky" data-sticky="${note.id}"
         style="background:${color};color:${noteTextColor(color)}">
      <div class="sticky-drag" data-drag-note="${note.id}"
           title="Drag onto the page" aria-label="Drag this note onto the page">Drag to page</div>
      <textarea data-note="${note.id}" placeholder="Write a note…" aria-label="Sticky note">${escapeHtml(note.text)}</textarea>
      <div class="sticky-tools">
        ${note.placed ? `<span class="on-page-badge">On page</span>
        <button class="icon-btn" data-action="return-note" data-note="${note.id}"
                title="Take it off the page" type="button">Return</button>` : ""}
        <button class="icon-btn" data-action="color-note" data-note="${note.id}"
                title="Pick a color" aria-expanded="${pickerOpen}" type="button">Color</button>
        <button class="icon-btn" data-action="delete-note" data-note="${note.id}" title="Delete note" type="button">✕</button>
      </div>
      ${pickerOpen ? `
      <div class="color-picker">
        <div class="swatches">
          ${NOTE_COLORS.map((c) => `
            <button class="swatch ${c === color ? "selected" : ""}" type="button"
                    data-action="pick-color" data-note="${note.id}" data-color="${c}"
                    style="background:${c}" title="${c}" aria-label="Use color ${c}"></button>`).join("")}
        </div>
        <label class="color-wheel">
          <input type="color" data-note-color="${note.id}" value="${color}"
                 aria-label="Pick any color from the color wheel" />
          <span>Color wheel — any RGB color</span>
        </label>
      </div>` : ""}
    </div>`;
  }).join("");
  renderPlacedNotes();
}

/* Notes dragged out of the drawer, stuck on the current page.
   Position is stored as a percentage of the window so it survives
   resizing; notes only show on the page they belong to. */
function renderPlacedNotes() {
  const layer = document.getElementById("placedNotes");
  if (!layer) return;
  layer.innerHTML = state.notes[currentSection]
    .filter((note) => note.placed)
    .map((note) => {
      const color = noteColorValue(note);
      return `
      <div class="placed-note" data-placed="${note.id}"
           style="background:${color};color:${noteTextColor(color)};
                  left:${note.placed.x}%;top:${note.placed.y}%">
        <div class="placed-drag" data-drag-note="${note.id}" title="Drag to move">Drag</div>
        <textarea data-note="${note.id}" placeholder="Write a note…"
                  aria-label="Sticky note on page">${escapeHtml(note.text)}</textarea>
        <div class="sticky-tools">
          <button class="icon-btn" data-action="return-note" data-note="${note.id}"
                  title="Put it back in the drawer" type="button">Return</button>
          <button class="icon-btn" data-action="delete-note" data-note="${note.id}"
                  title="Delete note" type="button">✕</button>
        </div>
      </div>`;
    }).join("");
}

/* ---------- section switching ---------- */

function setSection(section) {
  currentSection = section;
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.section === section);
    if (item.dataset.section === section) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });
  document.getElementById("pageTitle").textContent = SECTIONS[section].label;
  document.getElementById("pageSubtitle").textContent = SECTIONS[section].subtitle;
  document.getElementById("pageKicker").textContent = SECTIONS[section].kicker ?? "#thegoatedwebsiteofalltime";
  document.title = `${SECTIONS[section].label} — #thegoatedwebsiteofalltime`;
  const isHome = section === "home";
  document.getElementById("homeView").hidden = !isHome;
  document.getElementById("dashboard").hidden = !isHome;
  document.getElementById("toolbar").hidden = isHome;
  document.getElementById("entriesSection").hidden = isHome;
  els.addEntryBtn.textContent = SECTIONS[section].addLabel ?? "";
  els.statusFilter.innerHTML =
    `<option value="">${SECTIONS[section].isPortfolio ? "All categories" : "All statuses"}</option>` +
    SECTIONS[section].statuses.map((s) => `<option>${escapeHtml(s)}</option>`).join("");
  els.search.value = "";
  render();
  playPageEnterAnimation();
}

/* Replay the subtle load-in animation whenever a page is opened.
   The class is removed once it finishes so later re-renders on the
   same page (checking a checklist item, searching) don't replay it. */
let pageEnterTimer = null;
function playPageEnterAnimation() {
  const wrap = document.querySelector(".main-wrap");
  if (!wrap) return;
  wrap.classList.remove("page-enter");
  void wrap.offsetWidth; // restart the animation
  wrap.classList.add("page-enter");
  clearTimeout(pageEnterTimer);
  pageEnterTimer = setTimeout(() => wrap.classList.remove("page-enter"), 1000);
}

document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => setSection(item.dataset.section));
});

document.getElementById("homeView").addEventListener("click", (event) => {
  const goto = event.target.closest("[data-goto]");
  if (goto) { setSection(goto.dataset.goto); return; }
  const quick = event.target.closest("[data-quick-add]");
  if (quick) { setSection(quick.dataset.quickAdd); openEntryDialog(null); return; }
});

/* ---------- collapsible sidebar ---------- */

const SIDEBAR_KEY = "application-hq-sidebar-collapsed";
const appShell = document.querySelector(".app-shell");
const sidebarToggle = document.getElementById("sidebarToggle");

function setSidebarCollapsed(collapsed) {
  appShell.classList.toggle("sidebar-collapsed", collapsed);
  sidebarToggle.textContent = collapsed ? "▶" : "◀";
  sidebarToggle.title = collapsed ? "Expand menu" : "Collapse menu";
  sidebarToggle.setAttribute("aria-label", sidebarToggle.title);
  sidebarToggle.setAttribute("aria-expanded", String(!collapsed));
  try { localStorage.setItem(SIDEBAR_KEY, collapsed ? "1" : "0"); } catch {}
}

sidebarToggle.addEventListener("click", () =>
  setSidebarCollapsed(!appShell.classList.contains("sidebar-collapsed")));
setSidebarCollapsed(localStorage.getItem(SIDEBAR_KEY) === "1");

/* ---------- sticky notes drawer ---------- */

const notesDrawer = document.getElementById("notesDrawer");
const notesTab = document.getElementById("notesTab");
const drawerBackdrop = document.getElementById("drawerBackdrop");

function setNotesOpen(open) {
  notesDrawer.classList.toggle("open", open);
  notesDrawer.setAttribute("aria-hidden", String(!open));
  notesTab.setAttribute("aria-expanded", String(open));
  drawerBackdrop.hidden = !open;
  if (open) notesDrawer.querySelector("textarea")?.focus();
}

notesTab.addEventListener("click", () =>
  setNotesOpen(!notesDrawer.classList.contains("open")));
document.getElementById("closeNotesBtn").addEventListener("click", () => setNotesOpen(false));
drawerBackdrop.addEventListener("click", () => setNotesOpen(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setNotesOpen(false);
});
/* ---------- drag notes out onto the page ---------- */

document.addEventListener("pointerdown", (event) => {
  const handle = event.target.closest("[data-drag-note]");
  if (!handle) return;
  const note = state.notes[currentSection].find((n) => n.id === handle.dataset.dragNote);
  if (!note) return;
  event.preventDefault();

  const color = noteColorValue(note);
  const ghost = document.createElement("div");
  ghost.className = "placed-note drag-ghost";
  ghost.style.background = color;
  ghost.style.color = noteTextColor(color);
  ghost.textContent = note.text || "Sticky note";
  document.body.appendChild(ghost);

  const startX = event.clientX, startY = event.clientY;
  let moved = false;
  const place = (x, y) => {
    ghost.style.left = `${x - 95}px`;
    ghost.style.top = `${y - 16}px`;
  };
  place(startX, startY);
  setNotesOpen(false); // slide the drawer away so the page is visible

  const onMove = (e) => {
    if (Math.abs(e.clientX - startX) + Math.abs(e.clientY - startY) > 5) moved = true;
    place(e.clientX, e.clientY);
  };
  const onUp = (e) => {
    document.removeEventListener("pointermove", onMove);
    document.removeEventListener("pointerup", onUp);
    ghost.remove();
    // A plain click on the handle sticks it in a default spot;
    // a drag sticks it where it was dropped (unless dropped back
    // on the notes tab at the right edge).
    if (!moved) {
      note.placed = { x: 62, y: 18 };
    } else if (e.clientX < window.innerWidth - 48) {
      note.placed = {
        x: Math.min(88, Math.max(0, ((e.clientX - 95) / window.innerWidth) * 100)),
        y: Math.min(86, Math.max(0, ((e.clientY - 16) / window.innerHeight) * 100)),
      };
    } else {
      return; // dropped back on the tab: leave it as it was
    }
    save();
    renderNotes();
  };
  document.addEventListener("pointermove", onMove);
  document.addEventListener("pointerup", onUp);
});

els.search.addEventListener("input", renderEntries);
els.statusFilter.addEventListener("change", renderEntries);
els.sort.addEventListener("change", renderEntries);

/* ---------- entry add / edit ---------- */

const dialog = document.getElementById("entryDialog");
const form = document.getElementById("entryForm");
let pendingImage = "";

function updateImagePreview() {
  const preview = document.getElementById("fImagePreview");
  preview.src = pendingImage || "";
  preview.hidden = !pendingImage;
  document.getElementById("removeImageBtn").hidden = !pendingImage;
}

/* Shrink uploaded photos before storing so localStorage doesn't fill up. */
function readImageFile(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const max = 900;
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = reject;
    img.src = url;
  });
}

document.getElementById("fImage").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    pendingImage = await readImageFile(file);
    updateImagePreview();
  } catch {
    alert("That image couldn't be loaded. Try a JPG or PNG photo.");
  }
});
document.getElementById("removeImageBtn").addEventListener("click", () => {
  pendingImage = "";
  document.getElementById("fImage").value = "";
  updateImagePreview();
});

function openEntryDialog(entry) {
  const cfg = SECTIONS[currentSection];
  document.getElementById("entryDialogTitle").textContent =
    entry ? `Edit — ${cfg.label}` : `Add — ${cfg.label}`;
  document.getElementById("fNameLabel").textContent = cfg.nameLabel;
  document.getElementById("fDetailLabel").textContent = cfg.detailLabel;
  document.getElementById("fName").placeholder = cfg.namePlaceholder;
  document.getElementById("fDetail").placeholder = cfg.detailPlaceholder;
  document.getElementById("fStatus").innerHTML =
    cfg.statuses.map((s) => `<option>${escapeHtml(s)}</option>`).join("");
  document.getElementById("fDateLabel").textContent = cfg.dateLabel ?? "Deadline";
  document.getElementById("fStatusLabel").textContent = cfg.statusLabel ?? "Status";
  document.getElementById("fLinkLabel").textContent =
    cfg.linkLabel ?? "Link (application portal, posting, etc.)";
  document.getElementById("fNotesLabel").textContent = cfg.notesLabel ?? "Notes";
  document.getElementById("imageRow").style.display = cfg.isPortfolio ? "" : "none";
  document.getElementById("starterRow").style.display =
    entry || cfg.isPortfolio ? "none" : "";
  pendingImage = entry?.image ?? "";
  updateImagePreview();
  document.getElementById("fImage").value = "";

  document.getElementById("fId").value = entry?.id ?? "";
  document.getElementById("fName").value = entry?.name ?? "";
  document.getElementById("fDetail").value = entry?.detail ?? "";
  document.getElementById("fDeadline").value = entry?.deadline ?? "";
  document.getElementById("fStatus").value = entry?.status ?? cfg.statuses[0];
  document.getElementById("fLink").value = entry?.link ?? "";
  document.getElementById("fNotes").value = entry?.notes ?? "";
  document.getElementById("fStarter").checked = true;
  dialog.showModal();
}

els.addEntryBtn.addEventListener("click", () => openEntryDialog(null));
document.getElementById("cancelEntryBtn").addEventListener("click", () => dialog.close());

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const id = document.getElementById("fId").value;
  const values = {
    name: document.getElementById("fName").value.trim(),
    detail: document.getElementById("fDetail").value.trim(),
    deadline: document.getElementById("fDeadline").value,
    status: document.getElementById("fStatus").value,
    link: document.getElementById("fLink").value.trim(),
    notes: document.getElementById("fNotes").value.trim(),
    image: SECTIONS[currentSection].isPortfolio ? pendingImage : "",
  };
  if (!values.name) return;

  if (id) {
    const entry = state.entries[currentSection].find((e) => e.id === id);
    if (entry) Object.assign(entry, values);
  } else {
    const starter = document.getElementById("fStarter").checked
      ? SECTIONS[currentSection].starterChecklist.map((text) => ({ id: uid(), text, done: false }))
      : [];
    state.entries[currentSection].push({ id: uid(), ...values, checklist: starter });
  }
  save();
  dialog.close();
  render();
});

/* ---------- entry / checklist / note actions ---------- */

document.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-action]");
  if (!btn) return;
  // Checklist checkboxes are handled by the change listener below.
  // Re-rendering here would rebuild the list before the toggle is saved,
  // making premade checklist items impossible to check off.
  if (btn.dataset.action === "toggle-item") return;
  const { action, entry: entryId, item: itemId, note: noteId } = btn.dataset;
  // The Main Page has notes but no entries list, so guard against
  // undefined here — otherwise note buttons (Return/Delete/Color)
  // would throw before their branch runs on that page.
  const entries = state.entries[currentSection] ?? [];
  const entry = entries.find((e) => e.id === entryId);

  if (action === "edit-entry" && entry) openEntryDialog(entry);
  if (action === "delete-entry" && entry && confirm(`Delete "${entry.name}" and its checklist?`)) {
    state.entries[currentSection] = entries.filter((e) => e.id !== entryId);
  }
  if (action === "delete-item" && entry) {
    entry.checklist = entry.checklist.filter((i) => i.id !== itemId);
  }
  if (action === "return-note") {
    const note = state.notes[currentSection].find((n) => n.id === noteId);
    if (note) delete note.placed;
  }
  if (action === "delete-note") {
    state.notes[currentSection] = state.notes[currentSection].filter((n) => n.id !== noteId);
  }
  if (action === "color-note") {
    openPickerNoteId = openPickerNoteId === noteId ? null : noteId;
  }
  if (action === "pick-color") {
    const note = state.notes[currentSection].find((n) => n.id === noteId);
    if (note) note.color = btn.dataset.color;
  }
  save();
  render();
});

document.addEventListener("change", (event) => {
  const box = event.target.closest('[data-action="toggle-item"]');
  if (!box) return;
  const entry = state.entries[currentSection].find((e) => e.id === box.dataset.entry);
  const item = entry?.checklist.find((i) => i.id === box.dataset.item);
  if (item) item.done = box.checked;
  save();
  render();
});

document.addEventListener("submit", (event) => {
  const addForm = event.target.closest("[data-add-item]");
  if (!addForm) return;
  event.preventDefault();
  const text = addForm.elements.text.value.trim();
  const entry = state.entries[currentSection].find((e) => e.id === addForm.dataset.addItem);
  if (entry && text) entry.checklist.push({ id: uid(), text, done: false });
  save();
  render();
});

/* sticky notes: save as you type, without re-rendering (keeps focus) */
document.addEventListener("input", (event) => {
  const colorInput = event.target.closest("input[data-note-color]");
  if (colorInput) {
    const note = state.notes[currentSection].find(
      (n) => n.id === colorInput.dataset.noteColor);
    if (note) {
      note.color = colorInput.value;
      save();
      // Update the note in place so the color wheel stays open while picking.
      document.querySelectorAll(`[data-sticky="${note.id}"], [data-placed="${note.id}"]`)
        .forEach((el) => {
          el.style.background = note.color;
          el.style.color = noteTextColor(note.color);
        });
    }
    return;
  }
  const area = event.target.closest("textarea[data-note]");
  if (!area) return;
  const note = state.notes[currentSection].find((n) => n.id === area.dataset.note);
  if (note) {
    note.text = area.value;
    save();
  }
});

document.getElementById("addNoteBtn").addEventListener("click", () => {
  const notes = state.notes[currentSection];
  notes.unshift({ id: uid(), text: "", color: NOTE_COLORS[notes.length % NOTE_COLORS.length] });
  save();
  renderNotes();
  els.notes.querySelector("textarea")?.focus();
});

/* ---------- sample data, export, import ---------- */

function loadSampleData() {
  const inDays = (n) => {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return d.toISOString().slice(0, 10);
  };
  const mk = (section, name, detail, deadline, status, doneCount) => ({
    id: uid(), name, detail, deadline, status, link: "", notes: "",
    checklist: SECTIONS[section].starterChecklist.map((text, i) => ({
      id: uid(), text, done: i < doneCount,
    })),
  });
  state.entries.college.push(
    mk("college", "State University", "Computer Science", inDays(21), "In progress", 3),
    mk("college", "City College", "Undecided", inDays(45), "Researching", 1),
  );
  state.entries.internship.push(
    mk("internship", "Acme Labs", "Software Engineering Intern (Summer)", inDays(10), "Applied", 5),
  );
  state.entries.aid.push(
    mk("aid", "FAFSA", "Federal student aid", inDays(30), "In progress", 2),
    mk("aid", "Local Rotary Scholarship", "$2,500 scholarship", inDays(60), "Researching", 0),
  );
  state.entries.portfolio.push(
    { id: uid(), name: "Robotics club — regional finalist", detail: "Lincoln High Robotics, Team Captain",
      deadline: inDays(-40), status: "Extracurricular", link: "", image: "",
      notes: "Led a team of 12; robot placed 2nd of 38 teams.", checklist: [] },
    { id: uid(), name: "Water quality in local streams", detail: "Independent research, science fair",
      deadline: inDays(-90), status: "Research Paper", link: "", image: "",
      notes: "Collected samples from 6 sites over 3 months; presented findings at the county science fair.", checklist: [] },
  );
  state.notes.portfolio.push({ id: uid(), text: "Find the robotics trophy photo to upload here.", color: "green" });
  state.notes.college.push({ id: uid(), text: "Ask Ms. Lee for a recommendation letter this week!", color: "yellow" });
  state.notes.aid.push({ id: uid(), text: "Gather tax forms before starting FAFSA.", color: "pink" });
  save();
  render();
}
document.getElementById("sampleBtn")?.addEventListener("click", loadSampleData);

document.getElementById("exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "application-hq-data.json";
  a.click();
  URL.revokeObjectURL(a.href);
});

document.getElementById("importInput").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    if (!parsed.entries || !parsed.notes) throw new Error("bad format");
    if (!confirm("Replace your current data with the imported file?")) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    state = load();
    render();
  } catch {
    alert("That file doesn't look like an #thegoatedwebsiteofalltime export.");
  }
  event.target.value = "";
});

setSection("home");
