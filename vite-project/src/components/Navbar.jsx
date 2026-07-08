import React from "react";
import Style from "../css/Nav.module.css";

import {
  FaBars,
  FaYoutube,
  FaSearch,
  FaMicrophone,
  FaPlus,
  FaBell,
} from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className={Style.navbar}>
      {/* Left */}

      <div className={Style.left}>
        <FaBars className={Style.menu} />

        <div className={Style.logo}>
          <FaYoutube className={Style.youtube} />
          <span>YouTube</span>
        </div>
      </div>

      {/* Center */}

      <div className={Style.center}>
        <div className={Style.searchBox}>
          <input
            type="text"
            placeholder="Search"
          />

          <button>
            <FaSearch />
          </button>
        </div>

        <div className={Style.mic}>
          <FaMicrophone />
        </div>
      </div>

      {/* Right */}

      <div className={Style.right}>
        <button className={Style.create}>
          <FaPlus />
          Create
        </button>

        <FaBell className={Style.bell} />

        <div className={Style.profile}>
          R
        </div>
      </div>
    </nav>
  );
};

export default Navbar;