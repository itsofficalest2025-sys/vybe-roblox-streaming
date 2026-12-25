
/* ==========================================
   VYBE - STREAMING PLATFORM
   Main application script
   ========================================== */

const ASSETS = {
  logo: "VYBE Neon Streaming Logo.png",

  houseboundLogo: "Hand-Drawn Housebound Graffiti Logo.png",
  houseboundBanner: "Housebound Roblox Night Market.png",
  houseboundEp1: "Housebound EP1_ Living Room Chaos.png",
  houseboundEp2: "Housebound_ Laser Mania!.png",

  unpluggedLogo: "UNPLUGGED LOGO.png",
  unpluggedS4Final: "UNPLUGGED S4 EP 14 FINAL.png",
  unpluggedS5Ep1: "unplugged s5 epsidoe 1 thumnail.png",
  unpluggedS5Ep2: "unplugged s5 ep 2.jpg",
  unpluggedS5Ep3: "unplugged s5 ep 3.jpg",
  unpluggedS5Ep4: "unplugged s5 ep 4.jpg",
  unpluggedS5Final: "unplugged s5 final.jpg",
  unpluggedS5QA: "unplugged qna thumnail.png",

  creatorStatusLogo: "CREATOR STATUS LOGO.png",
  creatorStatusEp1: "creator status episode 1 season 1.jpg"
};

// ==========================================
// SHOW DATABASE
// ==========================================

const SHOWS = [
  {
    id: "housebound",
    title: "Housebound",
    creators: "MrRewards & LilItsOffical",
    description: "One house. Two contestants. Endless challenges. Follow the Roblox reality competition.",
    logo: ASSETS.houseboundLogo,
    banner: ASSETS.houseboundBanner,
    seasons: [{
      name: "Season 1",
      episodes: [
        {
          id: "housebound-s1-ep1",
          number: 1,
          title: "Living Room Chaos",
          thumbnail: ASSETS.houseboundEp1,
          youtube: "ila8TjxCOwo",
          description: "Welcome to Housebound! Follow the contestants as they enter the house and begin their competition."
        },
        {
          id: "housebound-s1-ep2",
          number: 2,
          title: "Draco & Jared's FIRST CHALLENGE! LASER MANIA! 10K ROBUX LOST!",
          thumbnail: ASSETS.houseboundEp2,
          youtube: "6yNI7sc1UUY",
          description: "It's time for Draco and Jared's FIRST EVER Housebound challenge! The boys take on LASER MANIA. They started with 50,000 Robux in the prize fund, but after two laser penalties, they've already lost 10,000 ROBUX! Can they make it to the finish? Hosted by MrRewards and LilItsOffical."
        },
        ...[3, 4, 5, 6, 7].map(number => ({
          id: `housebound-s1-ep${number}`,
          number,
          title: `Episode ${number}`,
          thumbnail: "",
          youtube: "",
          description: "Coming soon."
        }))
      ]
    }]
  },
  {
    id: "axion-unplugged",
    title: "AXION Unplugged",
    creators: "AXION",
    description: "UK Roblox creators compete in the ultimate creator reality show. Survive the struggle. Earn the luxury.",
    logo: ASSETS.unpluggedLogo,
    seasons: [
      {
        name: "Season 4",
        episodes: [{
          id: "s4-finale",
          number: 14,
          title: "Season 4 Finale",
          thumbnail: ASSETS.unpluggedS4Final,
          youtube: "HcDEagr82Qw"
        }]
      },
      {
        name: "Season 5",
        episodes: [
          { id: "s5-ep1", number: 1, title: "Episode 1", thumbnail: ASSETS.unpluggedS5Ep1, youtube: "kK5dK37wJYg" },
          { id: "s5-ep2", number: 2, title: "Episode 2", thumbnail: ASSETS.unpluggedS5Ep2, youtube: "bHnd2iAbrWQ" },
          { id: "s5-ep3", number: 3, title: "Episode 3", thumbnail: ASSETS.unpluggedS5Ep3, youtube: "C5z25Bf-vJc" },
          { id: "s5-ep4", number: 4, title: "Episode 4", thumbnail: ASSETS.unpluggedS5Ep4, youtube: "wEIIhxydMiM" },
          { id: "s5-ep5", number: 5, title: "Episode 5", thumbnail: ASSETS.unpluggedS5Final, youtube: "f6kpgfagMW4" },
          { id: "s5-reunion", number: 6, title: "Q&A / Reunion", thumbnail: ASSETS.unpluggedS5QA, youtube: "hBdak7BQSU0" }
        ]
      },
      {
        name: "Season 6",
        episodes: [{
          id: "s6-ep1",
          number: 1,
          title: "Episode 1",
          youtube: "Ha8Q-XpSk7k"
        }]
      }
    ]
  },
  {
    id: "creator-status",
    title: "AXION Creator Status",
    creators: "AXION & MrRewards",
    description: "Survive the struggle. Earn the luxury. A Roblox creator competition where contestants face challenges to compete for the prize.",
    logo: ASSETS.creatorStatusLogo,
    seasons: [{
      name: "Season 1",
      episodes: [{
        id: "cs-s1-ep1",
        number: 1,
        title: "Episode 1",
        thumbnail: ASSETS.creatorStatusEp1,
        youtube: "ViuMU7s6-og"
      }]
    }]
  },
  {
    id: "brookhaven-academy",
    title: "Brookhaven Academy",
    creators: "Brookhaven Academy",
    description: "Step into Brookhaven Academy and follow every episode across the available seasons.",
    logo: "",
    seasons: [
      { name: "Season 1", playlistId: "PLyWK5Kb8kXLjH-y_pWFq4r3ofJWo7N1yj", episodes: [
        { id: "brookhaven-academy-s1-ep1", number: 1, title: "Episode 1", thumbnail: "assets/brookhaven-academy/s1e1.svg", youtube: "FtJVNadlEq0" },
        { id: "brookhaven-academy-s1-ep2", number: 2, title: "Episode 2", thumbnail: "assets/brookhaven-academy/s1e2.svg", youtube: "UUJ2uBSuu2Y" },
        { id: "brookhaven-academy-s1-ep3", number: 3, title: "Episode 3", thumbnail: "assets/brookhaven-academy/s1e3.svg", youtube: "H4xc4p-k6Xk" },
        { id: "brookhaven-academy-s1-ep4", number: 4, title: "Episode 4", thumbnail: "assets/brookhaven-academy/s1e4.svg", youtube: "WeQSuun49nQ" },
        { id: "brookhaven-academy-s1-ep5", number: 5, title: "Episode 5", thumbnail: "assets/brookhaven-academy/s1e5.svg", youtube: "f76UPIPZO28" },
        { id: "brookhaven-academy-s1-ep6", number: 6, title: "Episode 6", thumbnail: "assets/brookhaven-academy/s1e6.svg", youtube: "wV2MabDlNKk" }
      ] },
      { name: "Season 2", playlistId: "PLyWK5Kb8kXLj1eZVY7Ry4TUhpgY79Ycq7", episodes: [] },
      { name: "Season 3", playlistId: "PLyWK5Kb8kXLiz8j9mhgdbmFG28f5hsCqh", episodes: [] },
      { name: "Season 5", playlistId: "PLyWK5Kb8kXLjksFYbeUuKoEcIufjzuPy2", episodes: [] }
    ]
  }
];

