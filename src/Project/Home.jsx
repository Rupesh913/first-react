import React from 'react'
import Wrapper from './Wrapper.JSX'
import flower1 from '../assets/flower1.jpeg'

const Home = () => {
  return (
    <div>
      <section>
        <Wrapper HeroImage={flower1} HeroContent="WelCome To Home Page"/>
      </section>
    </div>
  )
}

export default Home