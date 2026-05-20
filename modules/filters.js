import { fetchTopAnimes } from "../script.js";
const topFilterBtns = document.querySelectorAll(".filter-btn");

// Initialize filters
export let filters = {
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

// HELPER FUNCTIONS

// Resets the filters
const resetFilters = () => {
  filters = {
    none: true,
    airing: false,
    upcoming: false,
    bypopularity: false,
    favorite: false,
  };
};

// Toggles buttons between active and inactive state
// renderButtons var fullt ut min ide og jeg gjorde 75% selv, men jeg fikk hjelp av AI til å fikse problemer med løsningen min. Hovedsakelig syntax fix.
const renderButtons = () => {
  console.log(filters);
  for (const [key, button] of Object.entries(buttons)) {
    button.classList.toggle("btn-active", filters[key]);
  }
};
