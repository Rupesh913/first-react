import React, { useState } from 'react'
import { ProjectData } from './ProjectData.js'
import navStyle from './Project1.module.css'
import Home from './Home.jsx'
import About from './About.jsx'
import Contact from './Contact.jsx'
import Services from './Services.jsx'
// import Wrapper from './Wrapper.jsx'

const ProjectDetail = () => {
  let [pages,setPages]=useState("home");
let handlePages =(ele)=>{
  setPages(ele.stateValue)
}
  return (
    <div>
      <ul className={navStyle.navparent}>
        {ProjectData?.map((ele)=>{
            return <li onClick={()=>{handlePages(ele)}} key={ele.navtext}>{ele.navtext}</li>
        })}
      </ul>
          {/* <Home/>
          <About/>
          <Services/>
          <Contact/> */}
         {pages =="home"? <Home/> :null}
         {pages =="about"? <About/> :null}
         {pages =="services"? <Services/> :null}
         {pages =="contact"? <Contact /> :null}

    </div>
  )
}

export default ProjectDetail