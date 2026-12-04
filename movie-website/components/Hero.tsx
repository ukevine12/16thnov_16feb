
"use client";

import { useEffect, useState } from "react";
import type { Movie } from "@/types/movie";

interface HeroProps {
  movies: Movie[];
}

export default function Hero({ movies }: HeroProps) {
  const featuredMovies = movies.filter(
    (movie) => movie.backdrop_path
  );

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (featuredMovies.length <= 3) return;

    const interval = setInterval(() => {
      setActiveIndex((current) =>
        (current + 1) % featuredMovies.length
      );
    }, 10000);

    return () => clearInterval(interval);
  }, [featuredMovies.length]);

  const activeMovie = featuredMovies[activeIndex];

  const backgroundImage = activeMovie
    ? `https://image.tmdb.org/t/p/original${activeMovie.backdrop_path}`
    : "";

  return (
    <section
      id="trending"
      className="hero"
      style={{
        backgroundImage: backgroundImage
          ? `linear-gradient(to right, rgba(10, 7, 20, 0.95), rgba(10, 7, 20, 0.25)), url(${backgroundImage})`
          : "none",
      }}
    >
      <div className="hero-content">
        <span className="trending">🔥 Now Trending</span>

        {activeMovie ? (
          <>
            <h1>{activeMovie.title}</h1>

            <div className="genres">
              <span>
                {activeMovie.release_date
                  ? activeMovie.release_date.substring(0, 4)
                  : "Movie"}
              </span>
              <span>
                ⭐ {activeMovie.vote_average.toFixed(1)}
              </span>
            </div>

            <p>
              {activeMovie.overview ||
                "Discover this amazing movie on Drameeo."}
            </p>

            <button className="watch-button">
              ▶ Explore Movie
            </button>
          </>
        ) : (
          <>
            <h1>Discover Your Next Favourite</h1>
            <p>Explore amazing movies and animations on Drameeo.</p>
          </>
        )}
      </div>
    </section>
  );
}
