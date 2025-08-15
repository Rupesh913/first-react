import React from 'react'
import WrapStyle from './Wrapper.module.css'
const Wrapper = ({HeroImage,HeroContent}) => {
  return (
    <div>
        <section className={WrapStyle.parent}>
                     <img src={HeroImage} alt="" height={550} width="100%" />
                        <h1>{HeroContent}</h1>
        </section>
      
    </div>
  )
}

export default Wrapper