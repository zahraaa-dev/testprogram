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


/* ---------- language (test function: English / Spanish) ----------
   UI text comes from STRINGS + ES_SECTIONS. Stored data (statuses,
   categories, checklist text the user wrote) is never rewritten;
   statuses are only translated for display. */
const LANG_KEY = "application-hq-language";
let lang = "en";
try { if (localStorage.getItem(LANG_KEY) === "es") lang = "es"; } catch {}

const STRINGS = {
  en: {
    brandSmall: "College · Internships · Aid", pages: "Pages", profile: "Profile",
    nav_home: "Main Page", nav_college: "College Applications",
    nav_internship: "Internship Applications", nav_aid: "Financial Aid",
    nav_portfolio: "My Portfolio", settings: "Settings",
    sidebarFoot: "The main page condenses everything into widgets. Each other page is its own database, with its own checklists and sticky notes.",
    exportData: "Export data", importData: "Import data", overview: "Overview",
    statTracked: "Applications tracked", statDueSoon: "Due in next 14 days",
    statChecklistDone: "Checklist items done", nextDeadline: "Next deadline",
    mainOverview: "Main page overview", searchPage: "Search this page…",
    searchPageAria: "Search this page", filterStatus: "Filter by status",
    sortApps: "Sort applications", sortDeadline: "Sort: deadline (soonest)",
    sortName: "Sort: name (A–Z)", sortProgress: "Sort: checklist progress",
    applications: "Applications", nothingYet: "Nothing here yet.",
    emptyHint: "Add your first application, or load sample data to see how it works.",
    loadSample: "Load sample data",
    footer: "Data is saved in your browser (localStorage). Use Export to back it up or move it to another device.",
    placedNotesAria: "Sticky notes on this page", stickyNotes: "Sticky notes",
    addNote: "+ Note", closeNotes: "Close sticky notes", close: "Close",
    photoLabel: "Photo of the accomplishment (optional)", removePhoto: "Remove photo",
    notesPlaceholder: "Anything you want to remember…",
    starterLabel: "Start with a starter checklist for this section",
    cancel: "Cancel", save: "Save", language: "Language",
    languageHint: "Test function — switch the whole site between English and Spanish.",
    expandMenu: "Expand menu", collapseMenu: "Collapse menu",
    openPage: "Open page →", tracked: "tracked", checklistDone: "checklist {done}/{total} done",
    moreOnPage: "+ {n} more on the page",
    upcomingDeadlines: "Upcoming deadlines",
    noDeadlines: "No deadlines yet — add an application with a deadline and it will show up here.",
    checklistProgress: "Checklist progress", noItems: "no items",
    achievements: "achievements documented",
    portfolioFeatureHint: "Your projects, research, extracurriculars, and past internships — documented and ready for every application.",
    latestAchievements: "Latest achievements",
    noAchievements: "No achievements documented yet — projects, papers, extracurriculars, and past internships belong here.",
    quickAdd: "Quick add", newHere: "New here?", sampleHint: "to see the widgets filled in.",
    noMatch: "No applications match your search/filter.",
    photoFor: "Photo for {name}", edit: "Edit", delete: "Delete",
    openLink: "Open link ↗", checklistLabel: "Checklist: {done}/{total} done ({pct}%)",
    addChecklistItem: "Add a checklist item…", newChecklistItem: "New checklist item",
    add: "Add", removeItem: "Remove item",
    dragHint: " Drag a note by its handle to stick it on the page.",
    dragToPage: "Drag to page", dragOntoPage: "Drag onto the page",
    dragNoteAria: "Drag this note onto the page", writeNote: "Write a note…",
    onPage: "On page", return: "Return", takeOffPage: "Take it off the page",
    color: "Color", pickColor: "Pick a color", deleteNote: "Delete note",
    useColor: "Use color {c}", colorWheelAria: "Pick any color from the color wheel",
    colorWheel: "Color wheel — any RGB color", drag: "Drag", dragToMove: "Drag to move",
    stickyOnPage: "Sticky note on page", putBackDrawer: "Put it back in the drawer",
    allCategories: "All categories", allStatuses: "All statuses",
    addTitle: "Add — {label}", editTitle: "Edit — {label}",
    deadline: "Deadline", status: "Status",
    linkLabel: "Link (application portal, posting, etc.)", notes: "Notes",
    deleteConfirm: "Delete \"{name}\" and its checklist?",
    storageFull: "Storage is full — try removing a portfolio photo or exporting your data as a backup.",
    imageError: "That image couldn't be loaded. Try a JPG or PNG photo.",
    importConfirm: "Replace your current data with the imported file?",
    importError: "That file doesn't look like an #thegoatedwebsiteofalltime export.",
    overdue: "{date} ({days}d overdue)", dueToday: "Due today ({date})",
    daysLeft: "{date} ({days}d left)",
    importCommonApp: "Import from Common App",
    importCommonAppTitle: "Import your Common App college list",
    importCommonAppHint: "In Common App, open My Colleges, select your college list, copy it, and paste it below. A plain list with one college per line works too. Nothing is sent anywhere — the list is read right here in your browser.",
    pasteCollegeList: "Paste your college list",
    pasteCollegeListPlaceholder: "e.g.\nBoston University\nNortheastern University\nUniversity of Massachusetts Amherst",
    importStatus: "Status for imported colleges",
    importPreviewEmpty: "Paste your list above and the colleges we find will appear here for you to check before adding.",
    importPreviewNone: "No college names found in that text yet. Try copying the list from My Colleges, or paste one college per line.",
    importFound: "Found {n} college(s). Uncheck any you don't want, or fix a name before adding.",
    alreadyAdded: "Already on your page",
    deadlineFound: "deadline {date}",
    addColleges: "Add {n} college(s)",
    importedNote: "Imported from Common App list",
    importDone: "Added {n} college(s) to your College Applications page.",
    importSkipped: " Skipped {n} already on your page.",
  },
  es: {
    brandSmall: "Universidad · Prácticas · Ayuda", pages: "Páginas", profile: "Perfil",
    nav_home: "Página principal", nav_college: "Solicitudes universitarias",
    nav_internship: "Solicitudes de prácticas", nav_aid: "Ayuda financiera",
    nav_portfolio: "Mi portafolio", settings: "Configuración",
    sidebarFoot: "La página principal resume todo en widgets. Cada otra página es su propia base de datos, con sus listas y notas adhesivas.",
    exportData: "Exportar datos", importData: "Importar datos", overview: "Resumen",
    statTracked: "Solicitudes registradas", statDueSoon: "Vencen en 14 días",
    statChecklistDone: "Tareas completadas", nextDeadline: "Próxima fecha límite",
    mainOverview: "Resumen de la página principal", searchPage: "Buscar en esta página…",
    searchPageAria: "Buscar en esta página", filterStatus: "Filtrar por estado",
    sortApps: "Ordenar solicitudes", sortDeadline: "Ordenar: fecha límite (más cercana)",
    sortName: "Ordenar: nombre (A–Z)", sortProgress: "Ordenar: progreso de la lista",
    applications: "Solicitudes", nothingYet: "Todavía no hay nada aquí.",
    emptyHint: "Agrega tu primera solicitud o carga datos de ejemplo para ver cómo funciona.",
    loadSample: "Cargar datos de ejemplo",
    footer: "Los datos se guardan en tu navegador (localStorage). Usa Exportar para hacer una copia o moverlos a otro dispositivo.",
    placedNotesAria: "Notas adhesivas en esta página", stickyNotes: "Notas adhesivas",
    addNote: "+ Nota", closeNotes: "Cerrar notas adhesivas", close: "Cerrar",
    photoLabel: "Foto del logro (opcional)", removePhoto: "Quitar foto",
    notesPlaceholder: "Algo que quieras recordar…",
    starterLabel: "Empezar con una lista inicial para esta sección",
    cancel: "Cancelar", save: "Guardar", language: "Idioma",
    languageHint: "Función de prueba: cambia todo el sitio entre inglés y español.",
    expandMenu: "Expandir menú", collapseMenu: "Contraer menú",
    openPage: "Abrir página →", tracked: "registradas", checklistDone: "lista {done}/{total} completada",
    moreOnPage: "+ {n} más en la página",
    upcomingDeadlines: "Próximas fechas límite",
    noDeadlines: "Todavía no hay fechas límite: agrega una solicitud con fecha y aparecerá aquí.",
    checklistProgress: "Progreso de las listas", noItems: "sin tareas",
    achievements: "logros documentados",
    portfolioFeatureHint: "Tus proyectos, investigaciones, actividades extracurriculares y prácticas anteriores, documentados y listos para cada solicitud.",
    latestAchievements: "Logros recientes",
    noAchievements: "Todavía no hay logros documentados: aquí van proyectos, trabajos, actividades extracurriculares y prácticas anteriores.",
    quickAdd: "Agregar rápido", newHere: "¿Primera vez aquí?", sampleHint: "para ver los widgets llenos.",
    noMatch: "Ninguna solicitud coincide con tu búsqueda o filtro.",
    photoFor: "Foto de {name}", edit: "Editar", delete: "Eliminar",
    openLink: "Abrir enlace ↗", checklistLabel: "Lista: {done}/{total} completadas ({pct}%)",
    addChecklistItem: "Agregar una tarea…", newChecklistItem: "Nueva tarea",
    add: "Agregar", removeItem: "Quitar tarea",
    dragHint: " Arrastra una nota por su asa para pegarla en la página.",
    dragToPage: "Arrastrar a la página", dragOntoPage: "Arrastrar a la página",
    dragNoteAria: "Arrastrar esta nota a la página", writeNote: "Escribe una nota…",
    onPage: "En la página", return: "Devolver", takeOffPage: "Quitarla de la página",
    color: "Color", pickColor: "Elegir un color", deleteNote: "Eliminar nota",
    useColor: "Usar el color {c}", colorWheelAria: "Elige cualquier color de la rueda de colores",
    colorWheel: "Rueda de colores: cualquier color RGB", drag: "Arrastrar", dragToMove: "Arrastrar para mover",
    stickyOnPage: "Nota adhesiva en la página", putBackDrawer: "Volver a ponerla en el cajón",
    allCategories: "Todas las categorías", allStatuses: "Todos los estados",
    addTitle: "Agregar: {label}", editTitle: "Editar: {label}",
    deadline: "Fecha límite", status: "Estado",
    linkLabel: "Enlace (portal de solicitud, publicación, etc.)", notes: "Notas",
    deleteConfirm: "¿Eliminar «{name}» y su lista?",
    storageFull: "El almacenamiento está lleno: quita una foto del portafolio o exporta tus datos como copia.",
    imageError: "No se pudo cargar esa imagen. Prueba con una foto JPG o PNG.",
    importConfirm: "¿Reemplazar tus datos actuales con el archivo importado?",
    importError: "Ese archivo no parece una exportación de #thegoatedwebsiteofalltime.",
    overdue: "{date} ({days} días de retraso)", dueToday: "Vence hoy ({date})",
    daysLeft: "{date} (quedan {days} días)",
    importCommonApp: "Importar de Common App",
    importCommonAppTitle: "Importa tu lista de universidades de Common App",
    importCommonAppHint: "En Common App, abre My Colleges, selecciona tu lista de universidades, cópiala y pégala abajo. También funciona una lista simple con una universidad por línea. No se envía nada a ningún sitio: la lista se lee aquí mismo, en tu navegador.",
    pasteCollegeList: "Pega tu lista de universidades",
    pasteCollegeListPlaceholder: "ej.\nBoston University\nNortheastern University\nUniversity of Massachusetts Amherst",
    importStatus: "Estado para las universidades importadas",
    importPreviewEmpty: "Pega tu lista arriba y las universidades que encontremos aparecerán aquí para que las revises antes de agregarlas.",
    importPreviewNone: "Todavía no se encontraron nombres de universidades en ese texto. Prueba a copiar la lista de My Colleges o pega una universidad por línea.",
    importFound: "Se encontraron {n} universidad(es). Desmarca las que no quieras o corrige un nombre antes de agregarlas.",
    alreadyAdded: "Ya está en tu página",
    deadlineFound: "fecha límite {date}",
    addColleges: "Agregar {n} universidad(es)",
    importedNote: "Importada de la lista de Common App",
    importDone: "Se agregaron {n} universidad(es) a tu página de solicitudes universitarias.",
    importSkipped: " Se omitieron {n} que ya estaban en tu página.",
  },
};

