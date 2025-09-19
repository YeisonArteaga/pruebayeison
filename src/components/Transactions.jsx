import React from "react";
import "./Transactions.css";

import dribbbleIcon from "../assets/dribbble.png";
import amazonIcon from "../assets/amazon.png";
import youtubeIcon from "../assets/youtube.png";
import paypalIcon from "../assets/paypal.png";

export default function Transactions() {
  const transactions = [
    {
      id: 1,
      icon: dribbbleIcon,
      name: "Dribbble",
      date: "13 jan 22",
      amount: "-$102.24",
      time: "3:24 PM",
      type: "expense",
    },
    {
      id: 2,
      icon: amazonIcon,
      name: "Amazon Shopping",
      date: "12 jan 22",
      amount: "$32.24",
      time: "2:35 PM",
      type: "income",
    },
    {
      id: 3,
      icon: youtubeIcon,
      name: "YouTube TV",
      date: "9 jan 22",
      amount: "-$20",
      time: "6:10 PM",
      type: "expense",
    },
    {
      id: 4,
      icon: paypalIcon,
      name: "Paypal",
      date: "7 jan 22",
      amount: "$800",
      time: "7:00 PM",
      type: "income",
    },
  ];

  return (
    <div className="transactions">
      <div className="transactions-header">
        <h3>Transaction details</h3>
        <div className="tabs">
          <span>Ingresos</span>
          <span>Gastos</span>
        </div>
      </div>

      <ul>
        {transactions.map((tx) => (
          <li key={tx.id} className={`transaction ${tx.type}`}>
            <img src={tx.icon} alt={tx.name} className="tx-icon" />
            <div className="tx-info">
              <span className="tx-name">{tx.name}</span>
              <span className="tx-date">{tx.date}</span>
            </div>
            <div className="tx-details">
              <span className="tx-amount">{tx.amount}</span>
              <span className="tx-time">{tx.time}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}