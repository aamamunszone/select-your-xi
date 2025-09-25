import React from 'react';
import styles from './Header.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSackDollar } from '@fortawesome/free-solid-svg-icons';
import logo from '../../../assets/images/logos/select-your-xi-logo.png';

const Header = () => {
  return (
    <header className="sticky top-0 bg-white/50 backdrop-blur-md navbar mb-6">
      <div className="flex-1 flex justify-between items-center">
        <a className="cursor-pointer">
          <img src={logo} alt="Select Your XI Logo" />
        </a>
      </div>
      <div className="flex-none">
        <ul
          className={`${styles.linkText} menu menu-horizontal text-base px-1 flex justify-between items-center gap-7 text-[#131313]/70`}
        >
          <li>
            <a>Home</a>
          </li>
          <li>
            <a>Fixture</a>
          </li>
          <li>
            <a>Teams</a>
          </li>
          <li>
            <a>Schedules</a>
          </li>
          <span className="px-3 py-2 font-medium border text-black border-[#1313131A] rounded-lg shadow-sm">
            <span className="font-mono text-lg font-normal"> 000 </span> Coin{' '}
            <FontAwesomeIcon
              icon={faSackDollar}
              flip
              className="text-[orangered]"
            />{' '}
          </span>
        </ul>
      </div>
    </header>
  );
};

export default Header;
