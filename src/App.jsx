{/*import React from 'react';
import Prop from './Prop';

//importing child component inside parent component
import Propcard from './Components/Propcard';
// import './Components.jsx';
// import Components from './Components.jsx';
// import New from './New.jsx';
// import New2 from './New2.jsx';
// import Images from './Images.jsx';
// import List from './List.jsx';



function App() {

  // Declaring function to print msg in propcard.
  let printMsg= ()=>{
    return "She is trainer"
  }
  return (
    <div >
      {/* <Components/> */}
      {/* <New/>
      <New2/> */}
      {/* <Images/> */}
      {/* <List/> */}
      {/* <Prop text="Rupesh"/>
      <Prop text="Rohit"/>
      <Prop text="Akshay"/>
      <Prop text="Harsh"/> */}
      
      {/* Calling the propcard and passing each and every prop with respective datatype. */}

    {/*}  <Propcard 
      Name="Rohit Sir" 
      favNum={124} 
      isMarried={false ? "Married" :"Unmarried"} 
      hobbies={["Flexing","Reading","Funny"]}
      address={{place:"Pune" ,area:"Qspiders"}}
      msg ={printMsg()}/>
       
      <Propcard 
      Name="Collin Sir" favNum={143} 
      isMarried={true ? "Married" :"Unmarried" }
      hobbies={["Photography","Writing"]} 
      address={{place:"Pune",area:"Qspiders"}}/>

      <Propcard 
      Name="Sejal Mam" 
      favNum={100} 
      isMarried={false ? "Married" :"Unmarried"} 
      hobbies={["Coding","Shopping"]} 
      address={{place:"Pune",area:"Qspiders"}}/>

      <Propcard 
      Name="Harsha Sir" 
      favNum={10} 
      isMarried={false ? "Married" :"Unmarried"} 
      hobbies={["Coding","Riding"]} 
      address={{place:"Pune",area:"Qspiders"}}/>

      <Propcard 
      Name="Pradeep Sir" 
      favNum={111} 
      isMarried={false ? "Married" :"Unmarried"} 
      hobbies={["Trekking","Walking"]} 
      address={{place:"Pune",area:"Qspiders"}}/>

      <Propcard 
      Name="Avinash Sir" 
      favNum={101} 
      isMarried={false ? "Married" :"Unmarried"} 
      hobbies={["Eating","Cycling"]} 
      address={{place:"Pune",area:"Qspiders"}}/>

      <Propcard 
      Name="Abhishek Sir" 
      favNum={99} 
      isMarried={true ? "Married" :"Unmarried"} 
      hobbies={["Meditation","Gardening"]} 
      address={{place:"Pune",area:"Qspiders"}}/>

      <Propcard 
      Name="Mehek Mam" 
      favNum={97} 
      isMarried={false ? "Married" :"Unmarried"} 
      hobbies={["Cooking","Gardening"]} 
      address={{place:"Pune",area:"Qspiders"}}/>

      <Propcard 
      Name="Vijay Sir" 
      favNum={90} 
      isMarried={true ? "Married" :"Unmarried"} 
      hobbies={["Running","Travelling"]} 
      address={{place:"Pune",area:"Qspiders"}}/>

      <Propcard 
      Name="Pranav Suryavanshi" 
      favNum={65} 
      isMarried={false ? "Married" :"Unmarried"} 
      hobbies={["Cricket","Songs"]} 
      address={{place:"Vita",area:"Suryanagar"}}/>

      <Propcard 
      Name="Akshay Bandgar" 
      favNum={66} 
      isMarried={false ? "Married" :"Unmarried"} 
      hobbies={["Cricket","Kho-Kho"]} 
      address={{place:"Mahuli",area:"Vita"}}/>

      <Propcard 
      Name="Rupesh Nikam" 
      favNum={10} 
      isMarried={false ? "Married" :"Unmarried"} 
      hobbies={["Cricket","Kho-Kho","Songs"]} 
      address={{place:"Tasgaon",area:"Visapur"}}/>

    </div>
  )
}


export default App;*/}


import React from 'react'
import UsefullParent from './Components/UsefullParent'
import States from './Components/States';
import State from './Components/State';
import Usercard from './Components/Usercard.jsx';
import ConditinalRendering from './Components/ConditinalRendering';
import Shortcir from './Components/Shortcir.jsx';
// import Card from './Components/Card.jsx';

import ProjectDetail from './Project/ProjectDetail.jsx'
import { UseRef } from './UseRef.jsx';
import UseRefBox from './Components/UseRefBox.jsx';
import Controlled from './Components/Controlled.jsx';
import Checkbox from './Components/Checkbox.jsx';
import UseEffect from './Components/UseEffect.jsx';
import Counter from './Components/Counter.jsx';
import Counter2 from './Components/Counter2.jsx';
import Counter3 from './Components/Counter3.jsx';
import Memo from './Memo.jsx';

const App = () => {
  return (
    <div>
          
           {/* <UsefullParent/> */}
             {/* <State/> */}
             {/* <States/> */}
             {/* <Usercard/> */}
             {/* <ConditinalRendering/> */}

             {/* <Shortcir/> */}
             {/* <Card/> */}

             {/* <ProjectDetail/> */}
             {/* <UseRef/> */}
             {/* <UseRefBox/> */}
             {/* <Controlled/> */}
             {/* <Checkbox/> */}
             {/* <UseEffect/> */}
             {/* <Counter/>
             <Counter2/>
             <Counter3/> */}
             <Memo/>

    </div>
  )
}

export default App;