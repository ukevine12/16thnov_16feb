
import type { Movie } from "@/types/movie";
import FavoriteButton from "@/components/FavoriteButton";

interface MovieRecommendationsProps {
  movies: Movie[];
}

export default function MovieRecommendations({
  movies,
}: MovieRecommendationsProps) {
  return (
    <section id="recommendations" className="movie-section">
      <div className="section-heading">
        <h2>You Might Like</h2>
        <button>See All</button>
      </div>

      <div className="movie-list">
        {movies.slice(3, 9).map((movie) => (
          <div className="movie-card" key={movie.id}>
            
            {/* Movie poster and favorite heart */}
            <div className="poster-container">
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

              <div className="favorite-button">
                <FavoriteButton movie={movie} />
              </div>
            </div>

            <div className="movie-info">
              <h3>{movie.title}</h3>

              <div className="movie-meta">
                <span>
                  {movie.release_date
                    ? movie.release_date.substring(0, 4)
                    : "Release year unknown"}
                </span>

                <span>⭐ {movie.vote_average.toFixed(1)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
