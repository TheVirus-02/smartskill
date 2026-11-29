/* =========================================================
   CINEHUB — APPLICATION DATA & INTERACTIVE LOGIC
   Edit the MOVIES array below to add your own titles!
   ========================================================= */

const MOVIES = [
  {
    id: "velvet-crown",
    title: "Velvet Crown",
    tag: "FEATURED BIOPIC",
    subtitle: "Feature Film",
    director: "a Julian Vance film",
    year: 2025,
    runtime: "2h 28m",
    rating: 8.1,
    stars: 4,
    category: "popular",
    genres: ["Biography", "Drama", "Music"],
    cast: "Lucas Sterling (Johnny Vance), Arthur Pendelton (Col. Marcus Cole), Clara Vance (Evelyn)",
    synopsis:
      "The electrifying rise of a rebellious small-town guitarist who transforms 1960s rock-and-roll while navigating fame, loyalty, and an intense partnership with his enigmatic manager.",
    poster: "images/velvet-crown-poster.jpg",
    backdrop: "images/velvet-crown-backdrop.jpg",
    scenes: [
      { img: "images/velvet-crown-backdrop.jpg", caption: "Midnight Encore — Live at the Grand Theater" },
      { img: "images/concert-crowd-scene.jpg", caption: "Opening Night — Sold-Out Tour Debut" },
      { img: "images/crimson-mandala-backdrop.jpg", caption: "Backstage Shadows — The Turning Point" },
      { img: "images/neon-metropolis-backdrop.jpg", caption: "Late Night Arrival in the City" }
    ]
  },
  {
    id: "crimson-mandala",
    title: "Crimson Mandala",
    tag: "ORIGINAL SERIES",
    subtitle: "Season 1",
    director: "created by Meera Kapoor",
    year: 2025,
    runtime: "8 Episodes",
    rating: 8.4,
    stars: 4.5,
    category: "popular",
    genres: ["Crime", "Drama", "Mystery"],
    cast: "Ananya Verma (Inspector Rhea), Vikram Rao (Dr. Kabir), Elena Morales (Sonia)",
    synopsis:
      "When a series of ritualistic clues points toward a forgotten subterranean sanctuary, a relentless homicide detective uncovers a centuries-old conspiracy hidden beneath the city.",
    poster: "images/crimson-mandala-poster.jpg",
    backdrop: "images/crimson-mandala-backdrop.jpg",
    scenes: [
      { img: "images/crimson-mandala-backdrop.jpg", caption: "Episode 1 — The Glowing Chamber" },
      { img: "images/neon-metropolis-backdrop.jpg", caption: "Episode 3 — Rainy Precinct Chase" },
      { img: "images/velvet-crown-backdrop.jpg", caption: "Episode 5 — The Underground Club" },
      { img: "images/concert-crowd-scene.jpg", caption: "Episode 8 — Citywide Vigil" }
    ]
  },
  {
    id: "iron-horizon",
    title: "Iron Horizon",
    tag: "SCI-FI ACTION",
    subtitle: "IMAX Edition",
    director: "a Marcus Hale film",
    year: 2025,
    runtime: "2h 14m",
    rating: 7.8,
    stars: 4,
    category: "popular",
    genres: ["Action", "Sci-Fi", "Adventure"],
    cast: "Devon Cross (Commander Kael), Nadia Chen (Dr. Lin), Omar Haddad (Vex)",
    synopsis:
      "Stranded on a storm-ravaged frontier moon, an exiled vanguard soldier must cross a hostile valley before the twin eclipse awakens an ancient orbital defense grid.",
    poster: "images/iron-horizon-poster.jpg",
    backdrop: "images/neon-metropolis-backdrop.jpg",
    scenes: [
      { img: "images/neon-metropolis-backdrop.jpg", caption: "Outpost Sector 9 — Night Landing" },
      { img: "images/crimson-mandala-backdrop.jpg", caption: "The Ancient Vault Door" },
      { img: "images/velvet-crown-backdrop.jpg", caption: "Signal Tower Briefing" }
    ]
  },
  {
    id: "frostbound",
    title: "Frostbound",
    tag: "SURVIVAL THRILLER",
    subtitle: "Now In Theaters",
    director: "a Henrik Lindqvist film",
    year: 2026,
    runtime: "1h 58m",
    rating: 7.6,
    stars: 4,
    category: "nowPlaying",
    genres: ["Adventure", "Thriller", "Drama"],
    cast: "Jonas Berg (Erik Solberg), Freya Lind (Astrid), Samira Patel (Dr. Maya)",
    synopsis:
      "After an avalanche cuts off a polar research station, a veteran glaciologist embarks on a perilous trek across shifting ice crevasses to reach an emergency beacon.",
    poster: "images/frostbound-poster.jpg",
    backdrop: "images/crimson-mandala-backdrop.jpg",
    scenes: [
      { img: "images/crimson-mandala-backdrop.jpg", caption: "Sub-Glacial Cavern Discovery" },
      { img: "images/neon-metropolis-backdrop.jpg", caption: "Arctic Command Relay" },
      { img: "images/concert-crowd-scene.jpg", caption: "Base Camp Rescue Gathering" }
    ]
  },
  {
    id: "neon-metropolis",
    title: "Neon Metropolis",
    tag: "CYBERPUNK THRILLER",
    subtitle: "Director's Cut",
    director: "a Kenji Takahashi film",
    year: 2026,
    runtime: "2h 19m",
    rating: 8.6,
    stars: 5,
    category: "nowPlaying",
    genres: ["Sci-Fi", "Crime", "Thriller"],
    cast: "Julian Kurosawa (Detective Ren), Zoe Mercer (Nova), Tariq Al-Mansoor (Vance)",
    synopsis:
      "In a rain-drenched megacity of towering holograms and synthetic memories, a rogue investigator tracks a stolen neural archive that could rewrite human history.",
    poster: "images/neon-metropolis-poster.jpg",
    backdrop: "images/neon-metropolis-backdrop.jpg",
    scenes: [
      { img: "images/neon-metropolis-backdrop.jpg", caption: "Sector 4 Boulevard — Rainy Pursuit" },
      { img: "images/velvet-crown-backdrop.jpg", caption: "Analog Lounge Interrogation" },
      { img: "images/crimson-mandala-backdrop.jpg", caption: "The Core Server Vault" }
    ]
  },
  {
    id: "wildwood-tales",
    title: "Wildwood Tales",
    tag: "ANIMATED ADVENTURE",
    subtitle: "Family Favorite",
    director: "a Clara Bennett film",
    year: 2025,
    runtime: "1h 46m",
    rating: 8.0,
    stars: 4.5,
    category: "nowPlaying",
    genres: ["Animation", "Adventure", "Comedy"],
    cast: "Voices of Leo Park (Finn), Maya Brooks (Pip), David Thorne (Mayor Barnaby)",
    synopsis:
      "A quick-witted fox and an enthusiastic bunny cartographer team up across a lantern-lit animal metropolis to solve the mystery of the disappearing festival starlight.",
    poster: "images/wildwood-tales-poster.jpg",
    backdrop: "images/concert-crowd-scene.jpg",
    scenes: [
      { img: "images/concert-crowd-scene.jpg", caption: "Grand Lantern Festival Opening" },
      { img: "images/velvet-crown-backdrop.jpg", caption: "The Clocktower Concert" },
      { img: "images/neon-metropolis-backdrop.jpg", caption: "Downtown Lantern Parade" }
    ]
  }
];

