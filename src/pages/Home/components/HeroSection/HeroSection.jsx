import React from 'react';
import styles from './HeroSection.module.css';
import bannerShadowPng from '../../../../assets/images/banners/hero-shadow-bg.png';
import bannerMainPng from '../../../../assets/images/banners/banner-main.png';

const HeroSection = () => {
  return (
    <section
      style={{ backgroundImage: `url(${bannerShadowPng})` }}
      className="bg-[#131313]  text-white bg-cover bg-center rounded-3xl py-16 px-2.5 flex flex-col justify-between items-center gap-6 mb-16"
    >
      <div>
        <img src={bannerMainPng} />
      </div>
      <div className="flex flex-col justify-between items-center gap-6">
        <h1
          className={`font-bold text-[40px] whitespace-nowrap tracking-wide ${styles.title}`}
        >
          Assemble Your Ultimate Dream 11 Cricket Team
        </h1>
        <p
          className={`${styles.subtitle} text-2xl font-medium text-white/70 tracking-widest whitespace-nowrap`}
        >
          Beyond Boundaries Beyond Limits
        </p>
        <button className="p-2 border-2 border-[#E7FE29] rounded-xl bg-[#131313] overflow-hidden cursor-pointer">
          <span
            className={`${styles.claimBtn} block bg-[#E7FE29] text-[#131313] px-6 py-2 font-bold rounded-lg text-center whitespace-nowrap`}
          >
            Claim Free Credit
          </span>
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
