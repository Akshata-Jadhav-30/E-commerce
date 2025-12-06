import React from 'react'
import img1 from "../assets/Hero.png"
import "../style/HeroSection.scss"
const HeroSection = ({myData}) => {
  return (
   
     <div className='d-flex hero-section-row'>
        <div className='d-flex flex-column  justify-content-center mainpage-heading'>
            <h1>{myData.name}</h1>
            <p>Welcome to our online store – your one-stop destination for the latest trends and timeless classics. Discover a wide range of products, from stylish fashion and accessories to gadgets, home essentials, and more</p>
        </div>
        <div className='d-flex justify-content-center'>
            <img src={img1} className='heroSection-img'></img>
        </div>
    </div>
  )
}

export default HeroSection