/* Spanish versions of the per-section text in SECTIONS. */
const ES_SECTIONS = {
  home: {
    label: "Página principal", kicker: "Bienvenido de nuevo",
    subtitle: "Todo de un vistazo: fechas límite, solicitudes, listas y portafolio, resumidos en widgets.",
    notesHint: "Notas adhesivas generales: lo que no pertenece a una sola página.",
  },
  college: {
    label: "Solicitudes universitarias", kicker: "Solicitudes",
    subtitle: "Tu base de datos de solicitudes universitarias: universidades, fechas límite, ensayos y listas.",
    nameLabel: "Nombre de la universidad", namePlaceholder: "ej. Universidad Estatal",
    detailLabel: "Carrera / programa", detailPlaceholder: "ej. Ciencias de la computación",
    addLabel: "+ Agregar universidad",
    notesHint: "Notas adhesivas para tus solicitudes universitarias: fechas límite, ideas para ensayos, preguntas.",
    starterChecklist: [
      "Crear cuenta de solicitud", "Escribir declaración personal / ensayos",
      "Pedir cartas de recomendación", "Enviar expedientes académicos",
      "Enviar resultados de exámenes (si hace falta)",
      "Pagar la cuota de solicitud / pedir exención",
      "Enviar la solicitud", "Revisar el portal por si falta algo",
    ],
  },
  internship: {
    label: "Solicitudes de prácticas", kicker: "Solicitudes",
    subtitle: "Tu base de datos de prácticas: empresas, puestos, fechas límite y listas.",
    nameLabel: "Empresa / organización", namePlaceholder: "ej. Acme Labs",
    detailLabel: "Puesto / rol", detailPlaceholder: "ej. Prácticas de ingeniería de software (verano)",
    addLabel: "+ Agregar práctica",
    notesHint: "Notas adhesivas para tu búsqueda de prácticas: contactos, referencias, preparación para entrevistas.",
    starterChecklist: [
      "Adaptar el currículum para este puesto", "Escribir carta de presentación (si hace falta)",
      "Pedir una referencia", "Enviar la solicitud", "Prepararse para la entrevista",
      "Enviar una nota de agradecimiento", "Dar seguimiento si no responden en 2 semanas",
    ],
  },
  aid: {
    label: "Ayuda financiera", kicker: "Solicitudes",
    subtitle: "Tu base de datos de ayuda financiera: FAFSA, becas, subvenciones y fechas de renovación.",
    nameLabel: "Nombre del programa / beca", namePlaceholder: "ej. FAFSA, Beca Rotary local",
    detailLabel: "Cantidad / tipo", detailPlaceholder: "ej. beca de $2,500, subvención, préstamo",
    addLabel: "+ Agregar ayuda",
    notesHint: "Notas adhesivas para la ayuda financiera: documentos por reunir, cantidades, fechas de renovación.",
    starterChecklist: [
      "Revisar los requisitos de elegibilidad", "Reunir documentos (impuestos, identificación, etc.)",
      "Completar el formulario de solicitud", "Escribir el ensayo requerido (si hay)",
      "Enviar antes de la fecha límite", "Confirmar recepción / revisar el estado",
      "Anotar los requisitos de renovación",
    ],
  },
  portfolio: {
    label: "Mi portafolio", kicker: "Perfil",
    subtitle: "Documenta tus proyectos, investigaciones, actividades extracurriculares, prácticas anteriores y logros, para tenerlos listos cuando las solicitudes los pidan.",
    nameLabel: "Título", namePlaceholder: "ej. Club de robótica: finalista regional",
    detailLabel: "Organización / rol", detailPlaceholder: "ej. Robótica de Lincoln High, capitana del equipo",
    addLabel: "+ Agregar al portafolio", dateLabel: "Fecha", statusLabel: "Categoría",
    linkLabel: "Enlace (trabajo, página del proyecto, certificado, etc.)",
    notesLabel: "Descripción: qué hiciste y qué lograste",
    notesHint: "Notas adhesivas para tu portafolio: logros por escribir, fotos por buscar, personas a quienes pedir pruebas.",
  },
};