/* =========================================================
   STATE MANAGEMENT (with safe localStorage persistence)
   ========================================================= */
const STORAGE_KEY_WATCHLIST = "cinehub_watchlist_v1";
const STORAGE_KEY_USER = "cinehub_user_v1";

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    // Ignore storage errors in restricted environments
  }
}

const state = {
  activeView: "featured",
  featuredId: "crimson-mandala",
  detailId: "velvet-crown",
  searchQuery: "",
  selectedGenre: "All",
  watchlist: loadJSON(STORAGE_KEY_WATCHLIST, ["velvet-crown"]),
  user: loadJSON(STORAGE_KEY_USER, null),
  playerInterval: null,
  playerProgress: 0,
  playerPlaying: false,
  lightboxScenes: [],
  lightboxIndex: 0
};

/* =========================================================
   DOM HELPERS
   ========================================================= */
const $ = (id) => document.getElementById(id);

function getMovieById(id) {
  return MOVIES.find((m) => m.id === id) || MOVIES[0];
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 2600);
}

function renderStars(count) {
  const full = Math.floor(count);
  const empty = 5 - full;
  return "★".repeat(full) + "☆".repeat(empty);
}

/* =========================================================
   VIEW NAVIGATION
   ========================================================= */
function setView(viewName) {
  state.activeView = viewName;

  document.querySelectorAll(".view").forEach((el) => {
    el.classList.toggle("active", el.id === `view-${viewName}`);
  });

  document.querySelectorAll(".nav-link").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });

  $("navLinks").classList.remove("open");
  $("notifPopover").classList.add("hidden");

  if (viewName === "featured") renderFeatured();
  if (viewName === "discover") renderDiscover();
  if (viewName === "detail") renderDetail();
  if (viewName === "watchlist") renderWatchlist();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openMovieDetail(movieId) {
  state.detailId = movieId;
  setView("detail");
}

