
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function BMI() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const navigate = useNavigate();

  const calculateBMI = (e) => {
    e.preventDefault();

    if (height <= 0 || weight <= 0 || height === "" || weight === "") {
      alert("Please enter valid height and weight");
      return;
    }

    navigate(`/result?height=${height}&weight=${weight}`);
  };

  return (
    <div className="container">
      <h1>BMI Calculator</h1>

      <form onSubmit={calculateBMI}>
        <input
          type="number"
          placeholder="Height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          required
        />

        <button type="submit">Calculate BMI</button>
      </form>
    </div>
  );
}

export default BMI;
