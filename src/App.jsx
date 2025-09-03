import { useState } from 'react'
import './App.css'
import HeroSection from './components/HeroSection'
import FeaturedSections from './components/FeaturedSections'
import RecommendedSection from './components/RecommendedSection'
import AboutSection from './components/AboutSection'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <HeroSection />
      <FeaturedSections />
      <RecommendedSection />
      <AboutSection />
      <Footer />
    </>
  )
}

export default App
