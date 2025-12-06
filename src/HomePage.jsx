import React from 'react'
import HeroSection from './components/HeroSection'
import FooterSection from './components/FooterSection'
import FeatureProducts from './components/FeatureProducts'

const HomePage = () => {
      const data={
    name:"Ecommerce website"
  }
  return (
    <div>
        <HeroSection myData ={data} />
        <FeatureProducts />
       
    </div>
  )
}

export default HomePage