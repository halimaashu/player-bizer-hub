import React from "react";
import Card from "../ui/Card";

const Availabel = ({ players,setCoin,coin ,selectPlayer,setSelectPlayer}) => {
  //   console.log(players);
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {players.map((player) => {
        // console.log(player);

        return (
          <Card key={player.id } player={player} setCoin={setCoin} coin={coin}  selectPlayer={selectPlayer} setSelectPlayer={setSelectPlayer}x ></Card>
        );
      })}
    </div>
  );
};

export default Availabel;
