import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Classes from './components/Classes';
import Benefits from './components/Benefits';
import Admission from './components/Admission';
import Events from './components/Events';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-cream font-sans text-charcoal selection:bg-sage selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Classes />
        <Benefits />
        <Admission />
        <Events />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
