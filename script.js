const API_KEY = "thewdb";
const BASE_URL = "https://www.omdbapi.com/"; //api

async function searchMovies() {
  const query = document.getElementById("searchInput").value.trim();
  const moviesContainer = document.getElementById("moviesContainer");
  const errorMsg = document.getElementById("errorMsg");

  moviesContainer.innerHTML = "";
  errorMsg.textContent = "";

  if (!query) {
    errorMsg.textContent = "Please enter a movie name";
    return;
  }

  try {
    const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${query}`);
    const data = await response.json();

    if (data.Response === "True") {
      data.Search.forEach(movie => {
        const movieCard = document.createElement("div");
        movieCard.classList.add("movie-card");

        movieCard.innerHTML = `
          <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/180x270"}" alt="${movie.Title}">
          <h3>${movie.Title} (${movie.Year})</h3>
        `;
        moviesContainer.appendChild(movieCard);
      });
    } else {
      errorMsg.textContent = "No movies found";
    }
  } catch (error) {
    errorMsg.textContent = "Error fetching data. Please try again.";
  }
}
