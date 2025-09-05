import React, { useState } from "react";

export default function FactorialCalculator() {
      const [number, setNumber] = useState("");
  const [result, setResult] = useState(null);

  const calculateFactorial = () => {
    const n = parseInt(number, 10);
    if (isNaN(n) || n < 0) {
      setResult("Please enter a non-negative number ");
      return;
    }

    let fact = 1;
    for (let i = 1; i <= n; i++) {
      fact *= i;
    }

    setResult(`Factorial of ${n} is ${fact}`);
  };

  return (
    <div className="flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl font-bold mb-4">Factorial Calculator</h1>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        placeholder="Enter a number"
        className="border p-2 rounded mb-3 w-64"
      />
      <button
        onClick={calculateFactorial}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Calculate
      </button>
      {result && <p className="mt-4 text-lg font-semibold">{result}</p>}
    </div>
  );
}
