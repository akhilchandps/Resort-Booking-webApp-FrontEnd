import React from 'react'
import Hero from '../components/Hero'
import ServicesSection from '../components/ServicesSection'
import GallerySection from '../components/GallerySection'
import Header from '../components/Header'
import Footer from '../components/Footer'

function Home() {
  return (
    <div>
      <Header/>
      <Hero/>
      <ServicesSection/>
      <GallerySection/>
      <Footer/>
    </div>
  )
}

export default Home
