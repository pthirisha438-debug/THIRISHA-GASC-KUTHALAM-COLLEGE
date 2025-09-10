const movieList = document.getElementById('movie-list');
const addMovieBtn = document.getElementById('add-movie-btn');

addMovieBtn.addEventListener('click', () => {
    const movieName = prompt('Enter a new movie name:');
    if (movieName && movieName.trim() !== '') {
        const newMovie = document.createElement('li');
        newMovie.textContent = movieName;
        
        // Optional: Add click event to remove movie on click
        newMovie.addEventListener('click', () => {
            if (confirm(`Remove "${movieName}" from the list?`)) {
                movieList.removeChild(newMovie);
            }
        });

        movieList.appendChild(newMovie);
    } else {
        alert('Please enter a valid movie name!');
    }
});