/* Stored status/category values stay in English; display-only translation. */
const ES_STATUS = {
  "Researching": "Investigando", "In progress": "En curso", "Submitted": "Enviada",
  "Accepted": "Aceptada", "Waitlisted": "En lista de espera", "Rejected": "Rechazada",
  "Enrolled": "Inscrita", "Applied": "Postulada", "Interviewing": "En entrevistas",
  "Offer": "Oferta", "Awarded": "Otorgada", "Denied": "Denegada", "Renewal due": "Renovación pendiente",
  "Project": "Proyecto", "Research Paper": "Trabajo de investigación",
  "Extracurricular": "Extracurricular", "Past Internship": "Práctica anterior",
  "Award / Accomplishment": "Premio / logro", "Volunteering": "Voluntariado", "Other": "Otro",
};

function t(key, vars = {}) {
  let text = STRINGS[lang][key] ?? STRINGS.en[key] ?? key;
  for (const [k, v] of Object.entries(vars)) text = text.replace(`{${k}}`, v);
  return text;
}
function sectionText(section, field) {
  if (lang === "es" && ES_SECTIONS[section]?.[field] !== undefined) {
    return ES_SECTIONS[section][field];
  }
  return SECTIONS[section][field];
}
function statusText(status) {
  return lang === "es" ? (ES_STATUS[status] ?? status) : status;
}
function starterText(section) {
  return sectionText(section, "starterChecklist") ?? [];
}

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
    alert(t("storageFull"));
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
  const pretty = due.toLocaleDateString(lang === "es" ? "es" : "en",
    { month: "short", day: "numeric", year: "numeric" });
  if (days < 0) return { text: `⏰ ${t("overdue", { date: pretty, days: -days })}`, cls: "overdue", days };
  if (days === 0) return { text: `⏰ ${t("dueToday", { date: pretty })}`, cls: "soon", days };
  if (days <= 14) return { text: `⏰ ${t("daysLeft", { date: pretty, days })}`, cls: "soon", days };
  return { text: t("daysLeft", { date: pretty, days }), cls: "", days };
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


