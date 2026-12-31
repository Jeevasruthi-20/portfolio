import LoadingScreen from '@/components/ui/LoadingScreen';
import CustomCursor from '@/components/ui/CustomCursor';
import ScrollProgress from '@/components/ui/ScrollProgress';
import FloatingBlobs from '@/components/ui/FloatingBlobs';

import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Education from '@/components/sections/Education';
import Certifications from '@/components/sections/Certifications';
import Achievements from '@/components/sections/Achievements';
import GitHubStats from '@/components/sections/GitHubStats';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

function App() {
  return (
    <>
      {/* UI Primitives */}
      <LoadingScreen />
      <CustomCursor />
      <ScrollProgress />
      <FloatingBlobs />

      {/* Main Layout */}
      <Navbar />
      <main className="flex min-h-screen flex-col">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Achievements />
        <GitHubStats />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
