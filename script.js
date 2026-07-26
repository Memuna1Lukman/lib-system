/* =========================================================
   MARROW LIBRARY — application logic
   Everything is vanilla JS, no dependencies. Data lives only
   in memory + localStorage so the demo works with no backend.
   ========================================================= */

/* ---------- Genre metadata (Dewey-ish call number prefix + accent color) ---------- */
const GENRE_META = {
  "Fiction":         { dewey: "813", color: "var(--g-fiction)" },
  "Science Fiction": { dewey: "823", color: "var(--g-scifi)" },
  "Fantasy":         { dewey: "833", color: "var(--g-fantasy)" },
  "Mystery":         { dewey: "843", color: "var(--g-mystery)" },
  "Romance":         { dewey: "853", color: "var(--g-romance)" },
  "Non-Fiction":     { dewey: "203", color: "var(--g-nonfiction)" },
  "Biography":       { dewey: "920", color: "var(--g-biography)" },
  "History":         { dewey: "909", color: "var(--g-history)" },
  "Poetry":          { dewey: "811", color: "var(--g-poetry)" },
  "Horror":          { dewey: "863", color: "var(--g-horror)" },
  "Thriller":        { dewey: "864", color: "var(--g-thriller)" },
  "Philosophy":      { dewey: "100", color: "var(--g-philosophy)" },
  "Science":         { dewey: "500", color: "var(--g-science)" },
  "Classic":         { dewey: "815", color: "var(--g-classic)" },
};

const STAFF_PASSCODE = "1895"; // flavor-only "auth", not real security
const STORAGE_KEY = "marrowLibrary.books";

