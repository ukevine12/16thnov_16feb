
"use client";

import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { useRouter } from "next/navigation";

import { db } from "@/lib/firebase";
import { useAuth } from "@/components/AuthProvider";
import Sidebar from "@/components/Sidebar";
import type { Movie } from "@/types/movie";
import FavoriteButton from "@/components/FavoriteButton";

export default function FavoritesPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  const [movies, setMovies] = useState<Movie[]>([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.push("/login");
      return;
    }

    const favoritesRef = collection(
      db,
      "users",
      user.uid,
      "favorites"
    );

    const unsubscribe = onSnapshot(
      favoritesRef,
      (snapshot) => {
        const favoriteMovies = snapshot.docs.map((movieDoc) => {
          return movieDoc.data() as Movie;
        });

        setMovies(favoriteMovies);
        setFetching(false);
      },
      (error) => {
        console.error("Error loading favorites:", error);
        setFetching(false);
      }
    );

    return () => unsubscribe();
  }, [user, loading, router]);

  if (loading || fetching) {
    return <p>Loading your favorites...</p>;
  }

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <section className="movie-section">
          <div className="section-heading">
            <h2>My Favourites ❤️</h2>
          </div>

          {movies.length === 0 ? (
            <p>You haven't added any movies to your favorites yet.</p>
          ) : (
            <div className="movie-list">
              {movies.map((movie) => (
                <div className="movie-card" key={movie.id}>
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
          )}
        </section>
      </main>
    </div>
  );
}
