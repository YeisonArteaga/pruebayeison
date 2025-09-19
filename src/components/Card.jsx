import React from "react";
import mastercard from "../assets/mastercard.png";
import nfc from "../assets/nfc.png";

export default function Card() {
  return (
    <div className="card">
      <div className="card-header">
        <h2>$1.924,35</h2>
        <img src={nfc} alt="NFC" className="nfc-icon" />
      </div>
      
      <div className="card-number">
        <p>5489 7654 3210 7894</p>
      </div>
      
      <div className="card-footer">
        <span>04/24</span>
        <img src={mastercard} alt="Mastercard Logo" className="card-logo" />
      </div>
    </div>
  );
}