// ==========================================
// OTHER CONTENT
// ==========================================

const LIBRARY = {
  movies: [{
    id: "his-dad-only-loved-famous-brother",
    title: "His Dad Only Loved His Famous Brother!",
    subtitle: "His Dad Only Loved His Famous Brother! (Roblox Movie)",
    creator: "BloxBusters",
    type: "Movie",
    youtube: "zYfVKyPrXz0",
    thumbnail: "https://img.youtube.com/vi/zYfVKyPrXz0/hqdefault.jpg",
    description: "A Roblox movie by BloxBusters. Jack has spent his life living in the shadow of his younger brother, Leo, who became famous.",
    creatorUrl: "https://www.youtube.com/@bloxbustersmovies"
  }, {
    id: "silent-screams-of-bloxburg",
    title: "The Silent Screams of Bloxburg",
    subtitle: "The Silent Screams of Bloxburg | Roblox Movie - Bloxburg",
    creator: "Robuild",
    type: "Movie",
    youtube: "Xtou42HmgOg",
    thumbnail: "https://img.youtube.com/vi/Xtou42HmgOg/hqdefault.jpg",
    description: "A Roblox movie set in Bloxburg, created by Robuild.",
    playlist: "https://www.youtube.com/playlist?list=PLJNTBeyMgSKZba5PT7R6L8JesYJTAy3Rm"
  }],
  shortFilms: [{
    id: "robbing-brookhaven-bank",
    title: "Robbing Brookhaven Bank",
    creator: "LilItsOffical",
    type: "Short Film",
    youtube: "32_rwXPwF0g",
    thumbnail: "https://img.youtube.com/vi/32_rwXPwF0g/hqdefault.jpg",
    description: "A Roblox Brookhaven short film created by LilItsOffical."
  }],
  videos: []
};

// ==========================================
// STORAGE
// ==========================================

const STORAGE = {
  progress: "vybe_watch_progress",
  list: "vybe_my_list",
  reviews: "vybe_reviews",
  sound: "vybe_sound_enabled"
};

function loadStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn("VYBE could not save data:", error);
  }
}

let progressData = loadStorage(STORAGE.progress, {});
let myList = loadStorage(STORAGE.list, []);
let reviews = loadStorage(STORAGE.reviews, {});
let soundEnabled = loadStorage(STORAGE.sound, false);

const app = document.getElementById("app");

let activePlayer = null;
let activePlayerId = null;
let progressTimer = null;
let youtubeAPIReady = false;

// ==========================================
// HELPERS
// ==========================================

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function getSeasonIndex(show, requestedIndex) {
  const index = Number(requestedIndex);

  return Number.isInteger(index) &&
    index >= 0 &&
    index < show.seasons.length ? index : 0;
}

function getEpisodeImage(episode) {
  if (episode.thumbnail) return episode.thumbnail;

  if (episode.youtube) {
    return `https://img.youtube.com/vi/${episode.youtube}/hqdefault.jpg`;
  }

  return "";
}

function getAllEpisodes() {
  const items = [];

  SHOWS.forEach(show => {
    show.seasons.forEach(season => {
      season.episodes.forEach(episode => {
        items.push({
          ...episode,
          show,
          season
        });
      });
    });
  });

  return items;
}

function getAllLibraryItems() {
  return [
    ...LIBRARY.movies,
    ...LIBRARY.shortFilms,
    ...LIBRARY.videos
  ];
}

function findLibraryItem(id) {
  return getAllLibraryItems().find(item => item.id === id);
}

function progressPercentage(id) {
  const item = progressData[id];

  if (!item || !item.duration) return 0;

  return Math.min(100, Math.round(
    (item.currentTime / item.duration) * 100
  ));
}

// ==========================================
// WATCH PROGRESS
// ==========================================