/* =========================================================
   WATCHLIST ACTIONS
   ========================================================= */
function toggleWatchlist(movieId) {
  const idx = state.watchlist.indexOf(movieId);
  const movie = getMovieById(movieId);

  if (idx === -1) {
    state.watchlist.push(movieId);
    showToast(`Added "${movie.title}" to Watchlist`);
  } else {
    state.watchlist.splice(idx, 1);
    showToast(`Removed "${movie.title}" from Watchlist`);
  }

  saveJSON(STORAGE_KEY_WATCHLIST, state.watchlist);
  updateWatchlistBadge();

  if (state.activeView === "featured") renderFeatured();
  if (state.activeView === "discover") renderDiscover();
  if (state.activeView === "detail") renderDetail();
  if (state.activeView === "watchlist") renderWatchlist();
}

function updateWatchlistBadge() {
  $("watchlistBadge").textContent = String(state.watchlist.length);
}

/* =========================================================
   RENDER: VIEW 1 — FEATURED SHOWCASE
   ========================================================= */
function renderFeatured() {
  const movie = getMovieById(state.featuredId);
  const inWatchlist = state.watchlist.includes(movie.id);

  $("heroBg").style.backgroundImage = `url("${movie.backdrop}")`;
  $("heroTag").textContent = movie.tag;
  $("heroTitle").textContent = movie.title.toUpperCase();
  $("heroSubtitle").textContent = `${movie.subtitle} • ${movie.year} • ${movie.runtime}`;
  $("heroStars").textContent = renderStars(movie.stars);
  $("heroScore").textContent = `${movie.rating.toFixed(1)} / 10`;
  $("heroGenres").textContent = movie.genres.join("  |  ");
  $("heroDesc").textContent = movie.synopsis;
  $("heroWatchlistBtn").textContent = inWatchlist ? "✓ In Watchlist" : "+ Watchlist";

  const rail = $("heroPosterRail");
  rail.innerHTML = MOVIES.map(
    (m) => `
      <button type="button" class="rail-card ${m.id === movie.id ? "active" : ""}" data-hero-id="${m.id}">
        <img src="${m.poster}" alt="${m.title} poster" />
        <div class="rail-card-overlay">
          <div class="rail-card-title">${m.title}</div>
          <div class="rail-card-meta">${m.year} &bull; ★ ${m.rating.toFixed(1)}</div>
        </div>
      </button>
    `
  ).join("");

  rail.querySelectorAll("[data-hero-id]").forEach((card) => {
    card.addEventListener("click", () => {
      state.featuredId = card.dataset.heroId;
      renderFeatured();
    });
  });
}

/* =========================================================
   RENDER: VIEW 2 — DISCOVER MOVIES
   ========================================================= */
function getAllGenres() {
  const set = new Set(["All"]);
  MOVIES.forEach((m) => m.genres.forEach((g) => set.add(g)));
  return Array.from(set);
}

function buildMovieCardHTML(movie) {
  const saved = state.watchlist.includes(movie.id);
  return `
    <article class="movie-card">
      <div class="movie-card-poster" data-open-id="${movie.id}">
        <img src="${movie.poster}" alt="${movie.title} poster" />
        <span class="card-rating-pill">★ ${movie.rating.toFixed(1)}</span>
        <button
          type="button"
          class="card-save-btn ${saved ? "saved" : ""}"
          data-save-id="${movie.id}"
          aria-label="${saved ? "Remove from watchlist" : "Add to watchlist"}"
          title="${saved ? "In Watchlist" : "Add to Watchlist"}"
        >${saved ? "✓" : "+"}</button>
      </div>
      <div class="movie-card-body">
        <div class="movie-card-title" data-open-id="${movie.id}">${movie.title}</div>
        <div class="movie-card-sub">${movie.year} &bull; ${movie.genres.slice(0, 2).join(", ")}</div>
      </div>
    </article>
  `;
}

