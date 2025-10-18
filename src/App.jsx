import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import AdvancedFeatures from './components/Features'
import CallToAction from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div>
      <Header />
      <Hero />
      <About />
      <Pricing />
      <Testimonials />
      <AdvancedFeatures />
      <CallToAction />
      <Footer />
    </div>
  )
}
