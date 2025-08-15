import React from 'react'
import style from './Propcard.module.css'

const UsefullProp = ({children}) => {
  return (
    <div>
      <section className={style.card}>
           {children}
      </section>

    </div>
  )
}

export default UsefullProp