function saveProgress(id, currentTime, duration) {
  if (!id || !duration || !Number.isFinite(duration)) return;

  if (currentTime >= duration - 5) {
    progressData[id] = {
      currentTime: 0,
      duration,
      completed: true,
      updated: Date.now()
    };
  } else {
    progressData[id] = {
      currentTime,
      duration,
      completed: false,
      updated: Date.now()
    };
  }

  saveStorage(STORAGE.progress, progressData);
}

function getContinueWatching() {
  return getAllEpisodes()
    .filter(item => {
      const saved = progressData[item.id];
      return saved && saved.currentTime > 0 && !saved.completed;
    })
    .sort((a, b) =>
      progressData[b.id].updated - progressData[a.id].updated
    );
}

function getCompletedEpisodes() {
  return getAllEpisodes().filter(item =>
    progressData[item.id]?.completed
  );
}

function progressBar(id) {
  const percentage = progressPercentage(id);

  if (!percentage) return "";

  return `
    <div class="watch-progress">
      <div class="watch-progress-fill" style="width:${percentage}%"></div>
    </div>
  `;
}

// ==========================================
// WATCHLIST
// ==========================================

function isInList(id) {
  return myList.includes(id);
}

function toggleMyList(id) {
  if (isInList(id)) {
    myList = myList.filter(item => item !== id);
  } else {
    myList.push(id);
  }

  saveStorage(STORAGE.list, myList);
  render();
}

// ==========================================
// REVIEWS
// ==========================================

function getShowReviews(id) {
  return Array.isArray(reviews[id]) ? reviews[id] : [];
}

function getAverageRating(id) {
  const list = getShowReviews(id);

  if (!list.length) return null;

  return (
    list.reduce((sum, review) => sum + review.rating, 0) /
    list.length
  ).toFixed(1);
}

function reviewsSection(show) {
  const list = getShowReviews(show.id);
  const average = getAverageRating(show.id);

  return `
    <section class="content-section reviews-section">
      <p class="eyebrow">VIEWER OPINIONS</p>
      <h2>Reviews & Ratings</h2>

      <div class="review-summary">
        <strong>${average || "—"}</strong>
        <span>★ ★ ★ ★ ★</span>
        <p>${list.length} ${list.length === 1 ? "review" : "reviews"}</p>
      </div>

      <form class="review-form" id="review-form" data-show="${show.id}">
        <label for="review-name">Your display name</label>
        <input id="review-name" maxlength="30" required placeholder="Display name">

        <label for="review-rating">Your rating</label>
        <select id="review-rating" required>
          <option value="5">★★★★★ - Excellent</option>
          <option value="4">★★★★ - Very good</option>
          <option value="3">★★★ - Good</option>
          <option value="2">★★ - Poor</option>
          <option value="1">★ - Very poor</option>
        </select>

        <label for="review-text">Your review</label>
        <textarea id="review-text" maxlength="500" required placeholder="What did you think of this show?"></textarea>

        <button class="primary-button" type="submit">Submit review</button>
      </form>

      <div class="reviews-list">
        ${list.length ? list.slice().reverse().map(review => `
          <article class="review-card">
            <div class="review-card-heading">
              <strong>${escapeHTML(review.name)}</strong>
              <span>${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}</span>
            </div>
            <p>${escapeHTML(review.text)}</p>
            <small>${new Date(review.date).toLocaleDateString("en-GB")}</small>
            <button class="report-review" data-review="${review.id}" data-show="${show.id}">Report</button>
          </article>
        `).join("") : "<p>No reviews yet. Be the first to review this show.</p>"}
      </div>
    </section>
  `;
}

// ==========================================
// CARDS
// ==========================================

function showCard(show) {
  const saved = isInList(show.id);

  return `
    <article class="show-card">
      <a href="#/show/${show.id}">
        <div class="show-card-image">
          ${show.logo
            ? `<img src="${escapeHTML(show.logo)}" alt="${escapeHTML(show.title)}" loading="lazy">`
            : `<div class="thumbnail-placeholder academy-logo-tile"><span>VYBE ORIGINAL</span><strong>${escapeHTML(show.title)}</strong></div>`
          }
        </div>
        <div class="card-info">
          <h3>${escapeHTML(show.title)}</h3>
          <p>Created by ${escapeHTML(show.creators)}</p>
        </div>
      </a>
      <button class="list-toggle" data-list="${show.id}" aria-label="${saved ? "Remove from" : "Add to"} My List">
        ${saved ? "✓ In My List" : "+ My List"}
      </button>
    </article>
  `;
}

function episodeCard(show, episode, seasonName) {
  const image = getEpisodeImage(episode);
  const percentage = progressPercentage(episode.id);
  const completed = progressData[episode.id]?.completed;

  return `
    <article class="show-card episode-card">
      <a href="#/watch/${show.id}/${episode.id}">
        <div class="episode-thumbnail">
          ${image
            ? `<img src="${escapeHTML(image)}" alt="${escapeHTML(episode.title)}" loading="lazy">`
            : `<div class="thumbnail-placeholder">COMING SOON</div>`
          }
          ${completed ? '<span class="watched-label">✓ Watched</span>' : ""}
        </div>

        ${progressBar(episode.id)}

        <div class="card-info">
          <p>${escapeHTML(seasonName.toUpperCase())}</p>
          <h3>${escapeHTML(episode.title)}</h3>
          <p>${episode.youtube ? "▶ Watch episode" : "Coming soon"}</p>
        </div>
      </a>
    </article>
  `;
}

