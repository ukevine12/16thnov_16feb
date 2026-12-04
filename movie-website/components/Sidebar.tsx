
"use client";

import Link from "next/link";

import {
  Home,
  Compass,
  Layers,
  Bookmark,
  Play,
  Clock,
  Folder,
  Download,
  Settings,
  LogOut,
  Clapperboard,
} from "lucide-react";

const mainLinks = [
  { name: "Home", icon: Home, href: "#trending" },
  { name: "Explore", icon: Compass, href: "#recommendations" },
  { name: "Genres", icon: Layers, href: "#recommendations" },
  { name: "Favourites", icon: Bookmark, href: "#recommendations" },
];

const libraryLinks = [
  { name: "Continue Watching", icon: Play, href: "#continue-watching" },
  { name: "Recently Added", icon: Clock, href: "#recommendations" },
  { name: "My Collections", icon: Folder, href: "#recommendations" },
  { name: "Downloads", icon: Download, href: "#recommendations" },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <Clapperboard size={25} />
        <span>Drameeo</span>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-group">
          {mainLinks.map((link) => {
            const Icon = link.icon;

            return (
              <Link
                href={link.href}
                className="nav-link"
                key={link.name}
              >
                <Icon size={18} />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </div>

        <div className="nav-group">
          {libraryLinks.map((link) => {
            const Icon = link.icon;

            return (
              <Link
                href={link.href}
                className="nav-link"
                key={link.name}
              >
                <Icon size={18} />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </div>

        <div className="nav-group">
          <Link href="#settings" className="nav-link">
            <Settings size={18} />
            <span>Settings</span>
          </Link>
        </div>
      </nav>

      <div className="sidebar-bottom">
        <button className="nav-link logout-button" type="button">
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
