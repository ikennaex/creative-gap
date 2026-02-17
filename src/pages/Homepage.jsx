import React from 'react'
import HeroSection from '../components/HeroSection'
import AgitationSection from '../components/AgitationSection'
import CTASection from '../components/CTASection'
import Navbar from '../components/Navbar'

const Homepage = () => {
  return (
    <div>
        <Navbar />
      <HeroSection />
      <AgitationSection />
      <CTASection />
    </div>
  )
}

export default Homepage