function widgetShell(title, body, gotoSection, extraClass = "") {
  return `
  <article class="widget ${extraClass}">
    <div class="widget-head">
      <h2>${title}</h2>
      ${gotoSection ? `<button class="btn btn-small btn-ghost" type="button" data-goto="${gotoSection}">${t("openPage")}</button>` : ""}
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
        <span class="badge">${escapeHtml(statusText(entry.status))}</span>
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
    <p class="widget-stat"><strong>${entries.length}</strong> ${t("tracked")}
      ${items.length ? `· ${t("checklistDone", { done, total: items.length })}` : ""}</p>
    <ul class="mini-list">${sorted.slice(0, 3).map((e) => miniEntryRow(section, e)).join("")}</ul>
    ${entries.length > 3 ? `<p class="widget-more">${t("moreOnPage", { n: entries.length - 3 })}</p>` : ""}`
    : `<p class="widget-empty">${t("nothingYet")}</p>
       <button class="btn btn-small" type="button" data-quick-add="${section}">${sectionText(section, "addLabel")}</button>`;
  return widgetShell(sectionText(section, "label"), body, section);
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
    : `<p class="widget-empty">${t("noDeadlines")}</p>`;

  // Checklist progress per section
  const progressRows = appSections.map((k) => {
    const items = state.entries[k].flatMap((e) => e.checklist);
    const done = items.filter((i) => i.done).length;
    const pct = items.length ? Math.round((done / items.length) * 100) : 0;
    return `
      <div class="widget-progress">
        <span>${sectionText(k, "label")}</span>
        <span>${items.length ? `${done}/${items.length} (${pct}%)` : t("noItems")}</span>
      </div>
      <div class="progress"><div style="width:${pct}%"></div></div>`;
  }).join("");

  // Portfolio snapshot
  const portfolio = [...state.entries.portfolio]
    .sort((a, b) => (b.deadline || "").localeCompare(a.deadline || ""));
  const categories = {};
  for (const item of portfolio) categories[item.status] = (categories[item.status] ?? 0) + 1;
  // Portfolio is the Main Page's featured widget: full width, first,
  // with the latest achievements shown as photo cards.
  const portfolioCards = portfolio.slice(0, 4).map((e) => {
    const date = e.deadline
      ? new Date(e.deadline + "T00:00:00").toLocaleDateString(lang === "es" ? "es" : "en",
          { month: "short", year: "numeric" })
      : "";
    return `
      <li><button class="portfolio-card" type="button" data-goto="portfolio">
        ${e.image
          ? `<img class="portfolio-card-photo" src="${e.image}" alt="${escapeHtml(t("photoFor", { name: e.name }))}" />`
          : `<span class="portfolio-card-photo portfolio-card-placeholder" aria-hidden="true">${escapeHtml((e.name.trim()[0] ?? "★").toUpperCase())}</span>`}
        <span class="portfolio-card-name">${escapeHtml(e.name)}</span>
        <span class="portfolio-card-meta">
          <span class="badge">${escapeHtml(statusText(e.status))}</span>
          ${date ? `<span>${date}</span>` : ""}
        </span>
        ${e.detail ? `<span class="portfolio-card-detail">${escapeHtml(e.detail)}</span>` : ""}
      </button></li>`;
  }).join("");
  const portfolioBody = `
    <div class="portfolio-feature">
      <div class="portfolio-feature-summary">
        <p class="portfolio-feature-count"><strong>${portfolio.length}</strong> ${t("achievements")}</p>
        <p class="portfolio-feature-hint">${t("portfolioFeatureHint")}</p>
        ${portfolio.length ? `<p class="widget-chips">${Object.entries(categories)
          .map(([c, n]) => `<span class="badge">${escapeHtml(statusText(c))} · ${n}</span>`).join(" ")}</p>` : ""}
        <button class="btn btn-primary" type="button" data-quick-add="portfolio">${sectionText("portfolio", "addLabel")}</button>
      </div>
      <div class="portfolio-feature-latest">
        ${portfolio.length ? `
          <p class="portfolio-feature-latest-title">${t("latestAchievements")}</p>
          <ul class="portfolio-cards">${portfolioCards}</ul>
          ${portfolio.length > 4 ? `<p class="widget-more">${t("moreOnPage", { n: portfolio.length - 4 })}</p>` : ""}`
        : `<p class="widget-empty">${t("noAchievements")}</p>`}
      </div>
    </div>`;

  // Quick add
  const quickBody = `
    <div class="quick-add">
      ${[...appSections, "portfolio"].map((k) => `
        <button class="btn" type="button" data-quick-add="${k}">
          ${sectionText(k, "addLabel").replace("+ ", "")}
        </button>`).join("")}
    </div>
    ${all.length === 0 && portfolio.length === 0 ? `
      <p class="widget-empty">${t("newHere")} <button class="btn btn-small" type="button" id="homeSampleBtn">${t("loadSample")}</button>
      ${t("sampleHint")}</p>` : ""}`;

  document.getElementById("homeWidgets").innerHTML = [
    widgetShell(sectionText("portfolio", "label"), portfolioBody, "portfolio", "widget-featured"),
    widgetShell(t("upcomingDeadlines"), deadlinesBody),
    sectionWidget("college"),
    sectionWidget("internship"),
    sectionWidget("aid"),
    widgetShell(t("checklistProgress"), progressRows),
    widgetShell(t("quickAdd"), quickBody),
  ].join("");

  document.getElementById("homeSampleBtn")?.addEventListener("click", loadSampleData);
}

