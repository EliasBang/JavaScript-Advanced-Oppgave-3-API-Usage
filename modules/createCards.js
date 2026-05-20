// Creates basic card
export const createBasicCard = (e, pImage = "N/A", insertLocation) => {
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
  image.classList.add("image");
  image.addEventListener("click", (i) => {
    i.stopPropagation();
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
  image.classList.add("image");

  card.append(title, synopsis, episodes, score, aired, link, image);

  return card;
};
