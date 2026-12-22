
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
    description:
      "One house. Two contestants. Endless challenges. Watch the Roblox reality competition exclusively on VYBE.",
    image: ASSETS.profile,
    banner: ASSETS.banner,
    episodes: [
      {
        number: 1,
        title: "Living Room Chaos",
        thumbnail: ASSETS.episode1,
        youtube: "ila8TjxCOwo"
      },
      {
        number: 2,
        title: "Episode 2",
        thumbnail: ASSETS.banner,
        youtube: ""
      },
      {
        number: 3,
        title: "Episode 3",
        thumbnail: ASSETS.banner,
        youtube: ""
      }
    ]
  }
];

const app = document.getElementById("app");

function getYoutubeId(link) {
  if (!link) return "";

  if (/^[a-zA-Z0-9_-]{11}$/.test(link)) return link;

  try {
    const url = new URL(link);

    if (url.hostname.includes("youtu.be")) {
      return url.pathname.slice(1);
    }

    if (url.searchParams.get("v")) {
      return url.searchParams.get("v");
    }

    const match = url.pathname.match(/\/embed\/([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : "";
  } catch {
    return "";
  }
}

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

function showCard(show) {
  return `
    <a class="show-card" href="#/show/${show.id}">
      <img src="${show.image}" alt="${show.title}">
      <div class="card-info">
        <h3>${show.title}</h3>
        <p>${show.creators}</p>
      </div>
    </a>
  `;
}

function homePage() {
  const show = SHOWS[0];
  const episode = show.episodes[0];

  return `
    <section class="hero" style="
      background-image:
        linear-gradient(90deg, #080810 3%, rgba(8,8,16,.85) 45%, rgba(8,8,16,.15)),
        url('${show.banner}');
      background-size: cover;
      background-position: center;
    ">
      <div class="hero-content">
        <p class="eyebrow">NOW STREAMING ON VYBE</p>
        <h1>${show.title}</h1>
        <p>${show.description}</p>

        <a class="primary-button" href="#/watch/${show.id}/1">
          ▶ WATCH EPISODE 1
        </a>

        <a class="secondary-button" href="#/show/${show.id}">
          EXPLORE SHOW
        </a>
      </div>
    </section>

    <section class="content-section">
      <p class="eyebrow">VYBE ORIGINALS</p>
      <h2>Featured Shows</h2>

      <div class="show-grid">
        ${SHOWS.map(showCard).join("")}
      </div>
    </section>

    <section class="content-section">
      <h2>Latest Episodes</h2>

      <div class="show-grid">
        <a class="show-card" href="#/watch/${show.id}/1">
          <img src="${episode.thumbnail}" alt="${episode.title}">
          <div class="card-info">
            <p>HOUSEBOUND • EPISODE 1</p>
            <h3>${episode.title}</h3>
            <p>▶ Watch now</p>
          </div>
        </a>
      </div>
    </section>
  `;
}

function browsePage() {
  return `
    <section class="content-section">
      <h1>Browse Shows</h1>
      <p>Discover creator shows available on VYBE.</p>
      <div class="show-grid">
        ${SHOWS.map(showCard).join("")}
      </div>
    </section>
  `;
}

function showPage(id) {
  const show = SHOWS.find(item => item.id === id);

  if (!show) {
    return `<section class="content-section"><h1>Show not found</h1></section>`;
  }

  return `
    <section class="show-banner">
      <img src="${show.banner}" alt="${show.title} official artwork">

      <div>
        <p class="eyebrow">VYBE ORIGINAL</p>
        <h1>${show.title}</h1>
        <p>${show.creators}</p>
        <p>${show.description}</p>
        <a class="primary-button" href="#/watch/${show.id}/1">
          ▶ WATCH NOW
        </a>
      </div>
    </section>

    <section class="content-section">
      <h2>All Episodes</h2>

      <div class="show-grid">
        ${show.episodes.map(episode => `
          <a class="show-card" href="#/watch/${show.id}/${episode.number}">
            <img src="${episode.thumbnail}" alt="${episode.title}">

            <div class="card-info">
              <p>EPISODE ${episode.number}</p>
              <h3>${episode.title}</h3>
              <p>${episode.youtube ? "▶ Watch Episode" : "Coming Soon"}</p>
            </div>
          </a>
        `).join("")}
      </div>
    </section>
  `;
}

function watchPage(showId, episodeNumber) {
  const show = SHOWS.find(item => item.id === showId);

  if (!show) {
    return `<section class="content-section"><h1>Show not found</h1></section>`;
  }

  const episode = show.episodes.find(
    item => item.number === Number(episodeNumber)
  );

  if (!episode) {
    return `<section class="content-section"><h1>Episode not found</h1></section>`;
  }

  const videoId = getYoutubeId(episode.youtube);

  return `
    <section class="content-section watch-section">
      <a href="#/show/${show.id}" class="back-link">
        ← Back to ${show.title}
      </a>

      <p class="eyebrow">HOUSEBOUND • EPISODE ${episode.number}</p>
      <h1>${episode.title}</h1>

      ${
        videoId
          ? `
            <div class="player">
              <iframe
                src="https://www.youtube-nocookie.com/embed/${videoId}"
                title="${show.title} ${episode.title}"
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
    </section>
  `;
}

function searchPage() {
  return `
    <section class="content-section">
      <h1>Search VYBE</h1>

      <input
        id="search-input"
        type="search"
        placeholder="Search for a show..."
      >

      <div id="search-results" class="show-grid">
        ${SHOWS.map(showCard).join("")}
      </div>
    </section>
  `;
}

function categoriesPage() {
  return `
    <section class="content-section">
      <h1>Categories</h1>
      <p>Explore creator shows on VYBE.</p>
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
      <p>Your saved shows will appear here in a future update.</p>
    </section>
  `;
}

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
  } else if (parts[0] === "show") {
    page = showPage(parts[1]);
  } else if (parts[0] === "watch") {
    page = watchPage(parts[1], parts[2]);
  } else if (parts[0] === "search") {
    page = searchPage();
  } else if (parts[0] === "categories") {
    page = categoriesPage();
  } else if (parts[0] === "my-list") {
    page = myListPage();
  } else {
    page = `<section class="content-section"><h1>Page not found</h1></section>`;
  }

  app.innerHTML = header() + page + footer();

  const searchInput = document.getElementById("search-input");

  if (searchInput) {
    searchInput.addEventListener("input", event => {
      const query = event.target.value.toLowerCase();

      const results = SHOWS.filter(show =>
        show.title.toLowerCase().includes(query) ||
        show.creators.toLowerCase().includes(query)
      );

      document.getElementById("search-results").innerHTML =
        results.length
          ? results.map(showCard).join("")
          : "<p>No shows found.</p>";
    });
  }
}

window.addEventListener("hashchange", render);
render();