function visibleEntries() {
  const query = els.search.value.trim().toLowerCase();
  const status = els.statusFilter.value;
  let list = state.entries[currentSection].filter((e) => {
    if (status && e.status !== status) return false;
    if (!query) return true;
    return [e.name, e.detail, e.notes, e.status, statusText(e.status)].join(" ").toLowerCase().includes(query);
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
    els.entries.innerHTML = `<div class="empty"><p>${t("noMatch")}</p></div>`;
  }
}

function entryHtml(entry) {
  const isPortfolio = currentSection === "portfolio";
  const info = isPortfolio ? null : deadlineInfo(entry.deadline);
  const plainDate = isPortfolio && entry.deadline
    ? new Date(entry.deadline + "T00:00:00").toLocaleDateString(lang === "es" ? "es" : "en",
        { month: "short", day: "numeric", year: "numeric" })
    : null;
  const progress = checklistProgress(entry);
  const checklist = entry.checklist.map((item) => `
    <li class="${item.done ? "done" : ""}">
      <label class="checklist-label">
        <input type="checkbox" data-action="toggle-item" data-entry="${entry.id}" data-item="${item.id}" ${item.done ? "checked" : ""} />
        <span>${escapeHtml(item.text)}</span>
      </label>
      <button class="icon-btn" data-action="delete-item" data-entry="${entry.id}" data-item="${item.id}" title="${t("removeItem")}" type="button">✕</button>
    </li>`).join("");

  return `
  <article class="entry">
    ${entry.image ? `<img class="entry-photo" src="${entry.image}" alt="${escapeHtml(t("photoFor", { name: entry.name }))}" />` : ""}
    <div class="entry-head">
      <div>
        <h3>${escapeHtml(entry.name)}</h3>
        ${entry.detail ? `<p class="detail">${escapeHtml(entry.detail)}</p>` : ""}
      </div>
      <div class="entry-actions">
        <button class="icon-btn" data-action="edit-entry" data-entry="${entry.id}" title="${t("edit")}" type="button">${t("edit")}</button>
        <button class="icon-btn" data-action="delete-entry" data-entry="${entry.id}" title="${t("delete")}" type="button">${t("delete")}</button>
      </div>
    </div>
    <div class="meta">
      <span class="badge">${escapeHtml(statusText(entry.status))}</span>
      ${info ? `<span class="deadline ${info.cls}">${info.text}</span>` : ""}
      ${plainDate ? `<span class="deadline">${plainDate}</span>` : ""}
      ${entry.link ? `<a href="${escapeHtml(entry.link)}" target="_blank" rel="noopener">${t("openLink")}</a>` : ""}
    </div>
    ${entry.notes ? `<p class="notes-text">${escapeHtml(entry.notes)}</p>` : ""}
    ${isPortfolio ? "" : `
    ${progress ? `
      <div class="progress"><div style="width:${progress.pct}%"></div></div>
      <span class="progress-label">${t("checklistLabel", { done: progress.done, total: progress.total, pct: progress.pct })}</span>` : ""}
    <ul class="checklist">${checklist}</ul>
    <form class="add-item" data-add-item="${entry.id}">
      <input name="text" placeholder="${t("addChecklistItem")}" aria-label="${t("newChecklistItem")}" />
      <button class="btn btn-small" type="submit">${t("add")}</button>
    </form>`}
  </article>`;
}

function renderNotes() {
  els.notesHint.textContent = sectionText(currentSection, "notesHint") + t("dragHint");
  document.getElementById("notesTabCount").textContent =
    state.notes[currentSection].length;
  els.notes.innerHTML = state.notes[currentSection].map((note) => {
    const color = noteColorValue(note);
    const pickerOpen = openPickerNoteId === note.id;
    return `
    <div class="sticky" data-sticky="${note.id}"
         style="background:${color};color:${noteTextColor(color)}">
      <div class="sticky-drag" data-drag-note="${note.id}"
           title="${t("dragOntoPage")}" aria-label="${t("dragNoteAria")}">${t("dragToPage")}</div>
      <textarea data-note="${note.id}" placeholder="${t("writeNote")}" aria-label="${t("stickyNotes")}">${escapeHtml(note.text)}</textarea>
      <div class="sticky-tools">
        ${note.placed ? `<span class="on-page-badge">${t("onPage")}</span>
        <button class="icon-btn" data-action="return-note" data-note="${note.id}"
                title="${t("takeOffPage")}" type="button">${t("return")}</button>` : ""}
        <button class="icon-btn" data-action="color-note" data-note="${note.id}"
                title="${t("pickColor")}" aria-expanded="${pickerOpen}" type="button">${t("color")}</button>
        <button class="icon-btn" data-action="delete-note" data-note="${note.id}" title="${t("deleteNote")}" type="button">✕</button>
      </div>
      ${pickerOpen ? `
      <div class="color-picker">
        <div class="swatches">
          ${NOTE_COLORS.map((c) => `
            <button class="swatch ${c === color ? "selected" : ""}" type="button"
                    data-action="pick-color" data-note="${note.id}" data-color="${c}"
                    style="background:${c}" title="${c}" aria-label="${t("useColor", { c })}"></button>`).join("")}
        </div>
        <label class="color-wheel">
          <input type="color" data-note-color="${note.id}" value="${color}"
                 aria-label="${t("colorWheelAria")}" />
          <span>${t("colorWheel")}</span>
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
        <div class="placed-drag" data-drag-note="${note.id}" title="${t("dragToMove")}">${t("drag")}</div>
        <textarea data-note="${note.id}" placeholder="${t("writeNote")}"
                  aria-label="${t("stickyOnPage")}">${escapeHtml(note.text)}</textarea>
        <div class="sticky-tools">
          <button class="icon-btn" data-action="return-note" data-note="${note.id}"
                  title="${t("putBackDrawer")}" type="button">${t("return")}</button>
          <button class="icon-btn" data-action="delete-note" data-note="${note.id}"
                  title="${t("deleteNote")}" type="button">✕</button>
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
  document.getElementById("pageTitle").textContent = sectionText(section, "label");
  document.getElementById("pageSubtitle").textContent = sectionText(section, "subtitle");
  document.getElementById("pageKicker").textContent = sectionText(section, "kicker") ?? "#thegoatedwebsiteofalltime";
  document.title = `${sectionText(section, "label")} — #thegoatedwebsiteofalltime`;
  const isHome = section === "home";
  document.getElementById("homeView").hidden = !isHome;
  document.getElementById("dashboard").hidden = !isHome;
  document.getElementById("toolbar").hidden = isHome;
  document.getElementById("entriesSection").hidden = isHome;
  els.addEntryBtn.textContent = sectionText(section, "addLabel") ?? "";
  document.getElementById("commonAppBtn").hidden = section !== "college";
  els.statusFilter.innerHTML =
    `<option value="">${SECTIONS[section].isPortfolio ? t("allCategories") : t("allStatuses")}</option>` +
    SECTIONS[section].statuses.map((s) =>
      `<option value="${escapeHtml(s)}">${escapeHtml(statusText(s))}</option>`).join("");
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

document.querySelectorAll(".nav-item[data-section]").forEach((item) => {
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
  sidebarToggle.title = collapsed ? t("expandMenu") : t("collapseMenu");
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
  ghost.textContent = note.text || t("stickyNotes");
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
    alert(t("imageError"));
  }
});
document.getElementById("removeImageBtn").addEventListener("click", () => {
  pendingImage = "";
  document.getElementById("fImage").value = "";
  updateImagePreview();
});

function openEntryDialog(entry) {
  const cfg = SECTIONS[currentSection];
  const label = sectionText(currentSection, "label");
  document.getElementById("entryDialogTitle").textContent =
    entry ? t("editTitle", { label }) : t("addTitle", { label });
  document.getElementById("fNameLabel").textContent = sectionText(currentSection, "nameLabel");
  document.getElementById("fDetailLabel").textContent = sectionText(currentSection, "detailLabel");
  document.getElementById("fName").placeholder = sectionText(currentSection, "namePlaceholder");
  document.getElementById("fDetail").placeholder = sectionText(currentSection, "detailPlaceholder");
  document.getElementById("fStatus").innerHTML =
    cfg.statuses.map((s) =>
      `<option value="${escapeHtml(s)}">${escapeHtml(statusText(s))}</option>`).join("");
  document.getElementById("fDateLabel").textContent = sectionText(currentSection, "dateLabel") ?? t("deadline");
  document.getElementById("fStatusLabel").textContent = sectionText(currentSection, "statusLabel") ?? t("status");
  document.getElementById("fLinkLabel").textContent =
    sectionText(currentSection, "linkLabel") ?? t("linkLabel");
  document.getElementById("fNotesLabel").textContent = sectionText(currentSection, "notesLabel") ?? t("notes");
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
      ? starterText(currentSection).map((text) => ({ id: uid(), text, done: false }))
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
  if (action === "delete-entry" && entry && confirm(t("deleteConfirm", { name: entry.name }))) {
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
    checklist: starterText(section).map((text, i) => ({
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
    if (!confirm(t("importConfirm"))) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    state = load();
    render();
  } catch {
    alert(t("importError"));
  }
  event.target.value = "";
});

/* ---------- import college list pasted from Common App ----------
   Common App only syncs lists with approved partner platforms, so
   instead the student copies their My Colleges list and pastes it
   here. Parsing happens entirely in the browser; a preview lets the
   student uncheck or rename anything before it is added. */

const commonAppDialog = document.getElementById("commonAppDialog");
const commonAppText = document.getElementById("commonAppText");
let parsedImport = [];

/* Lines Common App's interface adds around the actual college names. */
const IMPORT_IGNORE = new Set([
  "my colleges", "college search", "dashboard", "common app", "common application",
  "overview", "application", "applications", "writing supplement", "writing supplements",
  "recommendations", "recommenders", "college information", "requirements",
  "review and submit", "review and submit application", "submit", "submitted",
  "in progress", "not started", "complete", "incomplete", "started",
  "early decision", "early action", "regular decision", "rolling admission",
  "rolling", "priority", "deadline", "deadlines", "application deadline",
  "application fee", "fee waiver", "remove", "remove college", "add", "add college",
  "college", "colleges", "university", "name", "status", "plan", "decision plan",
  "location", "type", "test policy", "acceptance rate", "financial aid",
  "questions", "essays", "supplement", "supplements", "forms", "school forms",
  "teacher evaluations", "counselor", "advisor", "profile", "education",
  "testing", "activities", "writing", "courses & grades", "home", "explore",
  "apply", "plan", "decide", "sign out", "log out", "help", "settings",
  "my common application", "college list", "your colleges", "search",
]);

const IMPORT_MONTHS = {
  january: 1, february: 2, march: 3, april: 4, may: 5, june: 6, july: 7,
  august: 8, september: 9, october: 10, november: 11, december: 12,
  jan: 1, feb: 2, mar: 3, apr: 4, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9,
  oct: 10, nov: 11, dec: 12,
};

function importDateFrom(text) {
  const named = text.match(
    /\b(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})\b/i);
  const numeric = text.match(/\b(\d{1,2})[/-](\d{1,2})[/-](\d{4})\b/);
  let year, month, day;
  if (named) {
    month = IMPORT_MONTHS[named[1].toLowerCase()];
    day = Number(named[2]);
    year = Number(named[3]);
  } else if (numeric) {
    month = Number(numeric[1]);
    day = Number(numeric[2]);
    year = Number(numeric[3]);
  } else return "";
  if (month < 1 || month > 12 || day < 1 || day > 31) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return `${year}-${pad(month)}-${pad(day)}`;
}

function importPlanFrom(text) {
  const match = text.match(
    /\b(Early Decision(?:\s*(?:I{1,2}|1|2))?|Early Action|Regular Decision|Rolling Admission|Priority(?:\s+Deadline)?)\b/i);
  if (!match) return "";
  return match[1].replace(/\s+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/\bIi\b/, "II").replace(/\bI\b/, "I");
}

function importStatusFrom(text) {
  if (/\bsubmitted\b/i.test(text)) return "Submitted";
  if (/\bin progress\b/i.test(text)) return "In progress";
  if (/\bnot started\b/i.test(text)) return "Researching";
  return "";
}

function cleanImportName(line) {
  let name = line
    .replace(/^[\s•·\-–—*]+/, "")
    .replace(/^\d{1,2}[.)]\s*/, "")
    .replace(/\s+/g, " ")
    .trim();
  // "Boston University - Boston, MA" -> "Boston University"
  name = name.replace(/\s+[-–—]\s+[^,]+,\s*[A-Z]{2}$/, "");
  name = name.replace(/[,;:]$/, "").trim();
  return name;
}

function isImportCandidate(name) {
  if (name.length < 3 || name.length > 90) return false;
  if (!/[A-Za-z]/.test(name)) return false;
  if (/[@$%]|https?:|www\./i.test(name)) return false;
  const lower = name.toLowerCase();
  if (IMPORT_IGNORE.has(lower)) return false;
  if (/^(deadline|due|application fee|fee|submitted|status|plan)\b/i.test(name)) return false;
  if (importDateFrom(name) && name.replace(/[^A-Za-z]/g, "").length < 12) return false;
  if (/^[^,]+,\s*[A-Z]{2}$/.test(name)) return false; // a bare "City, ST" line
  if (/\b(university|college|institute|school|academy|conservatory|polytechnic|seminary)\b/i.test(name)) return true;
  // Plain lists may hold names without a keyword ("MIT", "Caltech",
  // "The Cooper Union"): accept short, name-like lines.
  const words = name.split(" ");
  return words.length <= 7 && /^[A-Z0-9]/.test(name) && !/[.!?]$/.test(name);
}

function normalizeCollegeName(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function parseCollegeList(text) {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const found = [];
  let current = null;
  for (const rawLine of lines) {
    // Tab-separated rows (spreadsheet-style paste): first cell is the
    // college, the rest is context like plan / deadline / status.
    const cells = rawLine.split("\t").map((c) => c.trim()).filter(Boolean);
    const name = cleanImportName(cells[0] ?? "");
    if (isImportCandidate(name)) {
      current = { name, deadline: "", status: "", plan: "" };
      found.push(current);
      const context = cells.slice(1).join(" ");
      if (context) applyImportContext(current, context);
    } else if (current) {
      // Lines under a college in a copied dashboard (deadline, plan,
      // status) belong to that college.
      applyImportContext(current, rawLine);
    }
  }
  const existing = new Set(state.entries.college.map((e) => normalizeCollegeName(e.name)));
  const seen = new Set();
  return found.filter((item) => {
    const key = normalizeCollegeName(item.name);
    if (seen.has(key)) return false;
    seen.add(key);
    item.duplicate = existing.has(key);
    item.selected = !item.duplicate;
    return true;
  });
}

function applyImportContext(item, text) {
  if (!item.deadline) item.deadline = importDateFrom(text);
  if (!item.plan) item.plan = importPlanFrom(text);
  if (!item.status) item.status = importStatusFrom(text);
}

function renderCommonAppPreview() {
  const preview = document.getElementById("commonAppPreview");
  const confirmBtn = document.getElementById("confirmCommonAppBtn");
  if (!commonAppText.value.trim()) {
    preview.innerHTML = `<p class="common-app-empty">${t("importPreviewEmpty")}</p>`;
  } else if (!parsedImport.length) {
    preview.innerHTML = `<p class="common-app-empty">${t("importPreviewNone")}</p>`;
  } else {
    preview.innerHTML = `
      <p class="common-app-found">${t("importFound", { n: parsedImport.length })}</p>
      <ul class="common-app-list">
        ${parsedImport.map((item, i) => `
          <li class="${item.duplicate ? "duplicate" : ""}">
            <label class="checkbox">
              <input type="checkbox" data-import-check="${i}"
                     ${item.selected ? "checked" : ""} ${item.duplicate ? "disabled" : ""} />
            </label>
            <input type="text" data-import-name="${i}" value="${escapeHtml(item.name)}"
                   ${item.duplicate ? "disabled" : ""} aria-label="${escapeHtml(item.name)}" />
            <span class="common-app-meta">
              ${item.duplicate ? t("alreadyAdded") : ""}
              ${item.plan ? escapeHtml(item.plan) : ""}
              ${item.deadline ? t("deadlineFound", {
                date: new Date(item.deadline + "T00:00:00").toLocaleDateString(
                  lang === "es" ? "es" : "en", { month: "short", day: "numeric", year: "numeric" }),
              }) : ""}
              ${item.status ? escapeHtml(statusText(item.status)) : ""}
            </span>
          </li>`).join("")}
      </ul>`;
  }
  const count = parsedImport.filter((i) => i.selected && !i.duplicate).length;
  confirmBtn.disabled = count === 0;
  confirmBtn.textContent = t("addColleges", { n: count });
}

function refreshCommonAppLanguage() {
  const select = document.getElementById("commonAppStatus");
  const value = select.value || "In progress";
  select.innerHTML = SECTIONS.college.statuses.map((s) =>
    `<option value="${escapeHtml(s)}">${escapeHtml(statusText(s))}</option>`).join("");
  select.value = value;
  renderCommonAppPreview();
}

document.getElementById("commonAppBtn").addEventListener("click", () => {
  commonAppText.value = "";
  parsedImport = [];
  document.getElementById("commonAppStarter").checked = true;
  refreshCommonAppLanguage();
  commonAppDialog.showModal();
  commonAppText.focus();
});
document.getElementById("closeCommonAppBtn").addEventListener("click", () =>
  commonAppDialog.close());
document.getElementById("cancelCommonAppBtn").addEventListener("click", () =>
  commonAppDialog.close());
commonAppDialog.addEventListener("click", (event) => {
  if (event.target === commonAppDialog) commonAppDialog.close();
});

commonAppText.addEventListener("input", () => {
  parsedImport = parseCollegeList(commonAppText.value);
  renderCommonAppPreview();
});

document.getElementById("commonAppPreview").addEventListener("input", (event) => {
  const check = event.target.closest("[data-import-check]");
  const nameInput = event.target.closest("[data-import-name]");
  if (check) {
    parsedImport[Number(check.dataset.importCheck)].selected = check.checked;
    renderCommonAppPreview();
  } else if (nameInput) {
    const item = parsedImport[Number(nameInput.dataset.importName)];
    item.name = nameInput.value.trim();
    const existing = new Set(state.entries.college.map((e) => normalizeCollegeName(e.name)));
    item.duplicate = existing.has(normalizeCollegeName(item.name));
    if (item.duplicate) item.selected = false;
    // Update only the confirm button here so typing keeps focus.
    const count = parsedImport.filter((i) => i.selected && !i.duplicate && i.name).length;
    const confirmBtn = document.getElementById("confirmCommonAppBtn");
    confirmBtn.disabled = count === 0;
    confirmBtn.textContent = t("addColleges", { n: count });
  }
});

document.getElementById("confirmCommonAppBtn").addEventListener("click", () => {
  const chosen = parsedImport.filter((i) => i.selected && !i.duplicate && i.name);
  if (!chosen.length) return;
  const fallbackStatus = document.getElementById("commonAppStatus").value;
  const withStarter = document.getElementById("commonAppStarter").checked;
  for (const item of chosen) {
    state.entries.college.push({
      id: uid(),
      name: item.name,
      detail: "",
      deadline: item.deadline,
      status: item.status || fallbackStatus,
      link: "",
      notes: t("importedNote") + (item.plan ? ` · ${item.plan}` : ""),
      image: "",
      checklist: withStarter
        ? starterText("college").map((text) => ({ id: uid(), text, done: false }))
        : [],
    });
  }
  const skipped = parsedImport.filter((i) => i.duplicate).length;
  save();
  commonAppDialog.close();
  setSection("college");
  alert(t("importDone", { n: chosen.length }) +
    (skipped ? t("importSkipped", { n: skipped }) : ""));
});

/* ---------- settings popup + language toggle ---------- */

const settingsDialog = document.getElementById("settingsDialog");

function applyStaticLanguage() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    el.title = t(el.dataset.i18nTitle);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  });
  document.querySelectorAll(".nav-item[data-section]").forEach((item) => {
    item.title = sectionText(item.dataset.section, "label");
  });
  document.getElementById("settingsBtn").title = t("settings");
  document.querySelectorAll(".lang-option").forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  setSidebarCollapsed(appShell.classList.contains("sidebar-collapsed"));
}

function setLanguage(next) {
  lang = next === "es" ? "es" : "en";
  try { localStorage.setItem(LANG_KEY, lang); } catch {}
  const query = els.search.value;
  applyStaticLanguage();
  setSection(currentSection); // re-renders every dynamic string
  els.search.value = query;
  if (currentSection !== "home") renderEntries();
  refreshCommonAppLanguage();
}

document.getElementById("settingsBtn").addEventListener("click", () => {
  applyStaticLanguage();
  settingsDialog.showModal();
});
document.getElementById("closeSettingsBtn").addEventListener("click", () =>
  settingsDialog.close());
settingsDialog.addEventListener("click", (event) => {
  if (event.target === settingsDialog) settingsDialog.close();
});
document.querySelectorAll(".lang-option").forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

applyStaticLanguage();
setSection("home");