function libraryCard(item) {
  return `
    <article class="show-card library-card">
      <a href="#/watch-content/${item.id}">
        <div class="episode-thumbnail">
          <img src="${escapeHTML(item.thumbnail)}" alt="${escapeHTML(item.title)}" loading="lazy">
        </div>
        <div class="card-info">
          <p>${escapeHTML(item.type.toUpperCase())}</p>
          <h3>${escapeHTML(item.title)}</h3>
          <p>Created by ${escapeHTML(item.creator)}</p>
        </div>
      </a>
    </article>
  `;
}

function section(title, eyebrow, cards, emptyMessage = "More content coming soon.") {
  const rowId = "shelf-" + String(title).toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return `
    <section class="content-section">
      <div class="carousel-section-heading">
        <div><p class="eyebrow">${escapeHTML(eyebrow)}</p><h2>${escapeHTML(title)}</h2></div>
        ${cards.length > 1 ? `<div class="carousel-arrows">
          <button class="carousel-arrow" type="button" data-scroll-target="${rowId}" data-scroll-direction="-1" aria-label="Scroll ${escapeHTML(title)} left">‹</button>
          <button class="carousel-arrow" type="button" data-scroll-target="${rowId}" data-scroll-direction="1" aria-label="Scroll ${escapeHTML(title)} right">›</button>
        </div>` : ""}
      </div>
      ${cards.length
        ? `<div class="show-grid home-carousel-row" id="${rowId}">${cards.join("")}</div>`
        : `<p>${escapeHTML(emptyMessage)}</p>`
      }
    </section>
  `;
}

function showShelf(show) {
  return `
    <section class="show-shelf">
      <div class="shelf-heading">
        <div>
          <p class="eyebrow">VYBE SERIES</p>
          <h2>${escapeHTML(show.title)}</h2>
          <p class="shelf-description">${escapeHTML(show.description || show.creators || "")}</p>
        </div>
        <a class="shelf-view-all" href="#/show/${show.id}">Explore show →</a>
      </div>
      ${show.seasons.map(season => `
        <div class="season-shelf">
          <h3 class="season-shelf-title">${escapeHTML(season.name)}</h3>
          <div class="episode-row-wrap">
            <button class="carousel-arrow episode-arrow" type="button" data-scroll-target="episodes-${show.id}-${show.seasons.indexOf(season)}" data-scroll-direction="-1" aria-label="Scroll episodes left">‹</button>
            <div class="episode-row" id="episodes-${show.id}-${show.seasons.indexOf(season)}" aria-label="${escapeHTML(show.title)} ${escapeHTML(season.name)} episodes">
              ${season.episodes.slice().sort((a,b) => a.number-b.number).map(episode => episodeCard(show, episode, season.name)).join("")}
            </div>
            <button class="carousel-arrow episode-arrow" type="button" data-scroll-target="episodes-${show.id}-${show.seasons.indexOf(season)}" data-scroll-direction="1" aria-label="Scroll episodes right">›</button>
          </div>
        </div>
      `).join("")}
    </section>`;
}

let soundContext = null;
let lastScrollSoundAt = 0;
async function ensureSoundContext() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  soundContext ||= new AC();
  if (soundContext.state === "suspended") await soundContext.resume();
  return soundContext;
}
async function playInterfaceSound(kind = "click") {
  if (!soundEnabled) return;
  try {
    const context = await ensureSoundContext();
    if (!context || context.state !== "running") return;
    const now = context.currentTime;
    const notes = kind === "enable" ? [523.25, 659.25, 783.99]
      : kind === "scroll" ? [440]
      : [587.33, 783.99];
    notes.forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const startAt = now + index * (kind === "enable" ? 0.075 : 0.025);
      const duration = kind === "scroll" ? 0.045 : 0.105;
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, startAt);
      oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.92, startAt + duration);
      gain.gain.setValueAtTime(kind === "scroll" ? 0.009 : 0.018, startAt);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(startAt);
      oscillator.stop(startAt + duration);
    });
  } catch (error) {
    console.warn("VYBE sound could not start:", error);
  }
}
function updateSoundButton() {
  const button = document.querySelector(".sound-toggle");
  if (!button) return;
  button.setAttribute("aria-pressed", String(soundEnabled));
  button.setAttribute("aria-label", soundEnabled ? "Turn interface sounds off" : "Turn interface sounds on");
  const label = button.querySelector(".sound-label");
  const icon = button.querySelector(".sound-icon");
  if (label) label.textContent = soundEnabled ? "Sound on" : "Sound off";
  if (icon) icon.textContent = soundEnabled ? "♫" : "♪";
}
function attachSoundEvents() {
  updateSoundButton();
  document.querySelectorAll(".sound-toggle").forEach(button => {
    if (button.dataset.soundBound) return;
    button.dataset.soundBound = "true";
    button.addEventListener("click", async () => {
      soundEnabled = !soundEnabled;
      saveStorage(STORAGE.sound, soundEnabled);
      updateSoundButton();
      if (soundEnabled) {
        try { await ensureSoundContext(); } catch (error) { console.warn("VYBE audio permission unavailable:", error); }
        playInterfaceSound("enable");
      }
    });
  });
  if (document.documentElement.dataset.vybeSounds) return;
  document.documentElement.dataset.vybeSounds = "true";
  document.addEventListener("pointerdown", event => {
    if (event.target.closest("a,button") && !event.target.closest(".sound-toggle")) playInterfaceSound("click");
  }, {passive:true});
  const playScrollCue = event => {
    if (!soundEnabled || !event.target.closest(".show-shelf,.episode-row")) return;
    const now = Date.now();
    if (now - lastScrollSoundAt < 260) return;
    lastScrollSoundAt = now;
    playInterfaceSound("scroll");
  };
  document.addEventListener("wheel", playScrollCue, {passive:true});
  document.addEventListener("scroll", playScrollCue, {passive:true,capture:true});
}

