
const ASSETS = {
  logo: "/VYBE Neon Streaming Logo.png",
  profile: "/Hand-Drawn Housebound Graffiti Logo.png",
  banner: "/Housebound Roblox Night Market.png",
  episode1: "/Housebound EP1_ Living Room Chaos.png"
};

const SHOWS = [
  {
    id: "housebound",
    title: "Housebound",
    creators: "MrRewards & LilItsOffical",
    description: "One house. Two contestants. Endless challenges. Follow the Roblox reality competition.",
    image: ASSETS.profile,
    banner: ASSETS.banner,
    episodes: [
      { number: 1, title: "Living Room Chaos", thumbnail: ASSETS.episode1, youtube: "ila8TjxCOwo" },
      { number: 2, title: "Episode 2", thumbnail: ASSETS.banner, youtube: "" },
      { number: 3, title: "Episode 3", thumbnail: ASSETS.banner, youtube: "" }
    ]
  },
  {
    id: "axion-unplugged",
    title: "AXION Unplugged",
    creators: "AXION",
    description: "UK Roblox creators compete in the ultimate creator reality show.",
    seasons: [
      {
        name: "Season 4",
        episodes: [
          { id: "s4-finale", number: 1, title: "Season 4 Finale", youtube: "HcDEagr82Qw" }
        ]
      },
      {
        name: "Season 5",
        episodes: [
          { id: "s5-ep1", number: 1, title: "Episode 1", youtube: "kK5dK37wJYg" },
          { id: "s5-ep2", number: 2, title: "Episode 2", youtube: "bHnd2iAbrWQ" },
          { id: "s5-ep3", number: 3, title: "Episode 3", youtube: "C5z25Bf-vJc" },
          { id: "s5-ep4", number: 4, title: "Episode 4", youtube: "wEIIhxydMiM" },
          { id: "s5-ep5", number: 5, title: "Episode 5", youtube: "f6kpgfagMW4" },
          { id: "s5-reunion", number: 6, title: "Q&A / Reunion", youtube: "hBdak7BQSU0" }
        ]
      },
      {
        name: "Season 6",
        episodes: [
          { id: "s6-ep1", number: 1, title: "Episode 1", youtube: "Ha8Q-XpSk7k" }
        ]
      }
    ]
  },
  {
    id: "creator-status",
    title: "AXION Creator Status",
    creators: "AXION & MrRewards",
    description: "Survive the struggle. Earn the luxury. A Roblox creator competition.",
    seasons: [
      {
        name: "Season 1",
        episodes: [
          { id: "cs-s1-ep1", number: 1, title: "Episode 1", youtube: "ViuMU7s6-og" }
        ]
      }
    ]
  }
];

const app = document.getElementById("app");

function header() {
  return `
    <header class="site-header">
      <a href="#/" class="brand">
        <img src="${ASSETS.logo}" alt="VYBE Logo">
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
      <h2>VYBE</h2>
      <p>YOUR SHOWS. YOUR WORLD.</p>
      <small>© 2026 VYBE. All rights reserved.</small>
    </footer>
  `;
}

function cardImage(show, episode) {
  if (episode && episode.thumbnail) return episode.thumbnail;
  if (show.image) return show.image;

  const id = episode?.youtube;
  return id
    ? `https://img.youtube.com/vi/${id}/hqdefault.jpg`
    : "";
}

function showCard(show) {
  return `
    <a class="show-card" href="#/show/${show.id}">
      <img src="${cardImage(show)}" alt="${show.title}" loading="lazy">
      <div class="card-info">
        <h3>${show.title}</h3>
        <p>${show.creators}</p>
      </div>
    </a>
  `;
}

function episodeCard(show, episode, seasonName = "") {
  const image = cardImage(show, episode);
  const key = episode.id || episode.number;

  return `
    <a class="show-card" href="#/watch/${show.id}/${key}">
      <img src="${image || show.image || ""}" alt="${episode.title}" loading="lazy">
      <div class="card-info">
        <p>${seasonName ? seasonName.toUpperCase() : `EPISODE ${episode.number}`}</p>
        <h3>${episode.title}</h3>
        <p>${episode.youtube ? "▶ Watch episode" : "Coming soon"}</p>
      </div>
    </a>
  `;
}

function homePage() {
  const featured = SHOWS[0];
  const latest = featured.episodes[0];

  return `
    <section class="hero" style="
      background-image:
        linear-gradient(90deg,#080810 3%,rgba(8,8,16,.85) 50%,rgba(8,8,16,.2)),
        url('${featured.banner}');
    ">
      <div class="hero-content">
        <p class="eyebrow">FEATURED ON VYBE</p>
        <h1>${featured.title}</h1>
        <p>${featured.description}</p>
        <a class="primary-button" href="#/watch/housebound/1">▶ WATCH NOW</a>
        <a class="secondary-button" href="#/show/housebound">EXPLORE SHOW</a>
      </div>
    </section>

    <section class="content-section">
      <p class="eyebrow">DISCOVER SOMETHING NEW</p>
      <h2>Featured Shows</h2>
      <div class="show-grid">
        ${SHOWS.map(showCard).join("")}
      </div>
    </section>

    <section class="content-section">
      <p class="eyebrow">LATEST RELEASES</p>
      <h2>Latest Episodes</h2>
      <div class="show-grid">
        ${episodeCard(featured, latest)}
      </div>
    </section>
  `;
}

