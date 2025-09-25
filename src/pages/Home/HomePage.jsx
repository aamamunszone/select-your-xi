import React, { Suspense } from 'react';
import HeroSection from './components/HeroSection/HeroSection';
import PlayersSection from './components/PlayersSection/PlayersSection';

const HomePage = () => {
  const fetchPlayers = async () => {
    const res = await fetch('/players.json');
    return await res.json();
  };

  return (
    <>
      {/* Hero Section */}
      <HeroSection />

      <Suspense
        fallback={
          <div className="flex w-52 mx-auto flex-col gap-4">
            <div className="skeleton h-32 w-full"></div>
            <div className="skeleton h-4 w-28"></div>
            <div className="skeleton h-4 w-full"></div>
            <div className="skeleton h-4 w-full"></div>
          </div>
        }
      >
        {/* Content Section */}
        <PlayersSection fetchPlayers={fetchPlayers()} />
      </Suspense>
    </>
  );
};

export default HomePage;
