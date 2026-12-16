
import Image from "next/image";
import {Instagram,Linkedin,Dribbble} from "lucide-brands";

export default function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <p className="intro">Hi I am</p>

        <h2>Kevine Umuhire</h2>

        <h1>Software Developer, React.js & 
          Data Analytics</h1>

        <div className="social-links">
          <a href="#" aria-label="Instagram">
            <Instagram />
          </a>

          <a href="#" aria-label="LinkedIn">
            <Linkedin />
          </a>

          <a href="#" aria-label="Dribbble">
            <Dribbble />
          </a>

          <a href="#" className="behance" aria-label="Behance">
            Bē
          </a>
        </div>

        <div className="hero-buttons">
          <a href="#Contact" className="primary-btn">
            Hire Me
          </a>

          <a
            href="/Umuhire_Kevine_CV.pdf"
            download
            className="secondary-btn"
          >
            Download CV
          </a>
        </div>
        
        <div className="hero-experiences">
          <div className="one">
            <h2>5+</h2>
            <p>Experiences</p>
          </div>
           <div className="one">
            <h2>6+</h2>
            <p>Project done</p>
          </div>
           <div className="one">
            <h2>6+</h2>
            <p>Happy Clients</p>
          </div>

        </div>

      </div>

      <div className="hero-image">
        <div className="image-circle"></div>

        <Image
          src="/keviphot.png"
          alt="Profile portrait"
          fill
          priority
          className="profile-image"
          sizes="(max-width: 768px) 80vw, 45vw"
        />
      </div>

    </section>
  );
}
