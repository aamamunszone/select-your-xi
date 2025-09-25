import React, { use } from 'react';
import styles from './PlayersSection.module.css';
import AvailablePlayers from './AvailablePlayers/AvailablePlayers';
import SelectedPlayer from './SelectedPlayers/SelectedPlayer';
import Players from './components/Players/Players';

const PlayersSection = ({ fetchPlayers }) => {
  const playersData = use(fetchPlayers);
  //   console.log(playersData);

  const players = playersData.players;
  //   console.log(players);

  return (
    <section className="mb-16">
      {/* Heading with Toggle */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className={`${styles.title} font-bold text-2xl text-[#131313]`}>
            Dynamic Name
          </h1>
        </div>
        <div>
          <div className="join grid grid-cols-2">
            <button className="join-item btn btn-outline">Available</button>
            <button className="join-item btn btn-outline">
              Selected <span> (0)</span>
            </button>
          </div>
        </div>
      </div>

      {/* All Players */}
      <Players players={players} />

      {/* Available Players Section */}
      <AvailablePlayers />

      {/* Selected Players Section */}
      <SelectedPlayer />
    </section>
  );
};

export default PlayersSection;
