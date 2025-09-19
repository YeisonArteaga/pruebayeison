import React from "react";
import avatar from "../assets/avatar.png"

export default function Header() {
  return (
    <div className="header">
      <div>
        <h2>Hello,</h2>
        <p>Bryce Turner</p>
      </div>
      <img src={avatar} alt="User avatar" />
    </div>
  );
}
