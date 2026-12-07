
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim();

  if (!query) {
    return NextResponse.json(
      { message: "Please enter a movie name." },
      { status: 400 }
    );
  }

  const token = process.env.TMDB_ACCESS_TOKEN;

  if (!token) {
    return NextResponse.json(
      { message: "TMDB access token is missing." },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}&include_adult=false&language=en-US&page=1`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          accept: "application/json",
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { message: "TMDB search failed." },
        { status: response.status }
      );
    }

    const data = await response.json();

    return NextResponse.json(data.results ?? []);
  } catch (error) {
    console.error("Movie search error:", error);

    return NextResponse.json(
      { message: "Unable to search movies." },
      { status: 500 }
    );
  }
}
