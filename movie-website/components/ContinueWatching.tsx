
import type { Movie, ContinueWatchingMovie } from "@/types/movie";
// import FavoriteButton from "@/components/FavoriteButton";
// import MovieCard from "@/components/moviecards";


interface ContinueWatchingProps {
  movies: Movie[];
  loading: boolean;
}

export default function ContinueWatching({
  movies,
  loading,
}: ContinueWatchingProps) {
  const watchingMovies: ContinueWatchingMovie[] = movies
    .slice(0, 3)
    .map((movie, index) => ({
      ...movie,
      episode: "Movie",
      duration: movie.release_date
        ? movie.release_date.substring(0, 4)
        : "Release year unknown",
      progress: [65, 45, 75][index],
    }));

  return (
    <section id="continue-watching" className="movie-section">
      <div className="section-heading">
        <h2>Continue Watching</h2>
        <button>See All</button>
      </div>

      {loading ? (
        <p>Loading movies...</p>
      ) : watchingMovies.length === 0 ? (
        <p>No movies available. Please try again.</p>
      ) : (
        <div className="movie-list">
          {watchingMovies.map((movie) => (
            <div className="movie-card" key={movie.id}>
              {movie.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                />
              ) : (
                <div className="poster-placeholder">
                  No poster available
                </div>
              )}

              <div className="movie-info">
                <h3>{movie.title}</h3>

                <div className="movie-meta">
                  <span>{movie.episode}</span>
                  <span>{movie.duration}</span>
                </div>

                <div className="progress-bar">
                  <div
                    className="progress"
                    style={{ width: `${movie.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
          
        </div>
      )}
    </section>
  );
}
