// DOMs
// Search
const searchResults = document.querySelector(".search-results");
const searchInput = document.getElementById("search-input");
const searchDismiss = document.querySelector("main");

// Top anime
const topAnimes = document.querySelector("#top-animes");
const topFilterBtns = document.querySelectorAll(".filter-btn");

// ACTION EVENTS:
// Search event
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();

    const searchList = searchInput.value.split(",");
    const [query, type = ""] = searchList;

    search(query.trim(), type.trim());
  }
});

// Event to dismiss the search results
searchDismiss.addEventListener("click", (e) => {
  e.preventDefault();
  searchResults.replaceChildren();
});

// Initialize filters
let filters = {
  none: true,
  airing: false,
  upcoming: false,
  bypopularity: false,
  favorite: false,
};

const [airing, upcoming, bypopularity, favorite] = topFilterBtns;
const buttons = {
  airing,
  upcoming,
  bypopularity,
  favorite,
};

// Events for fetching Top animes

// On page load event
if (filters.none) fetchTopAnimes();

// Airing filter event
airing.addEventListener("click", () => {
  // Set active
  if (!filters.airing) {
    // Reset filters
    resetFilters();

    filters.none = false;
    filters.airing = true;
  }

  // Set inactive
  else resetFilters();

  // Renders the btn as active or not
  renderButtons();

  fetchTopAnimes();
});

// Upcoming filter event
upcoming.addEventListener("click", () => {
  // Set active
  if (!filters.upcoming) {
    // Reset filters
    resetFilters();

    filters.none = false;
    filters.upcoming = true;
  }

  // Set inactive
  else resetFilters();

  // Renders the btn as active or not
  renderButtons();

  fetchTopAnimes();
});

// byPopularity filter event
bypopularity.addEventListener("click", () => {
  // Set active
  if (!filters.bypopularity) {
    // Reset filters
    resetFilters();

    filters.none = false;
    filters.bypopularity = true;
  }

  // Set inactive
  else resetFilters();

  // Renders the btn as active or not
  renderButtons();

  fetchTopAnimes();
});

// Favorite filter event
favorite.addEventListener("click", () => {
  // Set active
  if (!filters.favorite) {
    // Reset filters
    resetFilters();

    filters.none = false;
    filters.favorite = true;
  }

  // Set inactive
  else resetFilters();

  // Renders the btn as active or not
  renderButtons();

  fetchTopAnimes();
});

// ACTION FUNCTIONS:
async function search(query, type = "", limit = 5) {
  if (!query) {
    console.warn("Query cannot be empty");
    return;
  }

  // Sets up the url search parameters
  const params = new URLSearchParams({
    q: query,
    type: type,
    limit: limit,
  });
  const url = `https://api.jikan.moe/v4/anime?${params}&sfw`;

  let payload;
  // Tries to fetch the search results from the Jikan API
  try {
    const response = await fetch(url);
    if (!response.ok) {
      console.warn("Response is not ok.");
    }

    payload = await response.json();
  } catch (error) {
    console.log("Something went wrong when fetching search result:", error);
  }

  const data = payload.data;
  const page = payload.pagination;

  console.log(data);
  searchResults.replaceChildren();
  data.forEach((e) => {
    const imageUrl = `${e.images.jpg.image_url}`;
    if (!imageUrl) imageUrl = `${e.images.webp.image_url}`;

    const card = createBasicCard(e, imageUrl, searchResults);

    searchResults.append(card);
  });
}

async function fetchTopAnimes(limit = 8) {
  // Filter options are "airing", "upcoming", "bypopularity" and "favorite"
  // Sets up url search parameters
  let params;
  for (const [key, filter] of Object.entries(filters)) {
    if (filter && key === "none") {
      params = new URLSearchParams({
        filter: "",
        limit: limit,
      });
    } else if (filter && key !== "none") {
      params = new URLSearchParams({
        filter: key,
        limit: limit,
      });
    }
  }
  const url = `https://api.jikan.moe/v4/top/anime?${params}&sfw`;

  let payload;
  //Tries to fetch the top animes result from the Jikan API
  try {
    const response = await fetch(url);
    if (!response.ok) {
      console.warn("response is not ok");
    }
    payload = await response.json();
  } catch (error) {
    console.warn(
      "Something went wrong when fetching top animes result:",
      error,
    );
  }

  const data = payload.data;
  const page = payload.pagination;

  console.log(data);
  topAnimes.replaceChildren();
  data.forEach((e) => {
    const imageUrl = `${e.images.jpg.image_url}`;
    if (!imageUrl) imageUrl = `${e.images.webp.image_url}`;

    topAnimes.append(createBasicCard(e, imageUrl, topAnimes));
  });
}

// HELPER FUNCTIONS
// Creates basic card
const createBasicCard = (e, pImage = "N/A", insertLocation) => {
  const card = document.createElement("div");
  card.classList.add("basic-card");

  const title = document.createElement("h3");
  title.textContent = e.title;
  const link = document.createElement("a");
  link.textContent = "Link to MAL";
  link.href = e.url;
  const image = document.createElement("img");
  image.src = pImage;
  image.style.borderRadius = "1rem";
  image.addEventListener("click", () => {
    insertLocation.replaceChildren(createDetailedCard(e, pImage));
  });

  card.append(title, link, image);

  return card;
};

// Creates a more detailed version of the info cards
const createDetailedCard = (e, pImage = "N/A") => {
  // Card
  const card = document.createElement("div");
  card.classList.add("detailed-card");

  // Title
  const title = document.createElement("h2");
  title.textContent = e.title;

  // Synopsis
  const synopsis = document.createElement("p");
  synopsis.textContent = e.synopsis;

  // Episode count
  const episodes = document.createElement("p");
  episodes.textContent = e.episodes ? e.episodes : "N/A";
  const episodesSpan = document.createElement("span");
  episodesSpan.textContent = "Episodes: ";
  episodesSpan.style.fontWeight = "bold";
  episodes.prepend(episodesSpan);

  // Score
  const score = document.createElement("p");
  score.textContent = e.score ? e.score : "N/A";
  const scoreSpan = document.createElement("span");
  scoreSpan.textContent = "Score: ";
  scoreSpan.style.fontWeight = "bold";
  score.prepend(scoreSpan);

  // Aired
  const aired = document.createElement("p");
  aired.textContent = e.aired.string ? e.aired.string : "N/A";
  const airedSpan = document.createElement("span");
  airedSpan.textContent = "Aired: ";
  airedSpan.style.fontWeight = "bold";
  aired.prepend(airedSpan);

  // Link
  const link = document.createElement("a");
  link.textContent = "Link to MyAnimeList entry";
  link.href = e.url;
  link.style.display = "block";

  // Image
  const image = document.createElement("img");
  image.src = pImage;

  card.append(title, synopsis, episodes, score, aired, link, image);

  return card;
};

// Resets the filters
const resetFilters = () => {
  filters = {
    none: true,
    airing: false,
    upcoming: false,
    byPopularity: false,
    filterFavorite: false,
  };
};

// Toggles buttons between active and inactive state
// Dette var fullt ut min ide og jeg gjorde 75% selv, men jeg fikk hjelp av AI til å fikse problemer med løsningen min. Hovedsakelig syntax fix.
const renderButtons = () => {
  for (const [key, button] of Object.entries(buttons)) {
    button.classList.toggle("btnActive", filters[key]);
  }
};
