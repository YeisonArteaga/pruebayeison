import React from 'react'
import { Link, BrowserRouter as Router, Routes, Route } from 'react-router-dom';


function Nav() {
  return (
    <div>
        <nav>
            <Link to="/">Analyze</Link> <br/>
            <Link to="/Home">Home</Link>
        </nav>
      
    </div>
  )
}

export default Nav
