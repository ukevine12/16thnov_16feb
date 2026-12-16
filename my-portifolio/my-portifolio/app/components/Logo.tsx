
"use client";

import {Instagram,Linkedin,Dribbble} from "lucide-brands";
import {Mail,Phone} from "lucide-react";

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "About me", href: "#about" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Contact me", href: "#contact" },
];

export default function Logo() {
  return (
    <footer className="footer">

      {/* LOGO */}
      <a href="#home" className="footer-logo">
        LOGO
      </a>

      {/* NAVIGATION */}
      <nav className="footer-nav">
        {footerLinks.map((link) => (
          <a key={link.name} href={link.href}>
            {link.name}
          </a>
        ))}
      </nav>

      {/* SOCIAL MEDIA */}
      <div className="footer-socials">
        <a
          href={process.env.NEXT_PUBLIC_INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <Instagram />
        </a>

        <a
          href={process.env.NEXT_PUBLIC_LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <Linkedin />
        </a>

      </div>

      {/* CONTACT INFORMATION */}
      <div className="footer-contact">

          <Mail />
          <span>vynah12@gmail.com</span>
     
          <Phone />
          <span>+250 798 8432 255</span>
       

      </div>

      {/* DIVIDER */}
      <div className="footer-divider"></div>

      {/* COPYRIGHT */}
      <p className="footer-credit">
        Designed and Developed by <span>U.K VYNAH</span>
      </p>

      <p className="footer-copyright">
        © 2026 DEC Kevine Umuhire. All rights reserved.
      </p>

    </footer>
  );
}
