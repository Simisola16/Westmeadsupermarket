import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import BackToTop from './components/BackToTop'
import WhatsAppButton from './components/WhatsAppButton'
import Hero from './sections/Hero'
import About from './sections/About'
import Features from './sections/Features'
import Branches from './sections/Branches'
import Gallery from './sections/Gallery'
import Testimonials from './sections/Testimonials'
import Footer from './sections/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Features />
        <Branches />
        <Gallery />
        <Testimonials />
      </main>
      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </div>
  )
}

export default App
