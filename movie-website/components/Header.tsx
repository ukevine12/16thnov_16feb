"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { Search, Bell } from "lucide-react";

interface HeaderProps {
  onSearch?: (query: string) => void;
}

function getUserDisplayInfo(user: User | null) {
  if (!user) {
    return { name: "Guest", initials: "G" };
  }

  // Use displayName if available, otherwise fall back to the part before '@' in email
  const rawName =
    user.displayName?.trim() ||
    (user.email ? user.email.split("@")[0] : "User");

  const parts = rawName.split(/[\s._-]+/).filter(Boolean);

  // Build abbreviation: e.g. "Umuhire Kevine" -> "UK", "Kevine" -> "K"
  const initials =
    parts.length >= 2
      ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
      : rawName.slice(0, 1).toUpperCase();

  // Capitalize first letter of each word for clean display
  const formattedName = parts
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

  return { name: formattedName, initials };
}

export default function Header({ onSearch }: HeaderProps) {
  const [search, setSearch] = useState("");
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const query = search.trim();

    if (!query) return;

    onSearch?.(query);
  }

  const { name, initials } = getUserDisplayInfo(user);

  return (
    <header className="header">
      <form className="search-container" onSubmit={handleSearch}>
        <Search size={20} />

        <input
          type="text"
          placeholder="Search movies, series..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      <div className="header-actions">
        <button className="notification-button" type="button">
          <Bell size={21} />
          <span className="notification-dot"></span>
        </button>

        <div className="profile">
          <div className="profile-avatar">{initials}</div>

          <div className="profile-info">
            <span className="profile-name">{name}</span>
            <span className="profile-role">Movie Lover</span>
          </div>
        </div>
      </div>
    </header>
  );
}