// ==========================================
// HEADER AND FOOTER
// ==========================================

function header() {
  return `
    <header class="site-header">
      <a href="#/" class="brand">
        <img src="${ASSETS.logo}" alt="VYBE">
      </a>

      <nav class="navigation">
        <a href="#/">Home</a><a href="#/browse">Browse</a><a href="#/categories">Categories</a><a href="#/my-list">My List</a><a href="#/search">Search</a>
      </nav>
      <button class="sound-toggle" type="button" aria-pressed="false" aria-label="Turn interface sounds on"><span class="sound-icon">♪</span><span class="sound-label">Sound off</span></button>
    </header>
  `;
}

function footer() {
  return `
    <footer class="site-footer">
      <img src="${ASSETS.logo}" alt="VYBE">
      <p>YOUR SHOWS. YOUR WORLD.</p>
      <small>© 2026 VYBE. All rights reserved.</small>
    </footer>
  `;
}

// ==========================================
// HOME PAGE
// ==========================================

function homePage() {
  const featured = SHOWS.find(show => show.id === "housebound");

  const latestEpisodes = getAllEpisodes()
    .filter(item => item.youtube);

  const continueWatching = getContinueWatching();

  return `
    <section class="hero" style="
      background-image:
        linear-gradient(90deg,#09090d 2%,rgba(9,9,13,.85) 50%,rgba(9,9,13,.15)),
        url('${featured.banner}');
    ">
      <div class="hero-content">
        <p class="eyebrow">FEATURED ON VYBE</p>
        <img class="hero-logo" src="${featured.logo}" alt="${featured.title}">
        <h1>${featured.title}</h1>
        <p>${escapeHTML(featured.description)}</p>

        <div class="hero-buttons">
          <a class="primary-button" href="#/watch/housebound/housebound-s1-ep2">▶ WATCH NOW</a>
          <a class="secondary-button" href="#/show/housebound">MORE INFORMATION</a>
        </div>
      </div>
    </section>

    ${continueWatching.length ? section(
      "Continue Watching",
      "PICK UP WHERE YOU LEFT OFF",
      continueWatching.map(item => episodeCard(item.show, item, item.season.name))
    ) : ""}

    ${section("Movies", "FEATURE FILMS", LIBRARY.movies.map(libraryCard))}

    ${section("Short Films", "SHORT-FORM STORIES", LIBRARY.shortFilms.map(libraryCard))}

    ${SHOWS.map(showShelf).join("")}

    ${section("Latest Episodes", "LATEST FROM YOUR SHOWS",
      latestEpisodes.slice().reverse().slice(0, 8).map(item =>
        episodeCard(item.show, item, item.season.name)
      )
    )}

    ${section("Videos", "FROM THE CREATOR COMMUNITY", LIBRARY.videos.map(libraryCard))}
  `;
}

// ==========================================
// BROWSE AND CATEGORY PAGES
// ==========================================

function browsePage() {
  return `
    <section class="content-section">
      <p class="eyebrow">EXPLORE VYBE</p>
      <h1>Browse VYBE</h1>
      ${section("Movies", "FEATURE FILMS", LIBRARY.movies.map(libraryCard))}
      ${section("Short Films", "SHORT-FORM STORIES", LIBRARY.shortFilms.map(libraryCard))}
      ${SHOWS.map(showShelf).join("")}
      ${section("Videos", "CREATOR VIDEOS", LIBRARY.videos.map(libraryCard))}
    </section>
  `;
}

function categoriesPage() {
  const categories = [
    { id: "movies", title: "Movies", subtitle: "FULL-LENGTH FILMS", description: "Feature-length stories and films", href: "#/category/movies", art: "movies", icon: "▤" },
    { id: "short-films", title: "Short Films", subtitle: "SHORT STORIES AND FILMS", description: "Original short stories and cinematic moments", href: "#/category/short-films", art: "short-films", icon: "🎬" },
    { id: "reality-shows", title: "Reality Shows", subtitle: "COMPETITION SERIES AND SHOWS", description: "Challenges, competitions and creator series", href: "#/category/reality-shows", art: "reality", icon: "✦" },
    { id: "brookhaven", title: "Brookhaven", subtitle: "STORIES AND FILMS MADE IN BROOKHAVEN", description: "Stories from the world of Brookhaven", href: "#/category/brookhaven", art: "brookhaven", icon: "⌂" },
    { id: "bloxburg", title: "Bloxburg", subtitle: "MOVIES AND STORIES MADE IN BLOXBURG", description: "Films and stories set in Bloxburg", href: "#/category/bloxburg", art: "bloxburg", icon: "⌂" },
    { id: "custom-maps", title: "Creator Custom Maps", subtitle: "FILMS MADE IN CUSTOM MAPS", description: "Creator-made worlds, maps and adventures", href: "#/category/custom-maps", art: "custom-maps", icon: "◇" },
    { id: "other-roblox-games", title: "Other Roblox Games", subtitle: "FILMS AND SERIES IN OTHER ROBLOX GAMES", description: "Stories from across the Roblox universe", href: "#/category/other-roblox-games", art: "other-games", icon: "▦" },
    { id: "videos", title: "Videos", subtitle: "REGULAR CREATOR VIDEOS", description: "Creator uploads, clips and videos", href: "#/category/videos", art: "videos", icon: "▶" }
  ];

  return `
    <section class="content-section categories-page">
      <p class="eyebrow">EXPLORE VYBE</p>
      <h1>Categories</h1>
      <p class="categories-intro">Find your next watch, from full-length films to creator-made Roblox worlds.</p>
      <div class="category-banner-grid">
        ${categories.map(category => `
          <a class="category-banner category-art-${category.art}" href="${category.href}" aria-label="Explore ${category.title}">
            <span class="category-banner-mark" aria-hidden="true">${category.icon}</span>
            <span class="category-banner-content">
              <strong>${category.title}</strong>
              <span>${category.subtitle}</span>
            </span>
            <span class="category-banner-arrow" aria-hidden="true">↗</span>
          </a>
        `).join("")}
      </div>
    </section>
  `;
}

