
import React from 'react'
//Props handling with various datatypes such as string, number ,boolean , array , object, and function.
import style from './Propcard.module.css'

//Destructured the prop property inside child component.
const Propcard = ({Name,favNum,isMarried,hobbies,address}) => {
    
  //Providing the style for one card which wee can use multiple times in parent component.
  return (
    <div className={style.card}>
      {/* Passing an string ass prop */}
         <h1>Name :{Name}</h1>
         {/* passing an number as prop. */}
         <h2>Fav Number:{favNum}</h2>
         {/* passing boolean datatype as prop. */}
         <h2>Marital Status:{isMarried}</h2>
         {/* passing array as prop and iterating with map method. */}
         <h3>Hobbies :</h3>
         <ul>
            {hobbies?.map((ele)=>{
                 return <li>
                    {ele}
                 </li>
            })}
         </ul>
           {/* passing object as prop */}
          <h3>
            {/* passing function ass prop. */}
            Address : {address?.place},
                     {address?.area}
          </h3>
    </div>
  )
}

export default Propcard