import React from 'react'
import './HeroBanner.css'


function HeroBanner({title,subtitle,backgroundImage,ctrlText,ctrlLink}) {
  return (
    <div className='hero-banner' style={{ backgroundImage: `url(${backgroundImage})` }}>
      <div className='hero-overlay'>
        <div className='hero-content'>
            <h1>{title}</h1>
            <p>{subtitle}</p>
            {ctrlText && ctrlLink && (
              <a href={ctrlLink} className='hero-button'>{ctrlText}</a>
            )}

        </div>

      </div>
    </div>
  )
}

export default HeroBanner
