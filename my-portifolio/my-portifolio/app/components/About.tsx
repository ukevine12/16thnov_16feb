
import Image from "next/image";
import { Download } from "lucide-react";

const skills = [
  { name: "SQL", percentage: 80, symbol: "SQL" },
  { name: "PHP", percentage: 50, symbol: "PHP" },
  { name: "Big Data", percentage: 85, symbol: "BD" },
  { name: "Python", percentage: 80, symbol: "PY" },
  { name: "Java", percentage: 70, symbol: "JV" },
  {name: "C programming", percentage: 100, symbol: "C" },
  {name: "Figma", percentage: 70, symbol: "F" },
];

export default function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-container">

        <div className="section-heading">
          <h2>About Me</h2>
          <p>
            User Interface And User Experience And Also Video Editing
          </p>
        </div>

        <div className="about-content">

          <div className="about-image">
            <Image
              src="/keviphot.png"
              alt="My profile"
              fill
              className="about-profile"
              sizes="(max-width: 768px) 80vw, 40vw"
            />
          </div>

          <div className="about-description">
            <p>
              A software engineer, the modern-day architect of
              digital realms, navigates the ethereal landscapes
              of code, sculpting intangible structures that
              shape our technological world. With fingers poised
              over keyboards like virtuoso pianists, they compose
              symphonies of logic, their minds a labyrinth of
              algorithms and solutions.

              Their canvas is a screen, a vast expanse where
              lines of code dance in intricate patterns, weaving
              the fabric of programs and applications. Each
              keystroke is a brushstroke, crafting intricate
              architectures and breathing life into innovative
              designs.

              In this digital atelier, they don the mantle of
              problem solvers, confronting bugs and glitches
              like valiant knights in an ever-evolving quest
              for perfection.
            </p>

            <a href="/Umuhire_Kevine_CV.pdf" download className="about-download">
              <Download size={14} />
              Download CV
            </a>
          </div>

        </div>

        <div className="skills-container">
          {skills.map((skill) => (
            <div className="skill" key={skill.name}>

              <div
                className="skill-circle"
                style={{
                  background: `conic-gradient(#ff6900 ${skill.percentage}%, #353535 ${skill.percentage}%)`,
                }}
              >
                <div className="skill-inner">
                  <span>{skill.symbol}</span>
                </div>
              </div>

              <h3>{skill.percentage}%</h3>

              <p>{skill.name}</p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
