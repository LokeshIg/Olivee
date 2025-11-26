import React,{useEffect, useState} from 'react'
import './Banner.css';

const banners=[
    "images/app1.png",
    "images/app2.png",
    "images/app3.png",
    "images/app4.png",
    "images/app5.png",
    "images/app6.png",
    "images/app7.png",
    
 

   
]
function Banner() {
    const[currentIndex,setCurrentIndex]=useState(0);
    
    useEffect(()=>{
        const interval=setInterval(()=>{
            setCurrentIndex((prev)=> prev===banners.length-1 ? 0 : prev+1)
        },3000);
        return()=>clearInterval(interval);
    },[])

    const goPrev=()=>{
        setCurrentIndex(currentIndex===0 ? banners.length-1 : currentIndex-1);
    }
    const goNext=()=>{
        setCurrentIndex(currentIndex===banners.length-1 ? 0 : currentIndex+1);
    }

    const goSlide=(index)=>{
        setCurrentIndex(index);
    }   


    return (
  <div className='slider'>
      <img src={banners[currentIndex]} alt={`slide ${currentIndex}`} className='slider-image' />
      <button className='slider-button prev' onClick={goPrev}>&lt;</button>
      <button className='slider-button next' onClick={goNext}>&gt;</button>

      <div className='dots '>
        {banners.map((_,index)=>(
            <span key={index} className={`dot ${index===currentIndex ? 'active' : ''}`} onClick={()=>goSlide(index)}></span>
        ))}

      </div>
  </div>
  )
}

export default Banner
