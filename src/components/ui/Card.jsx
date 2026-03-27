
import React, { useState } from 'react';
import { FaFlagCheckered, FaUserAlt } from "react-icons/fa";
import { toast } from 'react-toastify';

const Card = ({player,setCoin,coin ,selectPlayer,setSelectPlayer}) => {
  
  const [chose,setChose]=useState(false);
  const handleBtn=()=>{
    const newCoin=coin-player.price;
    if(newCoin>0){
      console.log(newCoin ,"iguskfsdxgdc ")
    }else{
      toast.error("there in no money to buy player you are a fokir")
      return;
    }
    
  toast.success(`${player.playerName} selected`);
    setChose(true);
    setCoin(coin-player.price)
    setSelectPlayer([...selectPlayer,player])

  }
    return (
        <div>
            <div className="card bg-base-100 w-96 shadow-sm" >
            <figure>
              <img
              className='w-full h-[200px]'
                src={player.image}
                alt={`${player.playerName} -image`}
              />
            </figure>
            <div className="card-body font-bold">
              <div className="flex gap-2 items-center">
                <FaUserAlt />
                <h2 className="card-title"> {player.playerName}</h2>
              </div>
              <div className="flex justify-between">
                <h1 className="flex gap-2 justify-center items-center">
                  <FaFlagCheckered></FaFlagCheckered>{" "}
                  <span>{player.country}</span>
                </h1>
                <button className="btn">{player.buttonStyle}</button>
              </div>
              <div className="divider"></div>
              <h1 className="text-xl font-bold">Rating</h1>
              {/* battiong style */}
              <div className="flex justify-between">
                <h1>{player.battingStyle}</h1>
                <h1>{player.bowlingStyle}</h1>
              </div>

              <div className="card-actions justify-between">
                <p>prise $ <span>{player.price}</span></p>
                <button onClick={handleBtn}   disabled={chose?true:false} className="btn btn-ghost">{chose?"chose naw":"selected"}</button>
              </div>
            </div>
          </div>
        </div>
    );
};

export default Card;