
const ASSETS = {
  logo: "/VYBE Neon Streaming Logo.png",

  houseboundLogo: "/Hand-Drawn Housebound Graffiti Logo.png",
  houseboundBanner: "/Housebound Roblox Night Market.png",
  houseboundEp1: "/Housebound EP1_ Living Room Chaos.png",
  houseboundEp2: "/Housebound_ Laser Mania!.png",

  unpluggedLogo: "/UNPLUGGED LOGO.png",
  unpluggedS4Final: "/UNPLUGGED S4 EP 14 FINAL.png",
  unpluggedS5Ep1: "/unplugged s5 epsidoe 1 thumnail.png",
  unpluggedS5Ep2: "/unplugged s5 ep 2.jpg",
  unpluggedS5Ep3: "/unplugged s5 ep 3.jpg",
  unpluggedS5Ep4: "/unplugged s5 ep 4.jpg",
  unpluggedS5Final: "/unplugged s5 final.jpg",
  unpluggedS5QA: "/unplugged qna thumnail.png",

  creatorStatusLogo: "/CREATOR STATUS LOGO.png",
  creatorStatusEp1: "/creator status episode 1 season 1.jpg"
};

// ==========================================
// REALITY SHOW DATABASE
// ==========================================

const SHOWS = [
  {
    id: "housebound",
    title: "Housebound",
    creators: "MrRewards & LilItsOffical",
    description:
      "One house. Two contestants. Endless challenges. Follow the Roblox reality competition.",
    logo: ASSETS.houseboundLogo,
    banner: ASSETS.houseboundBanner,
    seasons: [
      {
        name: "Season 1",
        episodes: [
          {
            id: "housebound-s1-ep1",
            number: 1,
            title: "Living Room Chaos",
            thumbnail: ASSETS.houseboundEp1,
            youtube: "ila8TjxCOwo",
            description:
              "Welcome to Housebound! Follow the contestants as they enter the house and begin their competition."
          },
          {
            id: "housebound-s1-ep2",
            number: 2,
            title: "Draco & Jared's FIRST CHALLENGE! LASER MANIA! 10K ROBUX LOST!",
            thumbnail: ASSETS.houseboundEp2,
            youtube: "6yNI7sc1UUY",
            description:
              "It's time for Draco and Jared's FIRST EVER Housebound challenge! 🔴 The boys take on LASER MANIA, a room filled with moving lasers where one wrong move could cost them thousands of Robux! They started with 50,000 Robux in the prize fund, but after two laser penalties, they've already lost 10,000 ROBUX! Can Draco and Jared make it to the finish without losing even more? Hosted by MrRewards and LilItsOffical.\n\n🎬 HOUSEBOUND SEASON 1 – EPISODE 2\nSubscribe for more Housebound!\n#Housebound #Roblox #LaserMania"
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
      }
    ]
  },
  {
    id: "axion-unplugged",
    title: "AXION Unplugged",
    creators: "AXION",
    description:
      "UK Roblox creators compete in the ultimate creator reality show. Survive the struggle. Earn the luxury.",
    logo: ASSETS.unpluggedLogo,
    seasons: [
      {
        name: "Season 4",
        episodes: [
          {
            id: "s4-finale",
            number: 14,
            title: "Season 4 Finale",
            thumbnail: ASSETS.unpluggedS4Final,
            youtube: "HcDEagr82Qw"
          }
        ]
      },
      {
        name: "Season 5",
        episodes: [
          {
            id: "s5-ep1",
            number: 1,
            title: "Episode 1",
            thumbnail: ASSETS.unpluggedS5Ep1,
            youtube: "kK5dK37wJYg"
          },
          {
            id: "s5-ep2",
            number: 2,
            title: "Episode 2",
            thumbnail: ASSETS.unpluggedS5Ep2,
            youtube: "bHnd2iAbrWQ"
          },
          {
            id: "s5-ep3",
            number: 3,
            title: "Episode 3",
            thumbnail: ASSETS.unpluggedS5Ep3,
            youtube: "C5z25Bf-vJc"
          },
          {
            id: "s5-ep4",
            number: 4,
            title: "Episode 4",
            thumbnail: ASSETS.unpluggedS5Ep4,
            youtube: "wEIIhxydMiM"
          },
          {
            id: "s5-ep5",
            number: 5,
            title: "Episode 5",
            thumbnail: ASSETS.unpluggedS5Final,
            youtube: "f6kpgfagMW4"
          },
          {
            id: "s5-reunion",
            number: 6,
            title: "Q&A / Reunion",
            thumbnail: ASSETS.unpluggedS5QA,
            youtube: "hBdak7BQSU0"
          }
        ]
      },
      {
        name: "Season 6",
        episodes: [
          {
            id: "s6-ep1",
            number: 1,
            title: "Episode 1",
            youtube: "Ha8Q-XpSk7k"
          }
        ]
      }
    ]
  },
  {
    id: "creator-status",
    title: "AXION Creator Status",
    creators: "AXION & MrRewards",
    description:
      "Survive the struggle. Earn the luxury. A Roblox creator competition where contestants face challenges to compete for the prize.",
    logo: ASSETS.creatorStatusLogo,
    seasons: [
      {
        name: "Season 1",
        episodes: [
          {
            id: "cs-s1-ep1",
            number: 1,
            title: "Episode 1",
            thumbnail: ASSETS.creatorStatusEp1,
            youtube: "ViuMU7s6-og"
          }
        ]
      }
    ]
  }
];

// ==========================================
// MOVIES, SHORT FILMS AND REGULAR VIDEOS
// ==========================================

const LIBRARY = {
  movies: [
    {
      id: "silent-screams-of-bloxburg",
      title: "The Silent Screams of Bloxburg",
      subtitle: "The Silent Screams of Bloxburg | Roblox Movie - Bloxburg",
      creator: "Robuild",
      type: "Movie",
      youtube: "Xtou42HmgOg",
      thumbnail: "https://img.youtube.com/vi/Xtou42HmgOg/hqdefault.jpg",
      description: "A Roblox movie set in Bloxburg, created by Robuild.",
      playlist: "https://www.youtube.com/playlist?list=PLJNTBeyMgSKZba5PT7R6L8JesYJTAy3Rm"
    }
  ],
  shortFilms: [
    {
      id: "robbing-brookhaven-bank",
      title: "Robbing Brookhaven Bank",
      creator: "LilItsOffical",
      type: "Short Film",
      youtube: "32_rwXPwF0g",
      thumbnail: "https://img.youtube.com/vi/32_rwXPwF0g/hqdefault.jpg",
      description: "A Roblox Brookhaven short film created by LilItsOffical."
    }
  ],
  videos: []
};

const app = document.getElementById("app");

// ==========================================
// GENERAL HELPERS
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
  if (!show || !show.seasons) return 0;
  const index = Number(requestedIndex);

  if (
    Number.isInteger(index) &&
    index >= 0 &&
    index < show.seasons.length
  ) {
    return index;
  }

  return 0;
}

function getEpisodeImage(episode) {
  if (episode.thumbnail) return episode.thumbnail;
  if (episode.youtube) {
    return `https://img.youtube.com/vi/${episode.youtube}/hqdefault.jpg`;
  }
  return "";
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

// ==========================================
// CARDS
// ==========================================

function showCard(show) {
  return `
    <a class="show-card" href="#/show/${show.id}">
      <div class="show-card-image">
        <img src="${show.logo}" alt="${escapeHTML(show.title)} logo" loading="lazy">
      </div>
      <div class="card-info">
        <h3>${escapeHTML(show.title)}</h3>
        <p>Created by ${escapeHTML(show.creators)}</p>
      </div>
    </a>
  `;
}

function episodeCard(show, episode, seasonName) {
  const image = getEpisodeImage(episode);

  return `
    <a class="show-card episode-card" href="#/watch/${show.id}/${episode.id}">
      <div class="episode-thumbnail">
        ${
          image
            ? `<img src="${image}" alt="${escapeHTML(episode.title)}" loading="lazy">`
            : `<div class="thumbnail-placeholder">COMING SOON</div>`
        }
      </div>
      <div class="card-info">
        <p>${escapeHTML(seasonName.toUpperCase())}</p>
        <h3>${escapeHTML(episode.title)}</h3>
        <p>${episode.youtube ? "▶ Watch episode" : "Coming soon"}</p>
      </div>
    </a>
  `;
}

function libraryCard(item) {
  return `
    <a class="show-card library-card" href="#/watch-content/${item.id}">
      <div class="episode-thumbnail">
        <img src="${item.thumbnail}" alt="${escapeHTML(item.title)}" loading="lazy">
      </div>
      <div class="card-info">
        <p>${escapeHTML(item.type.toUpperCase())}</p>
        <h3>${escapeHTML(item.title)}</h3>
        <p>Created by ${escapeHTML(item.creator)}</p>
      </div>
    </a>
  `;
}

function section(title, eyebrow, cards, emptyMessage = "More content coming soon.") {
  return `
    <section class="content-section">
      <p class="eyebrow">${escapeHTML(eyebrow)}</p>
      <h2>${escapeHTML(title)}</h2>
      ${
        cards.length
          ? `<div class="show-grid">${cards.join("")}</div>`
          : `<p>${escapeHTML(emptyMessage)}</p>`
      }
    </section>
  `;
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
        <a href="#/">Home</a>
        <a href="#/browse">Browse</a>
        <a href="#/categories">Categories</a>
        <a href="#/my-list">My List</a>
        <a href="#/search">Search</a>
      </nav>
    </header>
  `;
}

function footer() {
  return `
    <footer class="site-footer">
      <img src="${ASSETS.logo}" alt="VYBE logo">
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
  const latestEpisodes = [];

  SHOWS.forEach(show => {
    show.seasons.forEach(season => {
      season.episodes.forEach(episode => {
        if (episode.youtube) {
          latestEpisodes.push({ show, season, episode });
        }
      });
    });
  });

  const movieCards = LIBRARY.movies.map(libraryCard);
  const shortFilmCards = LIBRARY.shortFilms.map(libraryCard);
  const realityShowCards = SHOWS.map(showCard);
  const videoCards = LIBRARY.videos.map(libraryCard);

  return `
    <section class="hero" style="
      background-image:
        linear-gradient(90deg, #080810 2%, rgba(8,8,16,.88) 48%, rgba(8,8,16,.18)),
        url('${featured.banner}');
    ">
      <div class="hero-content">
        <p class="eyebrow">FEATURED ON VYBE</p>
        <img class="hero-logo" src="${featured.logo}" alt="${featured.title}">
        <h1>${featured.title}</h1>
        <p>${featured.description}</p>
        <div class="hero-buttons">
          <a class="primary-button" href="#/watch/housebound/housebound-s1-ep2">▶ WATCH NOW</a>
          <a class="secondary-button" href="#/show/housebound">MORE INFORMATION</a>
        </div>
      </div>
    </section>

    ${section("Movies", "FEATURE FILMS", movieCards)}
    ${section("Short Films", "SHORT-FORM STORIES", shortFilmCards)}
    ${section("Reality Shows", "SERIES AND COMPETITIONS", realityShowCards)}
    ${section("Videos", "FROM THE CREATOR COMMUNITY", videoCards)}
    ${section(
      "Latest Episodes",
      "LATEST FROM YOUR SHOWS",
      latestEpisodes.slice().reverse().slice(0, 8).map(item =>
        episodeCard(item.show, item.episode, item.season.name)
      )
    )}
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
      ${section("Reality Shows", "SERIES AND COMPETITIONS", SHOWS.map(showCard))}
      ${section("Videos", "CREATOR VIDEOS", LIBRARY.videos.map(libraryCard))}
    </section>
  `;
}

function categoriesPage() {
  const categories = [
    { title: "Movies", description: "Full-length films", href: "#/category/movies" },
    { title: "Short Films", description: "Short stories and films", href: "#/category/short-films" },
    { title: "Reality Shows", description: "Series, competitions and reality shows", href: "#/category/reality-shows" },
    { title: "Videos", description: "Regular creator videos", href: "#/category/videos" }
  ];

  return `
    <section class="content-section">
      <p class="eyebrow">EXPLORE</p>
      <h1>Categories</h1>
      <div class="show-grid">
        ${categories.map(category => `
          <a class="show-card" href="${category.href}">
            <div class="card-info">
              <h3>${category.title}</h3>
              <p>${category.description}</p>
            </div>
          </a>
        `).join("")}
      </div>
    </section>
  `;
}

function categoryPage(category) {
  const categoryData = {
    movies: {
      title: "Movies",
      items: LIBRARY.movies.map(libraryCard)
    },
    "short-films": {
      title: "Short Films",
      items: LIBRARY.shortFilms.map(libraryCard)
    },
    "reality-shows": {
      title: "Reality Shows",
      items: SHOWS.map(showCard)
    },
    videos: {
      title: "Videos",
      items: LIBRARY.videos.map(libraryCard)
    }
  }[category];

  if (!categoryData) {
    return `<section class="content-section"><h1>Category not found</h1></section>`;
  }

  return `
    <section class="content-section">
      <p class="eyebrow">VYBE CATEGORY</p>
      <h1>${categoryData.title}</h1>
      ${
        categoryData.items.length
          ? `<div class="show-grid">${categoryData.items.join("")}</div>`
          : `<p>More ${categoryData.title.toLowerCase()} coming soon.</p>`
      }
    </section>
  `;
}

// ==========================================
// SHOW PAGE
// ==========================================

function showPage(id, requestedSeason) {
  const show = SHOWS.find(item => item.id === id);

  if (!show) {
    return `<section class="content-section"><h1>Show not found</h1></section>`;
  }

  const seasonIndex = getSeasonIndex(show, requestedSeason);
  const selectedSeason = show.seasons[seasonIndex];
  const bannerImage = show.banner || show.logo;

  return `
    <section class="show-detail-hero" style="
      background-image:
        linear-gradient(90deg, #080810 2%, rgba(8,8,16,.88) 55%, rgba(8,8,16,.35)),
        url('${bannerImage}');
    ">
      <div class="show-detail-content">
        <img class="detail-logo" src="${show.logo}" alt="${escapeHTML(show.title)} logo">
        <p class="eyebrow">AVAILABLE ON VYBE</p>
        <h1>${escapeHTML(show.title)}</h1>
        <p class="show-creators">Created by ${escapeHTML(show.creators)}</p>
        <p class="show-description">${escapeHTML(show.description)}</p>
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
          <select id="season-select" class="season-select" data-show="${show.id}">
            ${show.seasons.map((season, index) => `
              <option value="${index}" ${index === seasonIndex ? "selected" : ""}>
                ${escapeHTML(season.name)}
              </option>
            `).join("")}
          </select>
        </div>
      </div>

      <h3 class="selected-season-title">${escapeHTML(selectedSeason.name)}</h3>
      <div class="show-grid">
        ${selectedSeason.episodes.map(episode =>
          episodeCard(show, episode, selectedSeason.name)
        ).join("")}
      </div>
    </section>
  `;
}

// ==========================================
// WATCH PAGES
// ==========================================

function watchPage(showId, episodeKey) {
  const show = SHOWS.find(item => item.id === showId);

  if (!show) {
    return `<section class="content-section"><h1>Show not found</h1></section>`;
  }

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

  if (!episode) {
    return `<section class="content-section"><h1>Episode not found</h1></section>`;
  }

  const episodeDescription = episode.description || show.description;

  return `
    <section class="content-section watch-section">
      <a href="#/show/${show.id}" class="back-link">← Back to ${escapeHTML(show.title)}</a>
      <p class="eyebrow">${escapeHTML(show.title.toUpperCase())} • ${escapeHTML(seasonName.toUpperCase())}</p>
      <h1>${escapeHTML(episode.title)}</h1>
      ${
        episode.youtube
          ? `
            <div class="player">
              <iframe
                src="https://www.youtube-nocookie.com/embed/${episode.youtube}"
                title="${escapeHTML(show.title)} - ${escapeHTML(episode.title)}"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen>
              </iframe>
            </div>
          `
          : `
            <div class="coming-soon">
              <h2>Coming Soon</h2>
              <p>This episode has not been released yet.</p>
            </div>
          `
      }
      <div class="episode-information">
        <h2>${escapeHTML(show.title)}</h2>
        <p>${escapeHTML(seasonName)} • Episode ${episode.number}</p>
        <p class="episode-description">${escapeHTML(episodeDescription).replace(/\n/g, "<br>")}</p>
        <p class="creator-credit">Created by ${escapeHTML(show.creators)}</p>
      </div>
    </section>
  `;
}

function watchContentPage(id) {
  const item = findLibraryItem(id);

  if (!item) {
    return `<section class="content-section"><h1>Video not found</h1></section>`;
  }

  return `
    <section class="content-section watch-section">
      <a href="#/browse" class="back-link">← Back to Browse</a>
      <p class="eyebrow">${escapeHTML(item.type.toUpperCase())}</p>
      <h1>${escapeHTML(item.title)}</h1>
      <div class="player">
        <iframe
          src="https://www.youtube-nocookie.com/embed/${item.youtube}"
          title="${escapeHTML(item.title)}"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen>
        </iframe>
      </div>
      <div class="episode-information">
        <h2>${escapeHTML(item.title)}</h2>
        <p class="creator-credit">Created by ${escapeHTML(item.creator)}</p>
        <p class="episode-description">${escapeHTML(item.description)}</p>
        ${
          item.playlist
            ? `<p><a href="${item.playlist}" target="_blank" rel="noopener noreferrer">View the original playlist on YouTube</a></p>`
            : ""
        }
        <p class="creator-credit">All credit for this ${escapeHTML(item.type.toLowerCase())} goes to ${escapeHTML(item.creator)}.</p>
      </div>
    </section>
  `;
}

// ==========================================
// SEARCH AND MY LIST
// ==========================================

function searchPage() {
  return `
    <section class="content-section">
      <p class="eyebrow">FIND YOUR NEXT WATCH</p>
      <h1>Search VYBE</h1>
      <input id="search-input" type="search" placeholder="Search titles and creators...">
      <div id="search-results" class="show-grid">
        ${SHOWS.map(showCard).join("")}
        ${getAllLibraryItems().map(libraryCard).join("")}
      </div>
    </section>
  `;
}

function myListPage() {
  return `
    <section class="content-section">
      <p class="eyebrow">YOUR VYBE</p>
      <h1>My List</h1>
      <p>Watchlist features can be added in a future update.</p>
    </section>
  `;
}

// ==========================================
// MAIN RENDER SYSTEM
// ==========================================

function render() {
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
    page = `<section class="content-section"><h1>Page not found</h1></section>`;
  }

  app.innerHTML = header() + page + footer();

  const seasonSelect = document.getElementById("season-select");

  if (seasonSelect) {
    seasonSelect.addEventListener("change", event => {
      const showId = event.target.dataset.show;
      const seasonIndex = event.target.value;
      window.location.hash = `#/show/${showId}/${seasonIndex}`;
    });
  }

  const searchInput = document.getElementById("search-input");

  if (searchInput) {
    searchInput.addEventListener("input", event => {
      const query = event.target.value.toLowerCase().trim();

      const showResults = SHOWS.filter(show =>
        show.title.toLowerCase().includes(query) ||
        show.creators.toLowerCase().includes(query) ||
        show.description.toLowerCase().includes(query)
      ).map(showCard);

      const libraryResults = getAllLibraryItems().filter(item =>
        item.title.toLowerCase().includes(query) ||
        item.creator.toLowerCase().includes(query) ||
        item.type.toLowerCase().includes(query)
      ).map(libraryCard);

      const results = [...showResults, ...libraryResults];

      document.getElementById("search-results").innerHTML =
        results.length ? results.join("") : "<p>No results found.</p>";
    });
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.addEventListener("hashchange", render);
render();
