
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import ContinueWatching from "@/components/ContinueWatching";
import MovieRecommendations from "@/components/MovieRecommendations";
import Hero from "@/components/Hero";
import FavoriteButton from "@/components/FavoriteButton";
import type { Movie } from "@/types/movie";

export default function HomeClient() {
  const router = useRouter();

  const [movies, setMovies] = useState<Movie[]>([]);
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Load popular movies
  useEffect(() => {
    async function fetchMovies() {
      try {
        const response = await fetch("/api/movies");

        if (!response.ok) {
          console.error("Failed to load movies:", response.status);
          return;
        }

        const data: Movie[] = await response.json();
        setMovies(data);
      } catch (error) {
        console.error("Error loading movies:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, []);

  // Navigate to movie details when a movie is clicked
  function handleMovieSectionClick(
    e: React.MouseEvent<HTMLDivElement>
  ) {
    const target = e.target as HTMLElement;

    if (target.closest(".favorite-button")) return;

    const card = target.closest(
      ".movie-card, .hero, [class*='card'], [class*='movie'], [class*='slide']"
    ) as HTMLElement | null;

    const scope = card || target;

    const img =
      target.tagName === "IMG"
        ? (target as HTMLImageElement)
        : scope.querySelector("img");

    if (img?.src) {
      const matched = movies.find(
        (m) =>
          (m.poster_path && img.src.includes(m.poster_path)) ||
          (m.backdrop_path && img.src.includes(m.backdrop_path))
      );

      if (matched) {
        router.push(`/watch/${matched.id}`);
        return;
      }
    }

    const text = (scope.textContent || "").toLowerCase();

    const matchedByTitle = movies.find(
      (m) => m.title && text.includes(m.title.toLowerCase())
    );

    if (matchedByTitle) {
      router.push(`/watch/${matchedByTitle.id}`);
    }
  }

  // Search movies
  async function handleSearch(query: string) {
    setSearching(true);
    setHasSearched(true);
    setSearchResults([]);

    try {
      const response = await fetch(
        `/api/movies/search?q=${encodeURIComponent(query)}`
      );

      if (!response.ok) {
        console.error("Movie search failed:", response.status);
        return;
      }

      const data: Movie[] = await response.json();
      setSearchResults(data);
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setSearching(false);
    }
  }

  return (
    <ProtectedRoute>
      <div className="dashboard">
        <Sidebar />

        <main className="main-content">
          <Header onSearch={handleSearch} />

          {hasSearched ? (
            <section className="movie-section">
              <div className="section-heading">
                <h2>Search Results</h2>

                <button
                  type="button"
                  onClick={() => {
                    setHasSearched(false);
                    setSearchResults([]);
                  }}
                >
                  Back to Home
                </button>
              </div>

              {searching ? (
                <p>Searching for movies...</p>
              ) : searchResults.length === 0 ? (
                <p>No movies found. Try another movie name.</p>
              ) : (
                <div className="movie-list">
                  {searchResults.map((movie) => (
                    <div
                      className="movie-card"
                      key={movie.id}
                      onClick={() =>
                        router.push(`/watch/${movie.id}`)
                      }
                      style={{ cursor: "pointer" }}
                    >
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

                        <div
                          className="favorite-button"
                          onClick={(e) => e.stopPropagation()}
                        >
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

                          <span>
                            ⭐ {movie.vote_average?.toFixed(1) ?? "N/A"}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ) : (
            <div
              onClick={handleMovieSectionClick}
              style={{ cursor: "pointer" }}
            >
              <Hero movies={movies} />
              <ContinueWatching
                movies={movies}
                loading={loading}
              />
              <MovieRecommendations movies={movies} />
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}
