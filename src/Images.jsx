import React from "react";
import thar from './assets/thar.jpg'
import style from './Images.module.css'


const Images = () => {
  return (
    <div className={style.parent}>
        <h1>Hello Cars</h1>
        <img src="https://tse4.mm.bing.net/th/id/OIP.GFe24B8C5905hxzoDDzvTAHaE9?pid=Api&P=0&h=180" alt="" />

        <img src={thar} alt="" height={300} />
        <img src={thar} alt="" height={300} />

      
    </div>
  )
}

export default Images