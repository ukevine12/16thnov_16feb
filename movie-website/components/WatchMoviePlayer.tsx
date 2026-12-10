
"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import ProtectedRoute from "@/components/ProtectedRoute";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

export default function WatchMoviePlayer() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const playerContainerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const embedUrl = `https://www.viduki.net/1/movie/${id}?color=DC2626`;

  useEffect(() => {
    function handleFullscreenChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }

    document.addEventListener(
      "fullscreenchange",
      handleFullscreenChange
    );

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreenChange
      );
    };
  }, []);

  async function toggleFullscreen() {
    if (!playerContainerRef.current) return;

    try {
      if (!document.fullscreenElement) {
        await playerContainerRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error("Fullscreen error:", error);
    }
  }

  return (
    <ProtectedRoute>
      <div className="dashboard">
        <Sidebar />

        <main className="main-content">
          <Header />

          <section className="movie-section">
            <div className="section-heading">
              <button
                type="button"
                onClick={() => router.push("/home")}
              >
                ← Back to Home
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
              >
                {isFullscreen
                  ? "Exit Full Screen (Esc)"
                  : "Full Screen"}
              </button>
            </div>

            <div
              ref={playerContainerRef}
              style={{
                width: "100%",
                aspectRatio: "16 / 9",
                backgroundColor: "#000",
                borderRadius: "12px",
                overflow: "hidden",
              }}
            >
              <iframe
                key={id}
                src={embedUrl}
                title="Drameeo Movie Player"
                style={{
                  width: "100%",
                  height: "100%",
                  border: 0,
                }}
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>
          </section>
        </main>
      </div>
    </ProtectedRoute>
  );
}
