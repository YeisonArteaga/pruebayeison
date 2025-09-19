import React from "react";
import "./App.css";
import Header from "./components/Header";
import Card from "./components/Card";
import Menu from "./components/Menu";
import Transactions from "./components/Transactions";
import TabBar from "./components/TabBar";
import Nav from "./components/Nav";

export default function App() {
  return (
    <div className="app">
      <Nav />
      <Header />
      <Card />
      <Menu />
      <Transactions />
      <TabBar />
    </div>
  );
}


