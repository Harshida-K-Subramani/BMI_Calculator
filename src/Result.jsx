
import React from "react";
import { useLocation, Link } from "react-router-dom";
import "./App.css";

function Result() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);

  const height = Number(params.get("height"));
  const weight = Number(params.get("weight"));

  const bmi = weight / ((height / 100) ** 2);

  let category = "";

  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal Weight";
  } else if (bmi < 30) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

  return (
    <div className="container">
      <h1>Your BMI Result</h1>

      <h2>BMI: {bmi.toFixed(2)}</h2>
      <h2>Category: {category}</h2>

      <Link to="/bmi">
        <button>Calculate Again</button>
      </Link>
    </div>
  );
}

export default Result;
