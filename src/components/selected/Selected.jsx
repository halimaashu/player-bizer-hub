import React from 'react';
import SelectCatd from '../ui/SelectCatd';


const Selected = ({selectPlayer,setSelectPlayer,setCoin,coin}) => {
    const handelDelate=(player)=>{
        // console.log(player)
        const filterPlayer= selectPlayer.filter((selectPlayerName)=> selectPlayerName.playerName != player.playerName);
        // console.log(filterPlayer,"folter")
        setSelectPlayer(filterPlayer)
        setCoin(coin+player.price)

    }
    // console.log(selectPlayer)
    return (
      <div className="space-y-7">
        {
            selectPlayer.length===0?
            <div className='p-10 text-center bg-base-100'>
                <h1 className='text-3xl font-bold'>No players selected</h1>
                <h1 className='text-3xl '>Go to available tsb to select players</h1>
            </div> :
            selectPlayer.map((player ,index)=> <SelectCatd key={index} player={player} handelDelate={handelDelate} ></SelectCatd>)
        }
      </div>
    );
};

export default Selected;