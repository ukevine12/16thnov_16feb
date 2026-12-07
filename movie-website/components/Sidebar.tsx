
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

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
  { name: "Home", icon: Home, href: "/home" },
  { name: "Explore", icon: Compass, href: "#recommendations" },
  { name: "Genres", icon: Layers, href: "#recommendations" },
  { name: "Favourites", icon: Bookmark, href: "/favorites" },
];

const libraryLinks = [
  { name: "Continue Watching", icon: Play, href: "#continue-watching" },
  { name: "Recently Added", icon: Clock, href: "#recommendations" },
  { name: "My Collections", icon: Folder, href: "#recommendations" },
  { name: "Downloads", icon: Download, href: "#recommendations" },
];

function Sidebar() {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    try {
      setLoggingOut(true);

      // Sign out the current Firebase user
      await signOut(auth);

      // Redirect to login page
      router.replace("/login");
    } catch (error) {
      console.error("Logout error:", error);
      setLoggingOut(false);
    }
  }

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
        <button
          className="nav-link logout-button"
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
        >
          <LogOut size={18} />
          <span>{loggingOut ? "Logging out..." : "Logout"}</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
