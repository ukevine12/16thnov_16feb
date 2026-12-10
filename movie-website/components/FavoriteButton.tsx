
"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

import {
  doc,
  onSnapshot,
  setDoc,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "@/lib/firebase";
import { useAuth } from "@/components/AuthProvider";
import type { Movie } from "@/types/movie";

interface FavoriteButtonProps {
  movie: Movie;
}

export default function FavoriteButton({
  movie,
}: FavoriteButtonProps) {
  const { user, loading } = useAuth();

  const [isFavorite, setIsFavorite] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) {
      setIsFavorite(false);
      return;
    }

    const favoriteRef = doc(
      db,
      "users",
      user.uid,
      "favorites",
      String(movie.id)
    );

    const unsubscribe = onSnapshot(
      favoriteRef,
      (snapshot) => {
        setIsFavorite(snapshot.exists());
      },
      (error) => {
        console.error("Error checking favorite:", error);
      }
    );

    return () => unsubscribe();
  }, [user, movie.id]);

  async function handleFavorite() {
    if (!user || saving) return;

    const previousState = isFavorite;
    setIsFavorite(!previousState);
    setSaving(true);

    const favoriteRef = doc(
      db,
      "users",
      user.uid,
      "favorites",
      String(movie.id)
    );

    try {
      if (previousState) {
        await deleteDoc(favoriteRef);
      } else {
        await setDoc(favoriteRef, {
          ...movie,
          addedAt: serverTimestamp(),
        });
      }
    } catch (error) {
      console.error("Favorite error:", error);
      setIsFavorite(previousState);
    } finally {
      setSaving(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleFavorite}
      disabled={saving || loading || !user}
      aria-label={
        isFavorite ? "Remove favorite" : "Add favorite"
      }
      title={
        isFavorite ? "Remove from favorites" : "Add to favorites"
      }
      className="favorite-heart"
    >
      <Heart
        size={27}
        strokeWidth={2.5}
        className={
          isFavorite
            ? "fill-red-500 text-red-500"
            : "fill-transparent text-white"
        }
      />
    </button>
  );
}