function bindCardEvents(container) {
  container.querySelectorAll("[data-open-id]").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (e.target.closest("[data-save-id]")) return;
      openMovieDetail(el.dataset.openId);
    });
  });

  container.querySelectorAll("[data-save-id]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleWatchlist(btn.dataset.saveId);
    });
  });
}

function renderGenrePills() {
  const container = $("genrePills");
  container.innerHTML = getAllGenres()
    .map(
      (g) => `
        <button type="button" class="genre-pill ${g === state.selectedGenre ? "active" : ""}" data-genre="${g}">
          ${g}
        </button>
      `
    )
    .join("");

  container.querySelectorAll("[data-genre]").forEach((pill) => {
    pill.addEventListener("click", () => {
      state.selectedGenre = pill.dataset.genre;
      renderDiscover();
    });
  });
}

function renderDiscover() {
  renderGenrePills();

  const q = state.searchQuery.trim().toLowerCase();
  $("clearSearchBtn").classList.toggle("hidden", q.length === 0);

  const filtered = MOVIES.filter((m) => {
    const matchesGenre = state.selectedGenre === "All" || m.genres.includes(state.selectedGenre);
    const haystack = `${m.title} ${m.director} ${m.cast} ${m.genres.join(" ")}`.toLowerCase();
    const matchesQuery = !q || haystack.includes(q);
    return matchesGenre && matchesQuery;
  });

  $("discoverCount").textContent = `${filtered.length} ${filtered.length === 1 ? "title" : "titles"}`;

  const popular = filtered.filter((m) => m.category === "popular");
  const nowPlaying = filtered.filter((m) => m.category === "nowPlaying");

  $("popularSection").classList.toggle("hidden", popular.length === 0);
  $("nowPlayingSection").classList.toggle("hidden", nowPlaying.length === 0);
  $("discoverEmpty").classList.toggle("hidden", filtered.length > 0);

  $("popularGrid").innerHTML = popular.map(buildMovieCardHTML).join("");
  $("nowPlayingGrid").innerHTML = nowPlaying.map(buildMovieCardHTML).join("");

  bindCardEvents($("popularGrid"));
  bindCardEvents($("nowPlayingGrid"));
}

/* =========================================================
   RENDER: VIEW 3 — MOVIE DETAIL (Movie Hub Layout)
   ========================================================= */
function renderDetail() {
  const movie = getMovieById(state.detailId);
  const inWatchlist = state.watchlist.includes(movie.id);

  $("detailBg").style.backgroundImage = `url("${movie.backdrop}")`;
  $("detailDirector").textContent = movie.director;
  $("detailTitle").textContent = movie.title.toUpperCase();
  $("detailRating").textContent = movie.rating.toFixed(1);
  $("detailRuntime").textContent = movie.runtime;
  $("detailYear").textContent = String(movie.year);
  $("detailGenres").textContent = movie.genres.join("   ");
  $("detailCast").textContent = movie.cast;
  $("detailSynopsis").textContent = movie.synopsis;
  $("detailPoster").src = movie.poster;
  $("detailPoster").alt = `${movie.title} poster`;
  $("detailWatchlistBtn").textContent = inWatchlist ? "✓ In Watchlist" : "+ Add to Watchlist";

  const track = $("scenesTrack");
  track.innerHTML = movie.scenes
    .map(
      (scene, index) => `
        <button type="button" class="scene-thumb" data-scene-idx="${index}" title="${scene.caption}">
          <img src="${scene.img}" alt="${scene.caption}" />
          <span class="scene-play-badge">
            <span class="scene-play-circle">
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                <path d="M8 5v14l11-7z"></path>
              </svg>
            </span>
          </span>
        </button>
      `
    )
    .join("");

  track.querySelectorAll("[data-scene-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightbox(movie.scenes, Number(btn.dataset.sceneIdx));
    });
  });
}

/* =========================================================
   RENDER: VIEW 4 — WATCHLIST
   ========================================================= */
function renderWatchlist() {
  const savedMovies = MOVIES.filter((m) => state.watchlist.includes(m.id));
  $("watchlistCount").textContent = `${savedMovies.length} saved`;
  $("watchlistEmpty").classList.toggle("hidden", savedMovies.length > 0);
  $("watchlistGrid").innerHTML = savedMovies.map(buildMovieCardHTML).join("");
  bindCardEvents($("watchlistGrid"));
}

/* =========================================================
   TRAILER / PLAYER MODAL
   ========================================================= */
