import { NextResponse } from "next/server";
import { getPopularMovies } from "@/lib/tmdb";

export async function GET() {
  try {
    const movies = await getPopularMovies();

    return NextResponse.json(movies);
  } catch (error) {
    console.error("TMDB API error:", error);

    return NextResponse.json(
      { message: "Unable to load movies from TMDB." },
      { status: 500 }
    );
  }
}