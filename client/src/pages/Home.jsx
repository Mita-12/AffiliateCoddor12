import React from 'react'
import Navbar from './Navbar'
import ProductCard from './ProductCard'
import Footer from './Footer'
import HeroSection from './HeroSection'
import HeroSection2 from './HeroSection2'
import HeroSection3 from './HeroSection3'
import HomeAuction from './HomeAuction'
import QuickSearches from './QuickSearches'
import Demo from './Demo'
import HeroSectionNew from './HeroSectionNew'
import TemplateFeatures from './TemplateFeature'
import Buttombar from './Buttombar'

const Home = () => {
  return (
    <div>
      <Navbar/>
      {/* <HeroSection /> */}
      <HeroSectionNew />
      <ProductCard /> 
      <HeroSection2/>
      <HeroSection3 />
      <TemplateFeatures />
       <QuickSearches />
      <Demo />
      <HomeAuction />
    
     <Footer />
     
    </div>
  )
}

export default Home