/* ---------- Mock catalog (20 titles) ---------- */
const INITIAL_BOOKS = [
  { id: "b01", title: "The Glass Orchard", author: "Wren Halloway", genre: "Fiction",
    description: "Three sisters return to their family's failing orchard and unearth the quiet lie that held their childhood together.",
    cover: "https://picsum.photos/seed/glass-orchard/400/520", callNumber: "813.5 H198g" },
  { id: "b02", title: "Static Between Stars", author: "Kai Ondera", genre: "Science Fiction",
    description: "A relay-station operator intercepts a signal that shouldn't exist, and has eleven hours to decide whether to answer it.",
    cover: "https://picsum.photos/seed/static-stars/400/520", callNumber: "823.9 O53s" },
  { id: "b03", title: "The Cartographer's Oath", author: "Iris Vane", genre: "Fantasy",
    description: "A mapmaker sworn never to chart the eastern mountains is hired to do exactly that, for a client who won't say why.",
    cover: "https://picsum.photos/seed/cartographer/400/520", callNumber: "833.7 V275c" },
  { id: "b04", title: "Six Doors on Larkspur Lane", author: "Edmund Choi", genre: "Mystery",
    description: "A retired locksmith is pulled back into the trade when every door on one quiet street is found locked from the wrong side.",
    cover: "https://picsum.photos/seed/larkspur-lane/400/520", callNumber: "843.2 C453s" },
  { id: "b05", title: "A Season of Paper Boats", author: "Marisol Duarte", genre: "Romance",
    description: "Two rival letter-writers for a dying newspaper column fall for each other through the very words meant to keep readers apart.",
    cover: "https://picsum.photos/seed/paper-boats/400/520", callNumber: "853.6 D812s" },
  { id: "b06", title: "The Weight of Small Choices", author: "Priya Nathan", genre: "Non-Fiction",
    description: "A behavioral researcher traces how minor daily decisions compound into the shape of an entire life.", 
    cover: "https://picsum.photos/seed/small-choices/400/520", callNumber: "203.1 N214w" },
  { id: "b07", title: "Riversong: A Life in Ink", author: "Toma Reyes", genre: "Biography",
    description: "The authorized account of a printmaker who documented three revolutions from inside a one-room press.",
    cover: "https://picsum.photos/seed/riversong/400/520", callNumber: "920 R456r" },
  { id: "b08", title: "The Salt Roads", author: "Constance Ibarra", genre: "History",
    description: "A sweeping account of the inland trade routes that moved salt, language, and rebellion across three centuries.",
    cover: "https://picsum.photos/seed/salt-roads/400/520", callNumber: "909.1 I19s" },
  { id: "b09", title: "Sediment & Static", author: "Auden Marsh", genre: "Poetry",
    description: "A collection built from the sound of rivers and radios, mapping what settles and what keeps transmitting.",
    cover: "https://picsum.photos/seed/sediment-static/400/520", callNumber: "811.6 M369s" },
  { id: "b10", title: "What the Cellar Keeps", author: "Nadia Fenwick", genre: "Horror",
    description: "A family inherits a farmhouse with a cellar that appears, each year, exactly one shelf smaller than before.",
    cover: "https://picsum.photos/seed/cellar-keeps/400/520", callNumber: "863.4 F396w" },
  { id: "b11", title: "The Ninth Ledger", author: "Marcus Devereux", genre: "Thriller",
    description: "An auditor finds her own signature in a set of accounts she has never seen, dated three years before she was hired.",
    cover: "https://picsum.photos/seed/ninth-ledger/400/520", callNumber: "864.1 D496n" },
  { id: "b12", title: "On Being Nearly Finished", author: "Elias Storm", genre: "Philosophy",
    description: "A compact, wry argument for treating incompleteness as a permanent condition worth designing a life around.",
    cover: "https://picsum.photos/seed/nearly-finished/400/520", callNumber: "100.8 S881o" },
  { id: "b13", title: "The Architecture of Weather", author: "Sam Okafor", genre: "Science",
    description: "A meteorologist explains storm systems as structures — with foundations, load paths, and failure points — for the layperson.",
    cover: "https://picsum.photos/seed/architecture-weather/400/520", callNumber: "500.2 O38a" },
  { id: "b14", title: "The Long Correspondence", author: "Beatrice Alden", genre: "Classic",
    description: "First published in 1911: two estranged cousins rebuild a friendship entirely through letters neither intends to send.",
    cover: "https://picsum.photos/seed/long-correspondence/400/520", callNumber: "815.4 A398l" },
  { id: "b15", title: "Wolves of the Quiet Court", author: "Iris Vane", genre: "Fantasy",
    description: "A minor court poet becomes the last witness to a coup carried out entirely through etiquette and silence.",
    cover: "https://picsum.photos/seed/quiet-court/400/520", callNumber: "833.7 V275w" },
  { id: "b16", title: "The Apiarist's Alibi", author: "Edmund Choi", genre: "Mystery",
    description: "A beekeeper's precise records of her hives become the only evidence that can clear her of a crime across town.",
    cover: "https://picsum.photos/seed/apiarist-alibi/400/520", callNumber: "843.2 C453a" },
  { id: "b17", title: "Last Transmission from Halcyon", author: "Kai Ondera", genre: "Science Fiction",
    description: "The final broadcast from a failing colony ship, reconstructed decades later by the daughter of its last engineer.",
    cover: "https://picsum.photos/seed/halcyon/400/520", callNumber: "823.9 O53l" },
  { id: "b18", title: "A Field Guide to Leaving", author: "Priya Nathan", genre: "Non-Fiction",
    description: "Part memoir, part manual: practical notes on packing up a life, written across eleven moves in fourteen years.",
    cover: "https://picsum.photos/seed/field-guide-leaving/400/520", callNumber: "203.1 N214f" },
  { id: "b19", title: "Low Tide Choir", author: "Auden Marsh", genre: "Poetry",
    description: "Coastal elegies and work songs collected from a decade spent in fishing towns slowly being abandoned to the water.",
    cover: "https://picsum.photos/seed/low-tide-choir/400/520", callNumber: "811.6 M369l" },
  { id: "b20", title: "Nine Miles of Silence", author: "Marcus Devereux", genre: "Thriller",
    description: "A dispatcher realizes the emergency call she's guiding a stranger through is coming from her own street, nine years ago.",
    cover: "https://picsum.photos/seed/nine-miles-silence/400/520", callNumber: "864.1 D496n" },
];

/* ---------- State ---------- */
let books = loadBooks();
let searchTerm = "";
let activeGenre = "all";
let isStaffAuthenticated = false;

/* ---------- DOM references ---------- */
const tabUser = document.getElementById("tabUser");
const tabAdmin = document.getElementById("tabAdmin");
const userView = document.getElementById("userView");
const adminView = document.getElementById("adminView");

const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");
const resultCount = document.getElementById("resultCount");
const catalogGrid = document.getElementById("catalogGrid");
const emptyState = document.getElementById("emptyState");

const adminGate = document.getElementById("adminGate");
const acquisitionsPanel = document.getElementById("acquisitionsPanel");
const gateForm = document.getElementById("gateForm");
const passcodeInput = document.getElementById("passcodeInput");
const gateError = document.getElementById("gateError");
const lockDeskBtn = document.getElementById("lockDeskBtn");

const addBookForm = document.getElementById("addBookForm");
const fieldGenre = document.getElementById("fieldGenre");
const fieldCover = document.getElementById("fieldCover");
const coverPreview = document.getElementById("coverPreview");
const manageList = document.getElementById("manageList");
const manageCount = document.getElementById("manageCount");

