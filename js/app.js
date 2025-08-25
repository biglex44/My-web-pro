const API_KEY = 'demo'; // Replace 'demo' with your OMDb API key for real use
const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}&s=`;

const form = document.getElementById('search-form');
const input = document.getElementById('search-input');
const moviesContainer = document.getElementById('movies-container');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const query = input.value.trim();
    if (query) {
        moviesContainer.innerHTML = '<p>Loading...</p>';
        const movies = await fetchMovies(query);
        renderMovies(movies);
    }
});

async function fetchMovies(query) {
    try {
        const response = await fetch(API_URL + encodeURIComponent(query));
        const data = await response.json();
        if (data.Response === "True") {
            return data.Search;
        } else {
            return [];
        }
    } catch (error) {
        return [];
    }
}

function renderMovies(movies) {
    if (movies.length === 0) {
        moviesContainer.innerHTML = '<p>No movies found.</p>';
        return;
    }
    moviesContainer.innerHTML = movies.map(movie => `
        <div class="movie-card">
            <img class="movie-poster" src="${movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/220x330?text=No+Image'}" alt="${movie.Title}">
            <div class="movie-info">
                <div class="movie-title">${movie.Title}</div>
                <div class="movie-year">${movie.Year}</div>
                <a href="https://www.imdb.com/title/${movie.imdbID}/" target="_blank" rel="noopener" style="color:#ff9800;text-decoration:none;">View on IMDb</a>
            </div>
        </div>
    `).join('');
}