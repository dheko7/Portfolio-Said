import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

function App() {
  return (
    <>
      <CustomCursor />
      <div className="min-h-screen bg-white">
        <Hero />
        <About />
        <Portfolio />
        <Process />
        <Services />
        <Contact />
        <Footer />
      </div>
    </>
  );
}

export default App;
