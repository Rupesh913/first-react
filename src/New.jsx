import React from "react";
import style from './New.module.css'

const New =() =>{
    let Name ="Rupesh"
    let Id = 123
    let Place ="Pune"
    return(
        <div className={style.card}>
            <h2>Students Details</h2>
            <h1>StdName: {Name}</h1>
            <h1>StdID : {Id}</h1>
            <h1>StdPlace : {Place}</h1>
        </div>
    )
}

export default New