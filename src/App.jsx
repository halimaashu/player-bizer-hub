
import { Suspense, useState } from 'react'
import './App.css'
import Navber from './components/navber/navber'
import Player from './components/players/Player'
import { ToastContainer } from 'react-toastify'
const players= async ()=>{
  const res= await fetch("/public/data.json")
  return res.json();
}

function App() {
  const playeraRes=players();
  const [coin, setCoin] = useState(1000000);

  return (
    <div className='max-w-[1380px] mx-auto p-3'>
    <Navber coin={coin}></Navber>
    <Suspense fallback={<span className="loading loading-bars loading-xl"></span>}>
      
    <Player playeraRes={playeraRes} setCoin={setCoin} coin={coin}></Player>
    </Suspense>


    <ToastContainer />
    </div>
  )
}

export default App
