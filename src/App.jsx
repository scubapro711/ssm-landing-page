import './App.css'
import Hero from './components/Hero.jsx'
import WhyJoin from './components/WhyJoin.jsx'
import Story from './components/Story.jsx'
import VideoSection from './components/VideoSection.jsx'
import ProductInfo from './components/ProductInfo.jsx'
import AboutFounder from './components/AboutFounder.jsx'
import Participation from './components/Participation.jsx'
import Trust from './components/Trust.jsx'
import FinalCTA from './components/FinalCTA.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <Hero />
      
      {/* Why Join the Pilot */}
      <WhyJoin />
      
      {/* Story and Vision */}
      <Story />
      
      {/* Video Section */}
      <VideoSection />
      
      {/* Product Information */}
      <ProductInfo />
      
      {/* About the Founder */}
      <AboutFounder />
      
      {/* Participation and Next Steps */}
      <Participation />
      
      {/* Trust and Proof */}
      <Trust />
      
      {/* Final Call to Action */}
      <FinalCTA />
      
      {/* Scroll to Top Button */}
      <ScrollToTop />
    </div>
  )
}

export default App
