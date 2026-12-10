
import type { Movie } from "@/types/movie";
import FavoriteButton from "@/components/FavoriteButton";
import MovieCard from "@/components/moviecards";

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
        <button type="button">See All</button>
      </div>

      <div className="movie-list">
        {movies.slice(3, 9).map((movie) => (
          <div className="movie-card" key={movie.id}>

            {/* Movie poster and favorite button */}
            <div className="poster-container">

              <MovieCard movie={movie} />

              <div className="favorite-button">
                <FavoriteButton movie={movie} />
              </div>

            </div>

          </div>
        ))}
      </div>
    </section>
  );
}
