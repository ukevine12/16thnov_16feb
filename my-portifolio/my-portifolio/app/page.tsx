
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/.Services";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Logo from "./components/Logo";

export default function Home() {
  return (
    <main>
      <Navbar />

      <Hero />

      <Services />

      <About />

      <Portfolio />
      
      <Contact />

      <Logo />

    </main>
  );
}
