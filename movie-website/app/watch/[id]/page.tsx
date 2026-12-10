
import { Suspense } from "react";
import WatchMoviePlayer from "@/components/WatchMoviePlayer";

export const instant = false;

export default function WatchMoviePage() {
  return (
    <Suspense
      fallback={
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "#090909",
            color: "white",
          }}
        >
          Loading movie player...
        </div>
      }
    >
      <WatchMoviePlayer />
    </Suspense>
  );
}
