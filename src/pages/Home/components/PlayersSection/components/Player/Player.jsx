import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faFlag } from '@fortawesome/free-solid-svg-icons';

const Player = ({ player }) => {
  return (
    <div className="shadow-md rounded-md p-6 space-y-5">
      <div className="space-y-5">
        <div>
          <img src={player.image} className=" rounded-xl  w-full h-[280px]" />
        </div>
        <div className="space-y-5">
          <div className="w-full">
            <h1 className="text-left font-bold text-2xl">
              <FontAwesomeIcon icon={faUser} /> {player.name}
            </h1>
          </div>
          <div className="flex justify-between items-center">
            <p>
              <FontAwesomeIcon icon={faFlag} /> {player.country}
            </p>
            <span>{player.category}</span>
          </div>
        </div>
      </div>

      <hr className="border border-gray-200" />

      <div>
        <div className="flex justify-between items-center">
          <h3>Rating :</h3>
          <p>{player.rating}</p>
        </div>
        <div className="flex justify-between items-center">
          <h3>Bating Style :</h3>
          <p>{player.batting_style}</p>
        </div>
        <div className="flex justify-between items-center">
          <h3>Price :</h3>
          <p>{player.current_value_usd.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};

export default Player;
