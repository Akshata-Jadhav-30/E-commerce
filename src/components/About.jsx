import React from 'react'
import HeroSection from './HeroSection'

const About = () => {
   const data ={
    name:"About Ecommerce website"
  }
  return (
    <div>
      <HeroSection myData ={data} />
    </div>
  )
}

export default About