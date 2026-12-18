
"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import ContinueWatching from "@/components/ContinueWatching";
import MovieRecommendations from "@/components/MovieRecommendations";
import Hero from "@/components/Hero";
import type { Movie } from "@/types/movie";

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <ProtectedRoute>
      <div className="dashboard">
        <Sidebar />

        <main className="main-content">
          <Header />

          <Hero movies={movies} />

          <ContinueWatching
            movies={movies}
            loading={loading}
          />

          <MovieRecommendations movies={movies} />
        </main>
      </div>
    </ProtectedRoute>
  );
}