const toast = document.getElementById("toast");

/* =========================================================
   Persistence helpers
   ========================================================= */
function loadBooks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : structuredClone(INITIAL_BOOKS);
  } catch {
    return structuredClone(INITIAL_BOOKS);
  }
}

function saveBooks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  } catch {
    /* localStorage unavailable — app still works for the session */
  }
}

/* =========================================================
   Init
   ========================================================= */
function init() {
  populateGenreDropdowns();
  renderCatalog();
  renderManageList();
  bindEvents();
}

function populateGenreDropdowns() {
  const genres = Object.keys(GENRE_META);

  genres.forEach((genre) => {
    const option = document.createElement("option");
    option.value = genre;
    option.textContent = genre;
    genreFilter.appendChild(option);
  });

  genres.forEach((genre) => {
    const option = document.createElement("option");
    option.value = genre;
    option.textContent = genre;
    fieldGenre.appendChild(option);
  });
}

/* =========================================================
   Rendering — user catalog
   ========================================================= */
function getFilteredBooks() {
  const term = searchTerm.trim().toLowerCase();

  return books.filter((book) => {
    const matchesGenre = activeGenre === "all" || book.genre === activeGenre;
    const matchesTerm =
      term === "" ||
      book.title.toLowerCase().includes(term) ||
      book.author.toLowerCase().includes(term) ||
      book.genre.toLowerCase().includes(term);
    return matchesGenre && matchesTerm;
  });
}

function renderCatalog() {
  const filtered = getFilteredBooks();

  catalogGrid.innerHTML = "";
  catalogGrid.hidden = filtered.length === 0;
  emptyState.hidden = filtered.length !== 0;

  resultCount.textContent = `Showing ${filtered.length} of ${books.length} title${books.length === 1 ? "" : "s"}`;

  filtered.forEach((book) => catalogGrid.appendChild(createBookCard(book)));
}

function createBookCard(book) {
  const meta = GENRE_META[book.genre] || { color: "var(--forest)" };

  const card = document.createElement("article");
  card.className = "book-card";
  card.style.setProperty("--genre-color", meta.color);

  card.innerHTML = `
    <p class="call-number">${escapeHtml(book.callNumber || "")}</p>
    <span class="genre-flag">${escapeHtml(book.genre)}</span>
    <div class="cover-wrap">
      <img src="${escapeHtml(book.cover)}" alt="Cover of ${escapeHtml(book.title)}" loading="lazy" />
    </div>
    <div class="book-body">
      <h3 class="book-title">${escapeHtml(book.title)}</h3>
      <p class="book-author">${escapeHtml(book.author)}</p>
      <p class="book-description">${escapeHtml(book.description)}</p>
      <button class="checkout-btn" data-action="checkout" data-id="${book.id}" type="button">
        <span class="stamp-icon">✓</span>
        <span class="btn-label">Check Out</span>
      </button>
    </div>
  `;

  return card;
}

/* Simulated download / checkout */
function handleCheckout(bookId, buttonEl) {
  const book = books.find((b) => b.id === bookId);
  if (!book) return;

  buttonEl.classList.add("is-checked-out");
  buttonEl.querySelector(".btn-label").textContent = "Checked Out";

  showToast(`"${book.title}" is downloading — enjoy the read.`);

  // Reset the button after a few seconds so the demo can be repeated
  setTimeout(() => {
    buttonEl.classList.remove("is-checked-out");
    buttonEl.querySelector(".btn-label").textContent = "Check Out";
  }, 2400);
}

/* =========================================================
   Rendering — admin management list
   ========================================================= */
function renderManageList() {
  manageList.innerHTML = "";
  manageCount.textContent = `(${books.length})`;

  books.forEach((book) => {
    const meta = GENRE_META[book.genre] || { color: "var(--forest)" };
    const item = document.createElement("li");
    item.className = "manage-item";
    item.style.setProperty("--genre-color", meta.color);

    item.innerHTML = `
      <div class="manage-thumb">
        <img src="${escapeHtml(book.cover)}" alt="" loading="lazy" />
      </div>
      <div class="manage-info">
        <span class="title">${escapeHtml(book.title)}</span>
        <span class="meta">${escapeHtml(book.author)} · ${escapeHtml(book.genre)}</span>
      </div>
      <button class="remove-btn" data-action="remove" data-id="${book.id}" type="button">Withdraw</button>
    `;

    manageList.appendChild(item);
  });
}

/* =========================================================
   Admin — add / remove books
   ========================================================= */
