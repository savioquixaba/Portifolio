import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Authority from "./components/Authority";
import Projects from "./components/Projects";
import Services from "./components/Services";
import About from "./components/About";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Authority />
        <Projects />
        <Services />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

export default App;