function browsePage() {
  return `
    <section class="content-section">
      <p class="eyebrow">EXPLORE VYBE</p>
      <h1>Browse Shows</h1>
      <p>Discover Roblox shows, competitions and creator productions.</p>
      <div class="show-grid">
        ${SHOWS.map(showCard).join("")}
      </div>
    </section>
  `;
}

function showPage(id) {
  const show = SHOWS.find(item => item.id === id);

  if (!show) return `<section class="content-section"><h1>Show not found</h1></section>`;

  const banner = show.banner || show.image || "";

  if (show.seasons) {
    return `
      <section class="show-banner">
        <div>
          <p class="eyebrow">NOW ON VYBE</p>
          <h1>${show.title}</h1>
          <p>${show.creators}</p>
          <p>${show.description}</p>
        </div>
      </section>

      ${show.seasons.map(season => `
        <section class="content-section">
          <h2>${season.name}</h2>
          <div class="show-grid">
            ${season.episodes.map(ep => episodeCard(show, ep, season.name)).join("")}
          </div>
        </section>
      `).join("")}
    `;
  }

  return `
    <section class="show-banner">
      <img src="${banner}" alt="${show.title}">
      <div>
        <p class="eyebrow">NOW ON VYBE</p>
        <h1>${show.title}</h1>
        <p>${show.creators}</p>
        <p>${show.description}</p>
        <a class="primary-button" href="#/watch/${show.id}/1">▶ WATCH NOW</a>
      </div>
    </section>

    <section class="content-section">
      <h2>All Episodes</h2>
      <div class="show-grid">
        ${show.episodes.map(ep => episodeCard(show, ep)).join("")}
      </div>
    </section>
  `;
}

function watchPage(showId, episodeKey) {
  const show = SHOWS.find(item => item.id === showId);

  if (!show) return `<section class="content-section"><h1>Show not found</h1></section>`;

  let episode;
  let seasonName = "";

  if (show.seasons) {
    for (const season of show.seasons) {
      const found = season.episodes.find(ep => ep.id === episodeKey);
      if (found) {
        episode = found;
        seasonName = season.name;
        break;
      }
    }
  } else {
    episode = show.episodes.find(ep => ep.number === Number(episodeKey));
  }

  if (!episode) return `<section class="content-section"><h1>Episode not found</h1></section>`;

  return `
    <section class="content-section watch-section">
      <a href="#/show/${show.id}" class="back-link">← Back to ${show.title}</a>
      <p class="eyebrow">${show.title.toUpperCase()} ${seasonName ? "• " + seasonName.toUpperCase() : ""}</p>
      <h1>${episode.title}</h1>

      ${episode.youtube ? `
        <div class="player">
          <iframe
            src="https://www.youtube-nocookie.com/embed/${episode.youtube}"
            title="${show.title} - ${episode.title}"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen>
          </iframe>
        </div>
      ` : `
        <div class="coming-soon">
          <h2>Coming Soon</h2>
          <p>This episode has not been released yet.</p>
        </div>
      `}
    </section>
  `;
}

function searchPage() {
  return `
    <section class="content-section">
      <p class="eyebrow">FIND YOUR NEXT WATCH</p>
      <h1>Search VYBE</h1>
      <input id="search-input" type="search" placeholder="Search shows and creators...">
      <div id="search-results" class="show-grid">
        ${SHOWS.map(showCard).join("")}
      </div>
    </section>
  `;
}

function categoriesPage() {
  return `
    <section class="content-section">
      <p class="eyebrow">EXPLORE</p>
      <h1>Categories</h1>
      <div class="show-grid">
        ${SHOWS.map(showCard).join("")}
      </div>
    </section>
  `;
}

function myListPage() {
  return `
    <section class="content-section">
      <h1>My List</h1>
      <p>Your saved shows will be available here in a future update.</p>
    </section>
  `;
}

function render() {
  const parts = window.location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  let page;

  if (!parts.length) page = homePage();
  else if (parts[0] === "browse") page = browsePage();
  else if (parts[0] === "show") page = showPage(parts[1]);
  else if (parts[0] === "watch") page = watchPage(parts[1], parts[2]);
  else if (parts[0] === "search") page = searchPage();
  else if (parts[0] === "categories") page = categoriesPage();
  else if (parts[0] === "my-list") page = myListPage();
  else page = `<section class="content-section"><h1>Page not found</h1></section>`;

  app.innerHTML = header() + page + footer();

  const searchInput = document.getElementById("search-input");

  if (searchInput) {
    searchInput.addEventListener("input", event => {
      const query = event.target.value.toLowerCase();

      const results = SHOWS.filter(show =>
        show.title.toLowerCase().includes(query) ||
        show.creators.toLowerCase().includes(query) ||
        show.description.toLowerCase().includes(query)
      );

      document.getElementById("search-results").innerHTML =
        results.length ? results.map(showCard).join("") : "<p>No shows found.</p>";
    });
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.addEventListener("hashchange", render);
render();
