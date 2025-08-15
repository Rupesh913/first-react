import React, { useState } from 'react'
import style from '../Components/Card.module.css'


const Card = () => {
     let playerData={
        1: {Name :"Rohit Sharma",Picture:"https://tse1.mm.bing.net/th/id/OIP.2In3RsDCsZkXZRbVWDE-8wHaE8?pid=Api&P=0&h=180"},
        2: {Name :"Virat Kohli",Picture:"https://tse4.mm.bing.net/th/id/OIP.KGQWCAcvm2Z61k3CTdmoDAHaE8?pid=Api&P=0&h=180"},
        3: {Name :"Hardik Pandey",Picture:"https://tse4.mm.bing.net/th/id/OIP.9m1TT9i5a_n8GBZvgZZ4awHaEK?pid=Api&P=0&h=180"},
        4: {Name :"Suryakumar Yadav",Picture:"https://tse4.mm.bing.net/th/id/OIP.tUEyPgYIYT2O0TpqIrt2XgHaHa?pid=Api&P=0&h=180"},
        5: {Name :"Shubhman Gill",Picture:"https://tse2.mm.bing.net/th/id/OIP.y6to1el9ppt678BB7DYjswHaEi?pid=Api&P=0&h=180"},
        6: {Name :"M S Dhoni",Picture:"https://tse4.mm.bing.net/th/id/OIP.egnDxrDxxFISkPLTBsvzWQHaFj?pid=Api&P=0&h=180"},
        7: {Name :"Jasprit Bumrah",Picture:"https://tse4.mm.bing.net/th/id/OIF.wTw2iyokYPSZMnbenPM2kA?pid=Api&P=0&h=180"},
        8: {Name :"Shikhar Dhawan",Picture:"https://tse3.mm.bing.net/th/id/OIP.b8ZzqKeKtXHu5kz5ayyi6AHaEK?pid=Api&P=0&h=180"},
        9: {Name :"Tilak Verma",Picture:"https://tse4.mm.bing.net/th/id/OIP.mSsZdkbUSqwKv32Kkf592wHaF_?pid=Api&P=0&h=180"},
        10: {Name :"Ishan Kishan",Picture:"https://tse2.mm.bing.net/th/id/OIP.DGb6IJf2nc6uitfnfdYBRAAAAA?pid=Api&P=0&h=180"},
        

     }

    let [player, setPlayer]= useState(1)
  return (
    <div className={style.player}>
         <h1>Cricket Players!!!
            <br />
            <button onClick={()=>{setPlayer(player=1)}}>Rohit Sharma</button>
           <button onClick={()=>{setPlayer(player=2)}}>Virat kohli</button>
           <button onClick={()=>{setPlayer(player=3)}}>Hardik Pandey</button>
           <button onClick={()=>{setPlayer(player=4)}}>SuryaKumar Yadav</button>
           <button onClick={()=>{setPlayer(player=5)}}>Shubhman Gill</button><br />
           <button onClick={()=>{setPlayer(player=6)}}>M S Dhoni</button>
           <button onClick={()=>{setPlayer(player=7)}}>Jasprit Bumrah</button>
           <button onClick={()=>{setPlayer(player=8)}}>Shikar Dhawan</button>
           <button onClick={()=>{setPlayer(player=9)}}>Tilak Verma</button>
           <button onClick={()=>{setPlayer(player=10)}}>Ishan Kishan</button><br />
         </h1>
        

        

        <br />
        <section className={style.card} >
              <img src={playerData[player].Picture} alt="" />
              <h2>{playerData[player].Name}</h2>
        </section>

       

        
        
    </div>
  )
}

export default Card