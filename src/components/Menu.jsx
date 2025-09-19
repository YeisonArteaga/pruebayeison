import React from "react";
import "./Menu.css";
import analyzeIcon from "../assets/analyze.png";
import calendarIcon from "../assets/calendar.png";
import documentIcon from "../assets/document.png";
import collectIcon from "../assets/collect.png";


export default function Menu() {
    return (
        <div className="menu">
            <div className="menu-item analyze">
                <div className="menu-icon">
                    <img src={analyzeIcon} alt="Analyze" />
                </div>
                <p>Analyze</p>
            </div>

            <div className="menu-item calendar">
                <div className="menu-icon">
                    <img src={calendarIcon} alt="Calendar" />
                </div>
                <p>Calendar</p>
            </div>

            <div className="menu-item document">
                <div className="menu-icon">
                    <img src={documentIcon} alt="Document" />
                </div>
                <p>Document</p>
            </div>

            <div className="menu-item collect">
                <div className="menu-icon">
                    <img src={collectIcon} alt="Collect" />
                </div>
                <p>Collect</p>
            </div>
        </div>
    );
}