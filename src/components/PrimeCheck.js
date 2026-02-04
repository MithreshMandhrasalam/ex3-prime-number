import React, { useState } from "react";
import "./PrimeCheck.css";

function PrimeCheck() {
  const [num, setNum] = useState("");
  const [result, setResult] = useState("");

  const checkPrime = () => {
    const n = parseInt(num);

    if (isNaN(n) || n < 2) {
      setResult("Not a Prime Number");
      return;
    }

    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) {
        setResult("Not a Prime Number");
        return;
      }
    }

    setResult("Prime Number");
  };

  return (
    <div className="prime-box">
      <h2>EX-3: Prime Number Check</h2>

      <input
        type="number"
        placeholder="Enter number"
        value={num}
        onChange={(e) => setNum(e.target.value)}
      />

      <button onClick={checkPrime}>Check</button>

      {result && <p className="result">{result}</p>}
    </div>
  );
}

export default PrimeCheck;