function openPlayer(movie) {
  $("playerModalTitle").textContent = movie.title;
  $("playerModalMeta").textContent = `${movie.year} • ${movie.runtime} • ${movie.genres.join(", ")}`;
  $("playerPosterBg").src = movie.backdrop;
  $("playerModal").classList.remove("hidden");

  state.playerProgress = 0;
  $("playerSeek").value = "0";
  updatePlayerTime();
  startPlayback();
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

function updatePlayerTime() {
  const totalSec = 135; // 2:15 trailer duration
  const currentSec = Math.round((state.playerProgress / 100) * totalSec);
  $("playerTime").textContent = `${formatTime(currentSec)} / ${formatTime(totalSec)}`;
}

function startPlayback() {
  clearInterval(state.playerInterval);
  state.playerPlaying = true;
  $("playerMiniPlay").textContent = "Pause";
  $("playerPlayIcon").innerHTML = '<rect x="6" y="5" width="4" height="14"></rect><rect x="14" y="5" width="4" height="14"></rect>';

  state.playerInterval = setInterval(() => {
    if (state.playerProgress >= 100) {
      pausePlayback();
      return;
    }
    state.playerProgress = Math.min(100, state.playerProgress + 1);
    $("playerSeek").value = String(state.playerProgress);
    updatePlayerTime();
  }, 500);
}

function pausePlayback() {
  clearInterval(state.playerInterval);
  state.playerPlaying = false;
  $("playerMiniPlay").textContent = "Play";
  $("playerPlayIcon").innerHTML = '<path d="M8 5v14l11-7z"></path>';
}

function closePlayer() {
  pausePlayback();
  $("playerModal").classList.add("hidden");
}

/* =========================================================
   SCENE LIGHTBOX MODAL
   ========================================================= */
function openLightbox(scenes, index) {
  state.lightboxScenes = scenes;
  state.lightboxIndex = index;
  renderLightbox();
  $("lightboxModal").classList.remove("hidden");
}

function renderLightbox() {
  const item = state.lightboxScenes[state.lightboxIndex];
  if (!item) return;
  $("lightboxImg").src = item.img;
  $("lightboxCaption").textContent = `${item.caption} (${state.lightboxIndex + 1} / ${state.lightboxScenes.length})`;
}

/* =========================================================
   AUTH (LOGIN / LOGOUT)
   ========================================================= */
function renderAuth() {
  const container = $("authControls");
  if (state.user) {
    const initial = state.user.name.charAt(0).toUpperCase();
    container.innerHTML = `
      <span class="user-pill">
        <span class="user-avatar">${initial}</span>
        <span>${state.user.name}</span>
        <button type="button" class="text-btn" id="logoutBtn">Logout</button>
      </span>
    `;
    $("logoutBtn").addEventListener("click", () => {
      state.user = null;
      saveJSON(STORAGE_KEY_USER, null);
      renderAuth();
      showToast("Signed out");
    });
  } else {
    container.innerHTML = '<button type="button" class="btn-login" id="openLoginBtn">Login</button>';
    $("openLoginBtn").addEventListener("click", () => {
      $("loginModal").classList.remove("hidden");
      $("loginUsername").focus();
    });
  }
}

/* =========================================================
   CLIPBOARD HELPER (sandbox-safe fallback)
   ========================================================= */
function copyShareLink(movie) {
  const text = `${movie.title} (${movie.year}) — Watch on CineHub`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => showToast("Movie link copied to clipboard"),
      () => fallbackCopy(text)
    );
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    showToast("Movie link copied to clipboard");
  } catch (err) {
    showToast("Share ready: " + text);
  }
  document.body.removeChild(ta);
}

/* =========================================================
   INITIALIZE EVENT LISTENERS
   ========================================================= */
