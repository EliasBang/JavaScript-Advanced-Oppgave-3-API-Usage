import { createBasicCard } from "./modules/createCards.js";
import { filters } from "./modules/filters.js";

// DOMs
// Search
const searchResults = document.querySelector(".search-results");
const searchInput = document.getElementById("search-input");

// Top anime
const topAnimes = document.querySelector("#top-animes");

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
document.addEventListener("click", (e) => {
  e.preventDefault();
  const detailedCard = document.querySelector(".detailed-card");
  const clickedOnImage = Array.from(document.querySelectorAll(".image")).some(
    (img) => img.contains(e.target),
  );

  if (searchResults.hasChildNodes()) {
    if (
      (!detailedCard?.contains(e.target) && !clickedOnImage) ||
      (searchResults.contains(e.target) &&
        !searchResults.contains(detailedCard) &&
        !clickedOnImage)
    )
      searchResults.replaceChildren();
  } else if (
    !detailedCard?.contains(e.target) &&
    topAnimes.childElementCount === 1 &&
    !clickedOnImage
  ) {
    topAnimes.replaceChildren();
    fetchTopAnimes();
  }
});

// On page load event
if (filters.none) fetchTopAnimes();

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

export async function fetchTopAnimes(limit = 12) {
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
