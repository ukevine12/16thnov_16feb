
import type { Movie } from "@/types/movie";

const TMDB_BASE_URL = "https://api.themoviedb.org/3";

export async function getPopularMovies(): Promise<Movie[]> {
  const token = process.env.TMDB_ACCESS_TOKEN;

  if (!token) {
    console.error("TMDB Access Token is missing.");
    return [];
  }

  const url = new URL(`${TMDB_BASE_URL}/movie/popular`);

  url.searchParams.set("language", "en-US");
  url.searchParams.set("page", "1");

  try {
    const response = await fetch(url.toString(), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`,
        accept: "application/json",
      },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      console.error(
        "TMDB request failed:",
        response.status,
        response.statusText
      );
      return [];
    }

    const data = await response.json();

    return data.results || [];

  } catch (error) {
    console.error("Unable to fetch popular movies:", error);
    return [];
  }
}
