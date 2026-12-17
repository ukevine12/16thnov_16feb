
"use client";

import { useState } from "react";
import { Search, Bell } from "lucide-react";

interface HeaderProps {
  onSearch?: (query: string) => void;
}

function Header({ onSearch }: HeaderProps) {
  const [search, setSearch] = useState("");

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch?.(search);
  }

  return (
    <header className="header">

      {/* Search bar */}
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

      {/* Right side */}
      <div className="header-actions">

        <button className="notification-button" type="button">
          <Bell size={21} />
          <span className="notification-dot"></span>
        </button>

        <div className="profile">
          <div className="profile-avatar">K</div>

          <div className="profile-info">
            <span className="profile-name">Kevine</span>
            <span className="profile-role">Movie Lover</span>
          </div>
        </div>

      </div>

    </header>
  );
}

export default Header;
