// import React, { useState } from 'react'

// const Controlled = () => {
//     // let [user,setUser]=useState("")
//     // let [password,setPassword]=useState("")
//     // let [email,setEmail]=useState("")
    
//     // let handleSubmit=(event)=>{
//     //        event.preventDefault()
//     //        console.log(user);
//     //        console.log(password);
//     //        console.log(email);  
//     //    } 
    
//     // ****************************************

//     let[formData,setFormData] = useState({
//         fullname:"",
//         contact:"",
//         email:""
//     })
//     let {fullname,contact,email}=formData
//   return (
//     <div>
//        {/* <form action="" onSubmit={handleSubmit}>
//          <input type="text" value={user} onChange={(event)=>{setUser(event.target.value)}} /> <br />
//          <input type="password" value={password} onChange={(event)=>{setPassword(event.target.value)}} /> <br />
//          <input type="email" value={email} onChange={(event)=>{setEmail(event.target.value)}} /> <br />
         
//          <button>Submit</button>
//        </form> */}

//        {/* ******************************** */}

//        {/* <form action="">
//            <input type="text" placeholder='Fullname' value={fullname}/>
//            <input type="text" placeholder='Contact' value={contact}/>
//            <input type="text" placeholder='Email' value={email}/>
//              <button>Submit</button>
//        </form> */}

//        {/* ****************************************** */}

//          <div>
//            <select name="SelectdState" onChange={handleChange}>
//              {stateList.map((ele)=>{
//               return <option key={ele.stateName} value={ele.stateVal}>{ele.stateName}</option>
//              })}
//            </select>
//          </div>
//          <button>SUBMIT</button>
//     </div>
//   )

// }
// export default Controlled



// ******************************************************************************************************************


 import React, { useState } from 'react'
 import style from './Controlled.module.css'

//  const Controlled = () => {
//       let [user,setUser]=useState("")
//       let [Password,setPassword]=useState("")
//       let [email,setemail]=useState("")
//     // let handleChange= (event)=>{
//     //     event.preventDefault()
//     //     console.log ( event.target.value );
//     //     setUser(event.target.value)
//     //     setPassword(event.target.value)
//     //     setemail(event.target.value)
//     // }
//     // let Submit =(event)=>{
//     //     ele.preventDefault()   
//     //     console.log("submit data",user);
//     //     console.log("submit data",Password);
//     //     console.log("submit data",email);
//     // }



//     let[formdata,setFormdata]=useState({
//         fullname:"",
//         contact:"",
//         email:"",
//         gender:"",
//         place:"",
//         States:"",
//     })

//     let {fullname,contact,email,place} =formdata

//     let handlechange =(event)=>{setFormdata ({
//       [event.target.name]: event.target.value
      
//     }) 
//     console.log(formdata);
//     }
//      let handleSubmit =(event)=>{
//       event.preventDefault()
//       console.log(formdata);
      
//      }


// ***************************************************************************************************************
 const Controlled = () => {
   const [formdata, setFormdata] = useState({
     fullname: "",
     contact: "",
     email: "",
     gender: "",
     place: "",
     States: "",
   });

   const handlechange = (event) => {
     setFormdata({
       ...formdata,
       [event.target.name]: event.target.value,
     });
   };

   const States = [
       { statesname: "------- Select State", statesvalue: "-" },
       { statesname: "Andhra Pradesh", statesvalue: "AP" },
       { statesname: "Arunachal Pradesh", statesvalue: "AR" },
       { statesname: "Assam", statesvalue: "AS" },
       { statesname: "Bihar", statesvalue: "BR" },
       { statesname: "Chhattisgarh", statesvalue: "CG" },
       { statesname: "Goa", statesvalue: "GA" },
       { statesname: "Gujarat", statesvalue: "GJ" },
       { statesname: "Haryana", statesvalue: "HR" },
       { statesname: "Himachal Pradesh", statesvalue: "HP" },
       { statesname: "Jharkhand", statesvalue: "JH" },
       { statesname: "Karnataka", statesvalue: "KA" },
       { statesname: "Kerala", statesvalue: "KL" },
       { statesname: "Madhya Pradesh", statesvalue: "MP" },
       { statesname: "Maharashtra", statesvalue: "MH" },
       { statesname: "Manipur", statesvalue: "MN" },
       { statesname: "Meghalaya", statesvalue: "ML" },
       { statesname: "Mizoram", statesvalue: "MZ" },
       { statesname: "Nagaland", statesvalue: "NL" },
       { statesname: "Odisha", statesvalue: "OD" },
       { statesname: "Punjab", statesvalue: "PB" },
       { statesname: "Rajasthan", statesvalue: "RJ" },
       { statesname: "Sikkim", statesvalue: "SK" },
       { statesname: "Tamil Nadu", statesvalue: "TN" },
       { statesname: "Telangana", statesvalue: "TG" },
       { statesname: "Tripura", statesvalue: "TR" },
       { statesname: "Uttar Pradesh", statesvalue: "UP" },
       { statesname: "Uttarakhand", statesvalue: "UK" },
       { statesname: "West Bengal", statesvalue: "WB" },
     ];
 
     return (
      //  <form onSubmit={handleSubmit} className={style.form}>
      //    <h1>Registration Form</h1>
      //    <input
      //      type="text"
      //      placeholder="username"
      //      name="fullname"
      //      onChange={handlechange}
      //      value={fullname}
      //    />
      //    <input
      //      type="tel"
      //      placeholder="Contact"
      //      name="contact"
      //      onChange={handlechange}
      //      value={contact}
      //    />
      //    <input
      //      type="email"
      //      placeholder="email"
      //      name="email"
      //      onChange={handlechange}
      //      value={email}
      //    />
      //    <div onChange={handlechange}>
      //      <input type="radio" name="gender" value="male" />Male
      //      <input type="radio" name="gender" value="female" />Female
      //      <input type="radio" name="gender" value="others" />Others
      //    </div>
         <div className={style.drop}>
           <select onChange={handlechange} name="States" value={formdata.States}>
             {States.map((ele) => {
               return (
                 <option key={ele.statesname} value={ele.statesvalue}>
                   {ele.statesname}
                 </option>
               );
             })}
           </select>
         
         <button>Submit</button>
       </div>
            )
   }
   
   export default Controlled