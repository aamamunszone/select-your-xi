import React from 'react';
import Header from './Header/Header';
import Footer from './Footer/Footer';
import HomePage from '../../pages/Home/HomePage';

const MainLayout = () => {
  return (
    <div className="container mx-auto min-h-screen flex flex-col justify-between mt-6">
      {/* Header Section */}
      <Header />

      {/* Main Section */}
      <main className="flex-1">
        {/* Home Page */}
        <HomePage />
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
};

export default MainLayout;