function categoryPage(category) {
  const brookhavenShow = SHOWS.filter(show => show.id === "brookhaven-academy");
  const data = {
    movies: { title: "Movies", items: LIBRARY.movies.map(libraryCard) },
    "short-films": { title: "Short Films", items: LIBRARY.shortFilms.map(libraryCard) },
    "reality-shows": { title: "Reality Shows", items: SHOWS.map(showCard) },
    brookhaven: { title: "Brookhaven", items: [...brookhavenShow.map(showCard), ...LIBRARY.shortFilms.filter(item => /brookhaven/i.test(item.title + " " + item.description)).map(libraryCard)] },
    bloxburg: { title: "Bloxburg", items: LIBRARY.movies.filter(item => /bloxburg/i.test(item.title + " " + item.description)).map(libraryCard) },
    "custom-maps": { title: "Creator Custom Maps", items: [] },
    "other-roblox-games": { title: "Other Roblox Games", items: [] },
    videos: { title: "Videos", items: LIBRARY.videos.map(libraryCard) }
  }[category];

  if (!data) return "<section class='content-section'><h1>Category not found</h1></section>";

  return `
    <section class="content-section">
      <p class="eyebrow">VYBE CATEGORY</p>
      <h1>${data.title}</h1>
      <div class="show-grid">${data.items.join("") || "<p>Coming soon.</p>"}</div>
    </section>
  `;
}

// ==========================================
// SHOW PAGE
// ==========================================

function showPage(id, requestedSeason) {
  const show = SHOWS.find(item => item.id === id);

  if (!show) return "<section class='content-section'><h1>Show not found</h1></section>";

  const seasonIndex = getSeasonIndex(show, requestedSeason);
  const selectedSeason = show.seasons[seasonIndex];

  return `
    <section class="show-detail-hero" style="
      background-image:
        linear-gradient(90deg,#09090d 2%,rgba(9,9,13,.85) 55%,rgba(9,9,13,.3)),
        url('${show.banner || show.logo}');
    ">
      <div class="show-detail-content">
        ${show.logo
          ? `<img class="detail-logo" src="${escapeHTML(show.logo)}" alt="${escapeHTML(show.title)} logo">`
          : `<div class="detail-logo academy-detail-logo" role="img" aria-label="${escapeHTML(show.title)}">BROOKHAVEN<br>ACADEMY</div>`
        }
        <p class="eyebrow">AVAILABLE ON VYBE</p>
        <h1>${escapeHTML(show.title)}</h1>
        <p>Created by ${escapeHTML(show.creators)}</p>
        <p class="show-description">${escapeHTML(show.description)}</p>
        ${show.id === "brookhaven-academy" ? `
          <div class="creator-credit">
            <strong>Creator credit</strong>
            <p>Created by <a href="https://www.youtube.com/@OfficialBrookhavenAcademy" target="_blank" rel="noopener noreferrer">Brookhaven Academy ↗</a>. Episodes and season artwork are credited to the original creator.</p>
            <div class="creator-credit-links">
              ${show.seasons.map(season => `<a href="https://www.youtube.com/playlist?list=${encodeURIComponent(season.playlistId)}" target="_blank" rel="noopener noreferrer">${escapeHTML(season.name)} original playlist ↗</a>`).join("")}
            </div>
          </div>
        ` : ""}

        <button class="primary-button list-toggle" data-list="${show.id}">
          ${isInList(show.id) ? "✓ In My List" : "+ Add to My List"}
        </button>
      </div>
    </section>

    <section class="content-section">
      <div class="season-heading">
        <div>
          <p class="eyebrow">CHOOSE YOUR SEASON</p>
          <h2>${escapeHTML(show.title)} Episodes</h2>
        </div>

        <div class="season-select-wrap">
          <label for="season-select">Season</label>
          <select id="season-select" data-show="${show.id}">
            ${show.seasons.map((season, index) => `
              <option value="${index}" ${index === seasonIndex ? "selected" : ""}>
                ${escapeHTML(season.name)}
              </option>
            `).join("")}
          </select>
        </div>
      </div>

      <h3>${escapeHTML(selectedSeason.name)}</h3>

      ${selectedSeason.playlistId && !selectedSeason.episodes.length ? `
        <div class="playlist-player-wrap">
          <div class="player playlist-player">
            <iframe
              src="https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(selectedSeason.playlistId)}"
              title="${escapeHTML(show.title)} ${escapeHTML(selectedSeason.name)} playlist"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen>
            </iframe>
          </div>
          <p class="playlist-note">All episodes from ${escapeHTML(selectedSeason.name)} are loaded from the original YouTube playlist. Use the playlist controls to browse episodes and their thumbnails.</p>
          <a class="secondary-button playlist-open-link" href="https://www.youtube.com/playlist?list=${encodeURIComponent(selectedSeason.playlistId)}" target="_blank" rel="noopener noreferrer">View full season on YouTube ↗</a>
        </div>
      ` : `
        <div class="show-grid">
          ${selectedSeason.episodes.map(episode =>
            episodeCard(show, episode, selectedSeason.name)
          ).join("")}
        </div>
        ${selectedSeason.playlistId ? `<a class="secondary-button playlist-open-link" href="https://www.youtube.com/playlist?list=${encodeURIComponent(selectedSeason.playlistId)}" target="_blank" rel="noopener noreferrer">View full season playlist on YouTube ↗</a>` : ""}
      `}
    </section>

    ${reviewsSection(show)}
  `;
}

