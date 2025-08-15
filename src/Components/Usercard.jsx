import React from 'react'
import { useState } from 'react';
import style from './Usercard.module.css'

const Usercard = () => {
    let bikeData={
      1 : {Name :"Kawasaki H2R",picture :"https://tse4.mm.bing.net/th/id/OIP.eCi0grl_bwRzJKwx5_SIcgHaFL?pid=Api&P=0&h=180"},
      2 : {Name :"Ducati P V4",picture :"https://tse2.mm.bing.net/th/id/OIP.sQtZDhmVKyiMEnMXN112KQHaE8?pid=Api&P=0&h=180"},
      3 : {Name :"Yamaha FS",picture :"https://tse1.mm.bing.net/th/id/OIP.-g1faK51BlYifeECAwfwwAHaEo?pid=Api&P=0&h=180"},
      4 : {Name :"Rocket 3",picture :"https://in.images.search.yahoo.com/images/view;_ylt=AwrKFW9kWIBoh_4U_oe9HAx.;_ylu=c2VjA3NyBHNsawNpbWcEb2lkAzc1OGFlZTU3OWQ0MDNkYTZmYTVlNjc0OGI3ZGRlZGEwBGdwb3MDMQRpdANiaW5n?back=https%3A%2F%2Fin.images.search.yahoo.com%2Fsearch%2Fimages%3Fp%3Drocket%2B3%26ei%3DUTF-8%26type%3DE210IN714G0%26fr%3Dmcafee%26fr2%3Dp%253As%252Cv%253Ai%252Cm%253Asb-top%26tab%3Dorganic%26ri%3D1&w=1920&h=1080&imgurl=media.triumphmotorcycles.co.uk%2Fimage%2Fupload%2Ff_auto%2Fq_auto%2Fsitecoremedialibrary%2Fmedia-library%2Fimages%2Fmotorcycles%2Frocket%25203%2Fmy24%2Frocket%25203%2520storm%2520-%2520to%2520use%2Frocket%25203%2520r%2520storm%2520variant%2Fbikes-my24-rocket-3-storm-4-variant-mc-1-1920x1080.png&rurl=https%3A%2F%2Fwww.triumphmotorcycles.be%2Fmotoren%2Frocket-3%2Frocket-3%2Frocket-3-storm-r-2024&size=230KB&p=rocket+3&oid=758aee579d403da6fa5e6748b7ddeda0&fr2=p%3As%2Cv%3Ai%2Cm%3Asb-top&fr=mcafee&tt=All-New+Rocket+3+R+Storm+%7C+For+the+Ride&b=0&ni=160&no=1&ts=&tab=organic&sigr=IZYL1SaXvee4&sigb=YK.oTJxSeMiw&sigi=r5x3On1vrkoq&sigt=QhYfHABxb5RE&.crumb=TO0MYR5Ve/c&fr=mcafee&fr2=p%3As%2Cv%3Ai%2Cm%3Asb-top&type=E210IN714G0https://tse1.mm.bing.net/th/id/OIP.wTFG_5zaiFCREprP0UFqTgHaEK?pid=Api&P=0&w=300&h=300"},
      5 : {Name :"Shotgun 650",picture :"https://tse2.mm.bing.net/th/id/OIP.4tSmljWP3_xehArHf_-CxAHaE8?pid=Api&P=0&h=180"},
      6 : {Name :"RX 100",picture :"https://tse2.mm.bing.net/th/id/OIP.fisGIvn5Wkyi9kIgRnGu1QHaEF?pid=Api&P=0&h=180"},
      7 : {Name :"Apachi",picture :"https://tse3.mm.bing.net/th/id/OIP.WvF10wbadHAVXIX2f5h-9wHaFI?pid=Api&P=0&h=180"},
      8 : {Name :"Bullet Classic",picture :"https://tse2.mm.bing.net/th/id/OIP.S0qksgKBx-CfQ5O0_M_bEQHaEK?pid=Api&P=0&h=180"},
      9 : {Name :"R15",picture :"https://tse3.mm.bing.net/th/id/OIP.PraUQsB9-5gmQUFpiM5gcQHaE7?pid=Api&P=0&h=180"},
      10 : {Name :"Splender",picture :"https://tse4.mm.bing.net/th/id/OIP.1IhPtkGSMj_rvxuzgNYqKAHaEl?pid=Api&P=0&h=180"}
    }

    
    
    
    // [bike,setBike]= useState({
    //     bikeName :"GT 650",
    //     picture :"https://tse1.mm.bing.net/th/id/OIP.x4s3puUdx55RFefTsJMCjQHaEK?pid=Api&P=0&h=180"
    // });

    // let changeBike=()=>{
    //      setBike({
    //     bikeName :"Deytona 660",
    //     picture :"https://tse1.mm.bing.net/th/id/OIP.XDk7MnKtVOW5UJFTtr8YOgHaEK?pid=Api&P=0&h=180"
    // })
    // }

      let[bike, setBike] = useState(1)
  return (
    <div  className={style.card}>
         <h1>hello bikes !!</h1>
          <section>
              <h2>{bikeData[bike].Name}</h2>
              <img src={bikeData[bike].picture} alt="" height={160}/><br /><br />
              <button onClick={()=>{setBike(bike -1)}}>Previous Bike</button>
              <button onClick={()=>{setBike(bike +1)}}>Next Bike</button>
              <button onClick={()=>{setBike(bike = 1)}}>Default Bike</button>


          </section>



     {/* <section>
        <h1>Bikes Of 2025</h1>
        <img src={bike.picture} alt="" />
        <h1>{bike.bikeName}</h1>
        <button onClick={changeBike}>Change Bike</button>
     </section> */}
    </div>
  )
}

export default Usercard