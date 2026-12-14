
"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("home");

  const links = [
    { name: "Home", href: "#home", id: "home" },
    { name: "Services", href: "#services", id: "services" },
    { name: "About me", href: "#about", id: "about" },
    { name: "Portfolio", href: "#portfolio", id: "portfolio" },
    { name: "Contact me", href: "#contact", id: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      let current = "home";
      const position = window.scrollY + window.innerHeight * 0.4;

      links.forEach((link) => {
        const section = document.getElementById(link.id);

        if (section && section.offsetTop <= position) {
          current = link.id;
        }
      });

      setActiveLink(current);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="navbar">
      <a
        href="#home"
        className="logo"
        onClick={() => {
          setActiveLink("home");
          setMenuOpen(false);
        }}
      >
        LOGO
      </a>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        {links.map((link) => (
          <a
            key={link.id}
            href={link.href}
            className={activeLink === link.id ? "active-link" : ""}
            onClick={() => {
              setActiveLink(link.id);
              setMenuOpen(false);
            }}
          >
            {link.name}
          </a>
        ))}
      </div>

      <a
        href="#contact"
        className="nav-hire"
        onClick={() => {
          setActiveLink("contact");
          setMenuOpen(false);
        }}
      >
        Hire Me
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </nav>
  );
}
