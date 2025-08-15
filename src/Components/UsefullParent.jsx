import React from 'react'
import style from '../Components/Propcard.module.css'
import UsefullProp from './UsefullProp'
import thar from '../assets/thar.jpg'
import { carDesc1 } from './Data'

const UsefullParent = () => {
  return (
    <div>
         <UsefullProp>
             <img className={style.img} src={thar} alt="" />
             <h4>{carDesc1}</h4>
         </UsefullProp>

         <UsefullProp>
             <img className={style.img} src={thar} alt="" />
             <h4>{carDesc1}</h4>
         </UsefullProp>
    </div>
  )
}

export default UsefullParent
