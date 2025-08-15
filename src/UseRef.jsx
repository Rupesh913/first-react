import React, { useRef ,useState} from 'react'
import audio from '../src/assets/audio.mp3'
import audio2 from '../src/assets/audio2.mp3'
import audio3 from '../src/assets/audio3.mp3'
import audio4 from '../src/assets/audio4.mp3'
import audio5 from '../src/assets/audio5.mp3'

import style from '../src/UseRef.module.css'
// import audio2 from
export const UseRef = () => {
    //    let content =useRef()
    //     let changecolor =()=>{
    //             console.log(content);
    //             content.current.style.color ="red"
    //             content.current.style.backgroundColor="black"
    // *******************


    let audioFiles =[audio,audio2,audio3,audio4,audio5]
       let audioRef = useRef();
       let[currentSong,setcurrentSong]=useState(0);


       let handleNextChange = ()=>{
         let nextSong=(currentSong + 1) 
          setcurrentSong(nextSong);
         audioRef.current.src=audioFiles[nextSong];
         audioRef.current.play()
       }

       let handlePreviousChange = ()=>{
         let previousSong=(currentSong - 1)
          setcurrentSong(previousSong);
         audioRef.current.src=audioFiles[previousSong];
         audioRef.current.play()
       }
        

  return (
    <div className={style.song}>
     {/* <h1>Hello UseRef Hooks</h1>
     <br /><br />
     <h1 ref={content} onClick={changecolor}>sunday=funday</h1> */}

     {/* ********************** */}

      <audio src={audio} ref={audioRef} controls></audio><br /><br />
      <button onClick={()=>{audioRef.current.play()}}>Play ▶️</button>
      <button onClick={()=>{audioRef.current.pause()}}>Pause ⏸️</button>
      <button onClick={handlePreviousChange}>⏮️Previous Song</button>
      <button onClick={handleNextChange}>Next Song⏭️</button>
     

    </div>
  )
}
 