function generateCallNumber(genre, author, title) {
  const dewey = (GENRE_META[genre] && GENRE_META[genre].dewey) || "000";
  const cutterLetter = (author.trim()[0] || "X").toUpperCase();
  const titleLetter = (title.trim()[0] || "x").toLowerCase();
  const num = Math.floor(10 + Math.random() * 89);
  return `${dewey}.${num % 10} ${cutterLetter}${num}${titleLetter}`;
}

function handleAddBook(event) {
  event.preventDefault();

  const formData = new FormData(addBookForm);
  const title = formData.get("title").trim();
  const author = formData.get("author").trim();
  const genre = formData.get("genre");
  const description = formData.get("description").trim();
  let cover = formData.get("cover").trim();

  if (!title || !author || !genre || !description) return;

  if (!cover) {
    // Auto-assign a cover from the archive using the title as a seed
    const seed = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    cover = `https://picsum.photos/seed/${seed || Date.now()}/400/520`;
  }

  const newBook = {
    id: `b${Date.now()}`,
    title,
    author,
    genre,
    description,
    cover,
    callNumber: generateCallNumber(genre, author, title),
  };

  books.unshift(newBook);
  saveBooks();

  renderCatalog();
  renderManageList();
  addBookForm.reset();
  resetCoverPreview();

  showToast(`"${newBook.title}" was added to the catalog.`);
}

function handleRemoveBook(bookId) {
  const book = books.find((b) => b.id === bookId);
  if (!book) return;

  books = books.filter((b) => b.id !== bookId);
  saveBooks();

  renderCatalog();
  renderManageList();

  showToast(`"${book.title}" was withdrawn from the collection.`);
}

/* =========================================================
   Admin — passcode gate
   ========================================================= */
function handleGateSubmit(event) {
  event.preventDefault();

  if (passcodeInput.value.trim() === STAFF_PASSCODE) {
    isStaffAuthenticated = true;
    adminGate.hidden = true;
    acquisitionsPanel.hidden = false;
    gateError.hidden = true;
    passcodeInput.value = "";
  } else {
    gateError.hidden = false;
    passcodeInput.value = "";
    passcodeInput.focus();
  }
}

function lockDesk() {
  isStaffAuthenticated = false;
  adminGate.hidden = false;
  acquisitionsPanel.hidden = true;
}

/* =========================================================
   View switching
   ========================================================= */
function switchView(view) {
  const showUser = view === "user";

  userView.hidden = !showUser;
  adminView.hidden = showUser;

  tabUser.classList.toggle("is-active", showUser);
  tabAdmin.classList.toggle("is-active", !showUser);
  tabUser.setAttribute("aria-selected", String(showUser));
  tabAdmin.setAttribute("aria-selected", String(!showUser));
}

/* =========================================================
   Toast notifications
   ========================================================= */
let toastTimer = null;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 3200);
}

/* =========================================================
   Cover preview (admin form)
   ========================================================= */
function updateCoverPreview() {
  const url = fieldCover.value.trim();

  if (!url) {
    resetCoverPreview();
    return;
  }

  coverPreview.innerHTML = `<img src="${escapeHtml(url)}" alt="" onerror="this.parentElement.innerHTML='<span>Couldn\\'t load that image</span>'" />`;
}

function resetCoverPreview() {
  coverPreview.innerHTML = "<span>Cover preview</span>";
}

/* =========================================================
   Utilities
   ========================================================= */
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}

// Fallback for environments without structuredClone
if (typeof structuredClone === "undefined") {
  window.structuredClone = (obj) => JSON.parse(JSON.stringify(obj));
}

/* =========================================================
   Event bindings
   ========================================================= */
function bindEvents() {
  tabUser.addEventListener("click", () => switchView("user"));
  tabAdmin.addEventListener("click", () => switchView("admin"));

  searchInput.addEventListener("input", (e) => {
    searchTerm = e.target.value;
    renderCatalog();
  });

  genreFilter.addEventListener("change", (e) => {
    activeGenre = e.target.value;
    renderCatalog();
  });

  // Event delegation for checkout buttons (catalog re-renders often)
  catalogGrid.addEventListener("click", (e) => {
    const btn = e.target.closest('[data-action="checkout"]');
    if (btn) handleCheckout(btn.dataset.id, btn);
  });

  gateForm.addEventListener("submit", handleGateSubmit);
  lockDeskBtn.addEventListener("click", lockDesk);

  addBookForm.addEventListener("submit", handleAddBook);
  fieldCover.addEventListener("input", updateCoverPreview);

  manageList.addEventListener("click", (e) => {
    const btn = e.target.closest('[data-action="remove"]');
    if (btn) handleRemoveBook(btn.dataset.id);
  });
}

init();
