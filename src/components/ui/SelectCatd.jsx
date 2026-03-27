import React from 'react'
import { FaUser } from 'react-icons/fa';
import { MdDeleteForever } from "react-icons/md";

export default function SelectCatd({handelDelate,player}) {
    
  return (
    <div>
      <div className="flex justify-between border items-center p-10 rounded-xl">
                        {/* image box */}
                        <div className="flex items-center gap-2.5">
                            <img className='w-[75px] rounded-full' src={player.image} alt="" />
                            <div className="">
                                <h1 className='flex justify-center items-center gap-3 font-bold text-xl'><FaUser></FaUser> {player.playerName}</h1>
                                <h1 className='text-xl font-semi-bold' >{player.buttonStyle}</h1>
                            </div>


                        </div>
                        {/* delete button */}
                        <div onClick={()=>{handelDelate(player)}} className="text-red-600 btn text-2xl">
                            <MdDeleteForever />

                        </div>
                    </div>
    </div>
  )
}
