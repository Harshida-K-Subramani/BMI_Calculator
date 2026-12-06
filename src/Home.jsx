
import React from "react";
import { Link } from "react-router-dom";
import "./App.css";

function Home() {
  return (
    <div className="container">
      <h1>BMI Calculator</h1>
      <p>Check your Body Mass Index easily!</p>
      <Link to="/bmi">
        <button>Start Calculator</button>
      </Link>
    </div>
  );
}

export default Home;
