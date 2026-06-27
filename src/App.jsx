import { BrowserRouter as Router } from 'react-router-dom'
import Navbar from './components/Navbar'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Certificates from './sections/Certificates'
import Contact from './sections/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <Router>
      <div className="relative min-h-screen bg-dark-blue">
        <CustomCursor />
        <ScrollProgress />
        <Navbar />

        <main className="pt-20">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Certificates />
          <Contact />
        </main>

        <Footer />
      </div>
    </Router>
  )
}

export default App