// ==========================================
// YOUTUBE PLAYER API
// ==========================================

function loadYouTubeAPI() {
  if (window.YT && window.YT.Player) {
    youtubeAPIReady = true;
    return;
  }

  if (document.getElementById("youtube-api")) return;

  const script = document.createElement("script");
  script.id = "youtube-api";
  script.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(script);

  window.onYouTubeIframeAPIReady = function () {
    youtubeAPIReady = true;
    initialisePlayer();
  };
}

function initialisePlayer() {
  const playerElement = document.getElementById("vybe-youtube-player");

  if (!playerElement || !youtubeAPIReady) return;

  const videoId = playerElement.dataset.video;
  const itemId = playerElement.dataset.item;

  if (!videoId || !itemId) return;

  const saved = progressData[itemId];
  const startAt = saved && !saved.completed ? saved.currentTime : 0;

  activePlayerId = itemId;

  activePlayer = new YT.Player("vybe-youtube-player", {
    videoId,
    playerVars: {
      playsinline: 1,
      rel: 0,
      modestbranding: 1,
      start: Math.floor(startAt)
    },
    events: {
      onReady: function () {
        if (progressTimer) clearInterval(progressTimer);

        progressTimer = setInterval(function () {
          if (!activePlayer || typeof activePlayer.getCurrentTime !== "function") return;

          try {
            if (activePlayer.getPlayerState() === YT.PlayerState.PLAYING) {
              saveProgress(
                activePlayerId,
                activePlayer.getCurrentTime(),
                activePlayer.getDuration()
              );
            }
          } catch (error) {
            console.warn("Playback progress unavailable.");
          }
        }, 5000);
      },
      onStateChange: function (event) {
        if (event.data === YT.PlayerState.ENDED) {
          saveProgress(
            activePlayerId,
            activePlayer.getDuration(),
            activePlayer.getDuration()
          );
        }
      }
    }
  });
}

function stopPlayerTracking() {
  if (progressTimer) {
    clearInterval(progressTimer);
    progressTimer = null;
  }

  if (activePlayer && activePlayer.getCurrentTime) {
    try {
      if (activePlayer.getDuration()) {
        saveProgress(
          activePlayerId,
          activePlayer.getCurrentTime(),
          activePlayer.getDuration()
        );
      }
    } catch (error) {
      console.warn("Could not save final playback position.");
    }
  }

  activePlayer = null;
  activePlayerId = null;
}

// ==========================================
// WATCH PAGES
// ==========================================

function watchPage(showId, episodeKey) {
  const show = SHOWS.find(item => item.id === showId);

  if (!show) return "<section class='content-section'><h1>Show not found</h1></section>";

  let episode = null;
  let seasonName = "";

  for (const season of show.seasons) {
    const found = season.episodes.find(item => item.id === episodeKey);

    if (found) {
      episode = found;
      seasonName = season.name;
      break;
    }
  }

  if (!episode) return "<section class='content-section'><h1>Episode not found</h1></section>";

  const saved = progressData[episode.id];
  const resumeText = saved && !saved.completed
    ? `Resume from ${Math.floor(saved.currentTime / 60)}:${String(Math.floor(saved.currentTime % 60)).padStart(2, "0")}`
    : "Start watching";

  return `
    <section class="content-section watch-section">
      <a href="#/show/${show.id}" class="back-link">← Back to ${escapeHTML(show.title)}</a>

      <p class="eyebrow">${escapeHTML(show.title.toUpperCase())} • ${escapeHTML(seasonName.toUpperCase())}</p>

      <h1>${escapeHTML(episode.title)}</h1>

      ${episode.youtube ? `
        <div class="player">
          <div
            id="vybe-youtube-player"
            data-video="${episode.youtube}"
            data-item="${episode.id}">
          </div>
        </div>

        <p class="resume-message">${resumeText}</p>
      ` : `
        <div class="coming-soon">
          <h2>Coming Soon</h2>
          <p>This episode has not been released yet.</p>
        </div>
      `}

      <div class="episode-information">
        <h2>${escapeHTML(show.title)}</h2>
        <p>${escapeHTML(seasonName)} • Episode ${episode.number}</p>
        <p>${escapeHTML(episode.description || show.description)}</p>
        <p>Created by ${escapeHTML(show.creators)}</p>
      </div>
    </section>
  `;
}

function watchContentPage(id) {
  const item = findLibraryItem(id);

  if (!item) return "<section class='content-section'><h1>Video not found</h1></section>";

  return `
    <section class="content-section watch-section">
      <a href="#/browse" class="back-link">← Back to Browse</a>
      <p class="eyebrow">${escapeHTML(item.type.toUpperCase())}</p>
      <h1>${escapeHTML(item.title)}</h1>

      <div class="player">
        <iframe
          src="https://www.youtube-nocookie.com/embed/${item.youtube}"
          title="${escapeHTML(item.title)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen>
        </iframe>
      </div>

      <div class="episode-information">
        <h2>${escapeHTML(item.title)}</h2>
        <p>Created by ${escapeHTML(item.creator)}</p>
        <p>${escapeHTML(item.description)}</p>
        ${item.playlist ? `<a href="${item.playlist}" target="_blank" rel="noopener noreferrer">View original playlist</a>` : ""}
      </div>
    </section>
  `;
}

