// import React from 'react'

// const ConditinalRendering = () => {
//     let iceCream ="Chocalate"
//     if(iceCream == "Butter Scotch")
//   return (
//     <div>
//        <h1>Icecream ={iceCream}</h1>
//        <img src="https://tse4.mm.bing.net/th/id/OIP.3Uoroez-JGH1L0Wb6NN2owHaHa?pid=Api&P=0&h=180" alt=""  height={280}/>
//     </div>
//   )
//   else if(iceCream =="Butter Scotch")
//   return (
//     <div>
//        <h1>Icecream ={iceCream}</h1>
//        <img src="https://tse1.mm.bing.net/th/id/OIP.fg_GsAGWQONFAMeeDyEFfQHaF5?pid=Api&P=0&h=180" alt=""  height={280}/>
//     </div>
//   )

//   return (
//     <div>
//        <h1>Icecream ={iceCream}</h1>
//        <img src="https://tse4.mm.bing.net/th/id/OIP.3Uoroez-JGH1L0Wb6NN2owHaHa?pid=Api&P=0&h=180" alt=""  height={280}/>
//     </div>
//   )
// }




// export default ConditinalRendering

///***************************************** */


import React, { useState } from 'react'

const ConditinalRendering = () => {
     let iceCream="ButterScotch"
     let[food,setFood]=useState("Idly")

  return (
    <div>
       {/* <h1>{!iceCream ? "Good iceCream" : "Bad iceCream"}</h1>

       <h1>{food =="Idly" ? "Healthy Food" : "Junk Food"}</h1> */}


       <section>
           {food !=="" ? <h1>{food}</h1> : "Choose food"} <br />
       </section>

       <button onClick={()=>{setFood("Puran Poli")}}>Puran Poli</button><br />
       <button onClick={()=>{setFood("Pani Puri")}}>Pani Puri</button><br />
       <button onClick={()=>{setFood("Jalebi")}}>Jalebi</button><br />
       <button onClick={()=>{setFood("Chicken")}}>chicken</button>

       <br /><br />
           
        

    </div>
  )
}

export default ConditinalRendering


