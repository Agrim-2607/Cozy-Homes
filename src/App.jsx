import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import { HeroSection, AboutSection, ServicesSection } from './components/Sections';
import Process from './components/Process';
import Showcase from './components/Showcase';
import FAQ from './components/FAQ';
import Blog from './components/Blog';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
  };

  return (
    <>
      <CustomCursor />
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <Showcase />
        <Process />
        <FAQ />
        <Blog />
      </main>
      <Footer />
    </>
  );
}

export default App;
