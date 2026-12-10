
import type { Movie } from "@/types/movie";
import Link from "next/link";

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  const releaseYear = movie.release_date
    ? movie.release_date.substring(0, 4)
    : "Year unknown";

  return (
    <Link
      href={`/watch/${movie.id}`}
      className="tmdb-movie-card"
      style={{
        textDecoration: "none",
        color: "inherit",
        cursor: "pointer",
      }}
    >
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={movie.title}
          className="tmdb-movie-poster"
        />
      ) : (
        <div className="poster-placeholder">
          <p>No poster available</p>
        </div>
      )}

      <div className="tmdb-movie-info">
        <h3>{movie.title}</h3>

        <div className="tmdb-movie-meta">
          <span>{releaseYear}</span>
          <span>⭐ {movie.vote_average.toFixed(1)}</span>
        </div>
      </div>
    </Link>
  );
}