// ==========================================
// SEARCH
// ==========================================

function searchPage() {
  return `
    <section class="content-section">
      <p class="eyebrow">FIND YOUR NEXT WATCH</p>
      <h1>Search VYBE</h1>

      <input id="search-input" type="search" placeholder="Search shows, episodes and creators...">

      <div id="search-results" class="show-grid">
        ${SHOWS.map(showCard).join("")}
        ${getAllLibraryItems().map(libraryCard).join("")}
      </div>
    </section>
  `;
}

// ==========================================
// MY LIST
// ==========================================

function myListPage() {
  const shows = SHOWS.filter(show => isInList(show.id));
  const items = getAllLibraryItems().filter(item => isInList(item.id));

  const cards = [
    ...shows.map(showCard),
    ...items.map(libraryCard)
  ];

  return `
    <section class="content-section">
      <p class="eyebrow">YOUR VYBE</p>
      <h1>My List</h1>
      ${cards.length
        ? `<div class="show-grid">${cards.join("")}</div>`
        : "<p>Your list is empty. Add shows and films to watch later.</p>"
      }
    </section>
  `;
}

// ==========================================
// EVENT HANDLERS
// ==========================================

function attachEvents() {
  document.querySelectorAll("[data-scroll-target]").forEach(button => {
    button.addEventListener("click", () => {
      const row = document.getElementById(button.dataset.scrollTarget);
      if (!row) return;
      const direction = Number(button.dataset.scrollDirection) || 1;
      row.scrollBy({ left: direction * Math.max(260, row.clientWidth * 0.8), behavior: "smooth" });
      playInterfaceSound("scroll");
    });
  });

  document.querySelectorAll("[data-list]").forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      toggleMyList(button.dataset.list);
    });
  });

  const seasonSelect = document.getElementById("season-select");

  if (seasonSelect) {
    seasonSelect.addEventListener("change", event => {
      window.location.hash =
        `#/show/${event.target.dataset.show}/${event.target.value}`;
    });
  }

  const searchInput = document.getElementById("search-input");

  if (searchInput) {
    searchInput.addEventListener("input", event => {
      const query = event.target.value.toLowerCase().trim();

      const showResults = SHOWS.filter(show =>
        `${show.title} ${show.creators} ${show.description}`
          .toLowerCase().includes(query)
      ).map(showCard);

      const libraryResults = getAllLibraryItems().filter(item =>
        `${item.title} ${item.creator} ${item.type}`
          .toLowerCase().includes(query)
      ).map(libraryCard);

      const episodeResults = getAllEpisodes()
        .filter(item =>
          `${item.title} ${item.show.title}`
            .toLowerCase().includes(query)
        )
        .map(item => episodeCard(item.show, item, item.season.name));

      const results = [
        ...showResults,
        ...libraryResults,
        ...episodeResults
      ];

      document.getElementById("search-results").innerHTML =
        results.length ? results.join("") : "<p>No results found.</p>";

      attachListEvents();
    });
  }

  const reviewForm = document.getElementById("review-form");

  if (reviewForm) {
    reviewForm.addEventListener("submit", event => {
      event.preventDefault();

      const showId = reviewForm.dataset.show;
      const name = document.getElementById("review-name").value.trim();
      const rating = Number(document.getElementById("review-rating").value);
      const text = document.getElementById("review-text").value.trim();

      if (!name || !text || rating < 1 || rating > 5) return;

      const list = getShowReviews(showId);

      list.push({
        id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        name,
        rating,
        text,
        date: Date.now()
      });

      reviews[showId] = list;
      saveStorage(STORAGE.reviews, reviews);

      render();
    });
  }

  document.querySelectorAll(".report-review").forEach(button => {
    button.addEventListener("click", () => {
      alert("Thank you. Please contact VYBE support to report this review.");
    });
  });

  attachListEvents();
}

function attachListEvents() {
  document.querySelectorAll("[data-list]").forEach(button => {
    if (button.dataset.bound) return;
    button.dataset.bound = "true";

    button.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      toggleMyList(button.dataset.list);
    });
  });
}

// ==========================================
// MAIN RENDER SYSTEM
// ==========================================

function render() {
  stopPlayerTracking();

  const parts = window.location.hash
    .replace(/^#\/?/, "")
    .split("/")
    .filter(Boolean);

  let page;

  if (parts.length === 0) {
    page = homePage();
  } else if (parts[0] === "browse") {
    page = browsePage();
  } else if (parts[0] === "categories") {
    page = categoriesPage();
  } else if (parts[0] === "category") {
    page = categoryPage(parts[1]);
  } else if (parts[0] === "show") {
    page = showPage(parts[1], parts[2]);
  } else if (parts[0] === "watch") {
    page = watchPage(parts[1], parts[2]);
  } else if (parts[0] === "watch-content") {
    page = watchContentPage(parts[1]);
  } else if (parts[0] === "search") {
    page = searchPage();
  } else if (parts[0] === "my-list") {
    page = myListPage();
  } else {
    page = "<section class='content-section'><h1>Page not found</h1></section>";
  }

  app.innerHTML = header() + page + footer();

  attachEvents();
  attachSoundEvents();

  if (document.getElementById("vybe-youtube-player")) {
    loadYouTubeAPI();

    if (youtubeAPIReady) {
      initialisePlayer();
    }
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.addEventListener("hashchange", render);

window.addEventListener("beforeunload", stopPlayerTracking);

render();
if (soundEnabled) window.setTimeout(() => playInterfaceSound("loading"), 250);
