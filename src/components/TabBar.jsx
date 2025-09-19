import React from "react";
import homeIcon from "../assets/icons/home.png";
import bookmarkIcon from "../assets/icons/bookmark.png";
import addIcon from "../assets/icons/add.png";
import notificationsIcon from "../assets/icons/notifications.png";
import profileIcon from "../assets/icons/profile.png";
import "./TabBar.css";


export default function TabBar() {
  return (
    <div className="tab-bar">
      <img src={homeIcon} alt="Home" width={48} height={48} />
      <img src={bookmarkIcon} alt="Bookmark" width={48} height={48} />
      <img src={addIcon} alt="Add" width={60} height={60} />
      <img src={notificationsIcon} alt="Notifications" width={48} height={48} />
      <img src={profileIcon} alt="Profile" width={48} height={48} />
    </div>
  );
}