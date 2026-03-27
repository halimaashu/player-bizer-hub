import React, { use, useState } from 'react';
import Availabel from '../available/Availabel';
import Selected from '../selected/Selected';

const Player = ({playeraRes,setCoin,coin}) => {
    // console.log(playeraRes)
    const players = use(playeraRes)
    // console.log(players)
    const [select,setSelect]=useState("available")
    const [selectPlayer,setSelectPlayer]=useState([])
    return (
        <div>
           <div className="flex justify-between mt-7 ">
             { select==="available" ?<h1 className='text-4xl font-bold mb-7'>Avail able players {players.length}</h1>:<h1 className='text-4xl font-bold mb-7'>selected  players ({selectPlayer.length}/{players.length})</h1>}
             <div className="flex">
                <button onClick={()=>setSelect("available")} className={`btn ${select==="available"?"bg-amber-300":"bg-none"}  rounded-r-none rounded-l-lg`}>available</button>
                <button onClick={()=>setSelect("selected")} className={`btn ${select==="selected"?"bg-amber-300":"bg-none"} rounded-l-none rounded-r-lg`}>selected({selectPlayer.length})</button>

             </div>
           </div>
           <div className=""> {select==="available"? <Availabel players={players} setCoin={setCoin} coin={coin} selectPlayer={selectPlayer} setSelectPlayer={setSelectPlayer}></Availabel>:<Selected  selectPlayer={selectPlayer} setSelectPlayer={setSelectPlayer} setCoin={setCoin} coin={coin} > </Selected>}</div>
        </div>
    );
};

export default Player;