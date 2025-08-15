import React,{useRef} from 'react'
import style from './UseRefBox.module.css'

const UseRefBox = () => {
    // let anime =useRef()
    // let handleAnime=()=>{
    //     console.log(anime);
    //     anime.current.style.animation=`${style.refAnime} 2s ease infinite`

    // ****************************
      let username=useRef();
      let password=useRef();

    let handleForm =(event)=>{
        console.log(event);
        event.preventDefault()
        let User = username.current.value
        let Password = password.current.value

       alert("Login Successfully")

       let Person ={
        UserUsername:User,
        UserPassword:Password,

       }
       console.log(Person);
        
    }
        
    
  return (
    // <div>
    //     <section className={style.box} onClick={handleAnime} ref={anime}>
            
    //     </section>
    // </div>
    // ***********************************

    <div>
        <form action="" onSubmit={handleForm}>
           <input type="text" placeholder='Username' ref={username} /> <br />
           <input type="text" placeholder='Password' ref={password} /> <br />

           <button>Submit</button>
        </form>
    </div>
  )
}

export default UseRefBox