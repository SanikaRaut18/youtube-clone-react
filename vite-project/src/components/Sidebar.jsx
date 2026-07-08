import React from "react";
import Style from "../css/Sidebar.module.css";

import {
  FaHome,
  FaFire,
  FaGamepad,
  FaMusic,
  FaNewspaper,
  FaTrophy,
  FaGraduationCap,
  FaHistory,
  FaClock,
  FaThumbsUp,
  FaVideo,
} from "react-icons/fa";

const Sidebar = () => {
  return (
    <div className={Style.sidebar}>

      <div className={`${Style.item} ${Style.active}`}>
        <FaHome />
        <span>Home</span>
      </div>

      <div className={Style.item}>
        <FaFire />
        <span>Trending</span>
      </div>

      <div className={Style.item}>
        <FaGamepad />
        <span>Gaming</span>
      </div>

      <div className={Style.item}>
        <FaMusic />
        <span>Music</span>
      </div>

      <div className={Style.item}>
        <FaNewspaper />
        <span>News</span>
      </div>

      <div className={Style.item}>
        <FaTrophy />
        <span>Sports</span>
      </div>

      <hr className={Style.line} />

      <div className={Style.item}>
        <FaVideo />
        <span>Your Videos</span>
      </div>

      <div className={Style.item}>
        <FaHistory />
        <span>History</span>
      </div>

      <div className={Style.item}>
        <FaClock />
        <span>Watch Later</span>
      </div>

      <div className={Style.item}>
        <FaThumbsUp />
        <span>Liked Videos</span>
      </div>

      <hr className={Style.line} />

      <h3 className={Style.heading}>Explore</h3>

      <div className={Style.item}>
        <FaGraduationCap />
        <span>Courses</span>
      </div>

    </div>
  );
};

export default Sidebar;