import React, { useEffect, useState } from 'react'

// const UseEffect = () => {
//     let[count,setCount]=useState(0)
//     useEffect(()=>{
//       let handleTimer =  setInterval(()=>{
//            setCount(count+1)
//         },2000)
          
//   return ()=>{
//       clearInterval(handleTimer)
//   }
//     }
//   ,[count])

//     return(
//     <div>
//         <h1>Hello timer !!!</h1>
//         <h1>{count}</h1>
//     </div>
//   )
// }

// export default UseEffect

// ***************************************************


// const UseEffect = () => {
//   let api="https://api.github.com/users"
//   // console.log(api);

//   let [user,setUser]=useState("")
//   useEffect(()=>{
//     async function getUsers() {
//     let data = await fetch(api)
//     let response = await data.json();
//     // console.log(data);
//     // console.log(response);
//     setUser(response)
//   }
//   getUsers()
//   },[user])

//   return (
//     <div>
//       <table border={2} cellPadding={10}>
//        {user && user?.map((ele, index)=>{
//        return <tr>
//           <td><h3>{index +1}</h3></td>
//           <td>{ele.login}</td>
//           <td>{ele.id}</td>
//           <td><img src={ele.avatar_url} alt="" height={100}/></td>
//           <td><a href="">{ele.repos_url}</a></td>
//        </tr>
//        //  <h1 key={ele.login}>{ele.login}</h1>
         
//         })}
//       </table>
//     </div>

    
//   )
// }

// export default UseEffect

// **************************************************************************************

//using axios React library 

import axios from 'axios'


const UseEffect = () => {
  let api="https://www.omdbapi.com/?i=tt3896198&apikey=1c12799f&s=titanic&page=1";
   async function getData(){
    let data = await axios.get(api)
    console.log(data);
    
   }
   getData()
  return (
    <div></div>
  )
}

export default UseEffect