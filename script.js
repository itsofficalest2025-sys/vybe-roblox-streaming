
const SHOWS = [
  {
    id: "housebound",
    title: "Housebound",
    creators: "MrRewards & LilItsOffical",
    description: "One house. Endless chaos. Follow the Roblox reality competition.",
    image: "https://placehold.co/800x450/16082c/ffffff?text=HOUSEBOUND",
    episodes: [
      {
        number: 1,
        title: "Episode 1",
        youtube: ""
      },
      {
        number: 2,
        title: "Episode 2",
        youtube: ""
      },
      {
        number: 3,
        title: "Episode 3",
        youtube: ""
      }
    ]
  }
];

const app = document.getElementById("app");
const search = document.getElementById("searchInput");

function homePage() {
  return `
    <section class="hero">
      <p>YOUR SHOWS. YOUR WORLD.</p>
      <h1>Welcome to VYBE.</h1>
      <p>Your home for Roblox creator shows and entertainment.</p>
      <a class="btn" href="#/browse">Explore shows</a>
    </section>

    <section class="section">
      <h2>Featured on VYBE</h2>
      <div class="cards">
        ${SHOWS.map(show => `
          <a class="card" href="#/show/${show.id}">
            <img src="${show.image}" alt="${show.title}">
            <div class="card-content">
              <h3>${show.title}</h3>
              <p>${show.creators}</p>
            </div>
          </a>
        `).join("")}
      </div>
    </section>
  `;
}

function browsePage() {
  return `
    <section class="section">
      <h1>Browse shows</h1>
      <div class="cards">
        ${SHOWS.map(show => `
          <a class="card" href="#/show/${show.id}">
            <img src="${show.image}" alt="${show.title}">
            <div class="card-content">
              <h3>${show.title}</h3>
              <p>${show.creators}</p>
            </div>
          </a>
        `).join("")}
      </div>
    </section>
  `;
}

function showPage(show) {
  return `
    <section class="section">
      <a href="#/browse">← Back to Browse</a>
      <h1>${show.title}</h1>
      <p>${show.description}</p>
      <h2>Episodes</h2>
      <div class="cards">
        ${show.episodes.map(ep => `
          <div class="card">
            <div class="card-content">
              <h3>${ep.number}. ${ep.title}</h3>
              <a class="btn" href="#/watch/${show.id}/${ep.number}">
                Watch episode
              </a>
            </div>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}

function watchPage(show, episode) {
  if (!episode) return "<section class='section'><h1>Episode not found</h1></section>";

  const id = getYoutubeId(episode.youtube);

  return `
    <section class="section">
      <a href="#/show/${show.id}">← Back to ${show.title}</a>
      <h1>${episode.title}</h1>
      <div class="player">
        ${id
          ? `<iframe src="https://www.youtube-nocookie.com/embed/${id}"
              width="100%" height="100%" allowfullscreen
              title="${episode.title}"></iframe>`
          : "<h2>Coming soon</h2><p>This episode isn't available yet.</p>"
        }
      </div>
    </section>
  `;
}

function getYoutubeId(value) {
  const match = String(value || "").match(
    /(?:youtu\.be\/|[?&]v=|\/embed\/)([\w-]{11})/
  );
  return match ? match[1] : /^[\w-]{11}$/.test(value) ? value : "";
}

function render() {
  const parts = location.hash.replace(/^#\/?/, "").split("/");
  const page = parts[0];
  let html = homePage();

  if (page === "browse") {
    html = browsePage();
  }

  if (page === "show") {
    const show = SHOWS.find(s => s.id === parts[1]);
    html = show ? showPage(show) : "<h1>Show not found</h1>";
  }

  if (page === "watch") {
    const show = SHOWS.find(s => s.id === parts[1]);
    const episode = show?.episodes.find(e => e.number === Number(parts[2]));
    html = show ? watchPage(show, episode) : "<h1>Show not found</h1>";
  }

  if (page === "search") {
    const query = decodeURIComponent(parts.slice(1).join("/")).toLowerCase();
    html = `<section class="section"><h1>Search results</h1><div class="cards">
      ${SHOWS.filter(s => (s.title + " " + s.creators).toLowerCase().includes(query))
        .map(s => `<a class="card" href="#/show/${s.id}"><div class="card-content"><h3>${s.title}</h3></div></a>`).join("")}
    </div></section>`;
  }

  app.innerHTML = html;
}

search.addEventListener("keydown", event => {
  if (event.key === "Enter" && search.value.trim()) {
    location.hash = "#/search/" + encodeURIComponent(search.value.trim());
  }
});

window.addEventListener("hashchange", render);
render();
