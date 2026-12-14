
"use client";

import { useState } from "react";
import Image from "next/image";

type Project = {
  id: number;
  name: string;
  category: string;
  image: string;
};

const categories = [
  "All",
  "Website Design",
  "App Mobile Design",
  "App Desktop",
  "Branding",
];

const projects: Project[] = [
  {
    id: 1,
    name: "Zahua Website",
    category: "Website Design",
    image: "/projects/project1.jpg",
  },
  {
    id: 2,
    name: "Black Portfolio",
    category: "App Mobile Design",
    image: "/projects/project2.jpg",
  },
  {
    id: 3,
    name: "Creative Studio",
    category: "App Desktop",
    image: "/projects/project3.jpg",
  },
  {
    id: 4,
    name: "Mobile Portfolio",
    category: "App Mobile Design",
    image: "/projects/project2.jpg",
  },
  {
    id: 5,
    name: "Zahua Creative",
    category: "Website Design",
    image: "/projects/project1.jpg",
  },
  {
    id: 6,
    name: "Studio Dashboard",
    category: "App Desktop",
    image: "/projects/project3.jpg",
  },
  {
    id: 7,
    name: "Brand Identity",
    category: "Branding",
    image: "/projects/project1.jpg",
  },
  {
    id: 8,
    name: "Digital Agency",
    category: "Website Design",
    image: "/projects/project3.jpg",
  },
  {
    id: 9,
    name: "Creative App",
    category: "App Mobile Design",
    image: "/projects/project2.jpg",
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section className="portfolio-section" id="portfolio">

      <div className="portfolio-heading">
        <h2>Portfolio</h2>
      </div>

      {/* CATEGORY FILTERS */}

      <div className="portfolio-filters">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={
              activeCategory === category
                ? "filter-btn active"
                : "filter-btn"
            }
          >
            {category}
          </button>
        ))}
      </div>

      {/* PROJECT GALLERY */}

      <div className="portfolio-grid">

        {filteredProjects.map((project) => (
          <div className="portfolio-card" key={project.id}>

            <div className="portfolio-image">

              <Image
                src={project.image}
                alt={project.name}
                fill
                sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                className="project-img"
              />

            </div>

            <div className="portfolio-info">

              <h3>{project.name}</h3>

              <span>{project.category}</span>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}
