import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
   
  let[color,setColor]=useState("black");

  return (
    <>
      <div className='container' style={{background:color}}>


      <div>
      <h1 className='header'>BACKGROUND COLOR CHANGER WINDOW...!</h1>
      </div>
      
      <div>
      <button onClick={()=>setColor("red")}className='red'>Red</button>
      <button onClick={()=>{setColor("purple")}}className='purple'>Purple</button>
      <button onClick={()=>{setColor("black")}}className='black'>Black</button>
      <button onClick={()=>{setColor("white")}}className='white'>White</button>
      <button onClick={()=>{setColor("green")}}className='green'>Green</button>
      </div>
     
     
    </div>
     
    </>
  )
}

export default App
