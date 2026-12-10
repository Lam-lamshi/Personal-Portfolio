import Navbar from './assets/Components/Navbar.jsx'
import Hero from './assets/Components/Hero.jsx'
import Counter from './assets/Components/Counter.jsx'
import Projects from './assets/Components/Projects.jsx'
import Colaboration from './assets/Components/Colaboration.jsx'
import Skills from './assets/Components/Skills.jsx'
import Footer from './assets/Components/Footer.jsx'
import Splash from './assets/Components/Splash.jsx'
import { useState, useEffect } from 'react';
function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);
  if (loading) {
    return <Splash />;
  }
  return (
    <>
      <Navbar />  
      <main id="home">
      <Hero />
      <Counter />
      <Projects />
        <Skills />
      <Colaboration />
      </main>
      <Footer />
    </>
  )
}

export default App
