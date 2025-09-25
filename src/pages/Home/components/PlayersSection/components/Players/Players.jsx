import React from 'react';
import Player from '../Player/Player';

const Players = ({ players }) => {
  return (
    <div className="grid grid-cols-4 items-center gap-8 text-center">
      {players.map((player) => (
        <Player key={player.id} player={player}></Player>
      ))}
    </div>
  );
};

export default Players;