function init() {
  // Navigation
  $("brandBtn").addEventListener("click", () => setView("featured"));
  document.querySelectorAll(".nav-link").forEach((btn) => {
    btn.addEventListener("click", () => setView(btn.dataset.view));
  });
  $("mobileMenuBtn").addEventListener("click", () => {
    $("navLinks").classList.toggle("open");
  });

  // Quick search jumps to Discover & focuses search input
  $("quickSearchBtn").addEventListener("click", () => {
    setView("discover");
    setTimeout(() => $("discoverSearchInput").focus(), 60);
  });

  // Notifications popover
  $("notifBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    $("notifPopover").classList.toggle("hidden");
  });
  $("markReadBtn").addEventListener("click", () => {
    $("notifDot").classList.add("hidden");
    $("notifPopover").classList.add("hidden");
    showToast("Notifications marked as read");
  });
  document.querySelectorAll("[data-open-movie]").forEach((btn) => {
    btn.addEventListener("click", () => openMovieDetail(btn.dataset.openMovie));
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".notif-wrap")) {
      $("notifPopover").classList.add("hidden");
    }
  });

  // Featured View Buttons
  $("heroWatchBtn").addEventListener("click", () => openPlayer(getMovieById(state.featuredId)));
  $("heroTrailerBtn").addEventListener("click", () => openPlayer(getMovieById(state.featuredId)));
  $("heroDetailsBtn").addEventListener("click", () => openMovieDetail(state.featuredId));
  $("heroWatchlistBtn").addEventListener("click", () => toggleWatchlist(state.featuredId));

  // Discover Search & Filters
  $("discoverSearchInput").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderDiscover();
  });
  $("clearSearchBtn").addEventListener("click", () => {
    state.searchQuery = "";
    $("discoverSearchInput").value = "";
    renderDiscover();
  });
  $("resetFiltersBtn").addEventListener("click", () => {
    state.searchQuery = "";
    state.selectedGenre = "All";
    $("discoverSearchInput").value = "";
    renderDiscover();
  });

  // Movie Detail Buttons
  $("detailBackBtn").addEventListener("click", () => setView("discover"));
  $("detailPlayBtn").addEventListener("click", () => openPlayer(getMovieById(state.detailId)));
  $("detailWatchlistBtn").addEventListener("click", () => toggleWatchlist(state.detailId));
  $("detailShareBtn").addEventListener("click", () => copyShareLink(getMovieById(state.detailId)));

  // Scenes Carousel Arrows
  $("scenesPrevBtn").addEventListener("click", () => {
    $("scenesTrack").scrollBy({ left: -260, behavior: "smooth" });
  });
  $("scenesNextBtn").addEventListener("click", () => {
    $("scenesTrack").scrollBy({ left: 260, behavior: "smooth" });
  });

  // Watchlist Browse Button
  $("browseFromWatchlistBtn").addEventListener("click", () => setView("discover"));

  // Player Modal Controls
  $("closePlayerBtn").addEventListener("click", closePlayer);
  $("playerModal").addEventListener("click", (e) => {
    if (e.target === $("playerModal")) closePlayer();
  });
  $("playerPlayToggle").addEventListener("click", () => {
    state.playerPlaying ? pausePlayback() : startPlayback();
  });
  $("playerMiniPlay").addEventListener("click", () => {
    state.playerPlaying ? pausePlayback() : startPlayback();
  });
  $("playerSeek").addEventListener("input", (e) => {
    state.playerProgress = Number(e.target.value);
    updatePlayerTime();
  });
  $("playerQuality").addEventListener("change", (e) => {
    showToast(`Quality switched to ${e.target.value}`);
  });

  // Lightbox Controls
  $("closeLightboxBtn").addEventListener("click", () => $("lightboxModal").classList.add("hidden"));
  $("lightboxModal").addEventListener("click", (e) => {
    if (e.target === $("lightboxModal")) $("lightboxModal").classList.add("hidden");
  });
  $("lightboxPrevBtn").addEventListener("click", () => {
    state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxScenes.length) % state.lightboxScenes.length;
    renderLightbox();
  });
  $("lightboxNextBtn").addEventListener("click", () => {
    state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxScenes.length;
    renderLightbox();
  });

  // Login Modal
  $("closeLoginBtn").addEventListener("click", () => $("loginModal").classList.add("hidden"));
  $("loginModal").addEventListener("click", (e) => {
    if (e.target === $("loginModal")) $("loginModal").classList.add("hidden");
  });
  $("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("loginUsername").value.trim();
    const email = $("loginEmail").value.trim();
    if (!name) return;
    state.user = { name, email };
    saveJSON(STORAGE_KEY_USER, state.user);
    $("loginModal").classList.add("hidden");
    $("loginForm").reset();
    renderAuth();
    showToast(`Welcome, ${name}!`);
  });

  // Escape key closes any open modal
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closePlayer();
      $("lightboxModal").classList.add("hidden");
      $("loginModal").classList.add("hidden");
    }
  });

  // Initial Render
  renderAuth();
  updateWatchlistBadge();
  renderFeatured();
}

document.addEventListener("DOMContentLoaded", init);
