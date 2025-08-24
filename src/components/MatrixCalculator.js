import React, { useState } from "react";
import {
  matMultiply,
  transpose,
  matSubtract,
  inverse2x2,
} from "../matrixUtils";

function MatrixInput({ label, values, setValues }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <h4>{label}</h4>
      <div style={{ display: "grid", gridTemplateColumns: "50px 50px" }}>
        {values.map((row, i) =>
          row.map((val, j) => (
            <input
              key={`${label}-${i}-${j}`}
              type="number"
              value={val}
              onChange={(e) => {
                const newVals = values.map((r) => [...r]);
                newVals[i][j] = parseFloat(e.target.value);
                setValues(newVals);
              }}
              style={{ width: "45px", margin: "2px", textAlign: "center" }}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default function MatrixCalculator() {
  const [A, setA] = useState([
    [0, 0],
    [0, 0],
  ]);
  const [Xk, setXk] = useState([
    [0, 0],
    [0, 0],
  ]);
  const [C, setC] = useState([
    [0, 0],
    [0, 0],
  ]);
  const [result, setResult] = useState(null);

  const compute = () => {
    try {
      const trans = transpose(A);
      const axk2 = matMultiply(A, matMultiply(Xk, Xk));
      const result1 = matMultiply(axk2, C);
      const result3 = matMultiply(axk2, trans);
      const inv = inverse2x2(result3);
      const mu = matMultiply(result1, inv);
      const xkc = matMultiply(Xk, C);
      const xkatmu = matMultiply(Xk, matMultiply(trans, mu));
      const ans = matSubtract(xkc, xkatmu);

      setResult(ans);
    } catch (err) {
      setResult([["Error:", err.message]]);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Matrix Calculator (React)</h2>

      <MatrixInput label="Matrix A" values={A} setValues={setA} />
      <MatrixInput label="Matrix Xk" values={Xk} setValues={setXk} />
      <MatrixInput label="Matrix C" values={C} setValues={setC} />

      <button onClick={compute} style={{ marginBottom: "20px" }}>
        Compute
      </button>

      {result && (
        <div>
          <h4>Result:</h4>
          <pre>
            {result.map((row, i) =>
              row.map((val, j) => `${val.toFixed(3)}\t`).join("") + "\n"
            )}
          </pre>
        </div>
      )}
    </div>
  );
}
