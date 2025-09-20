import React, { useState } from "react";
import "./Calculator.css";

export default function Calculator() {
  const [expression, setExpression] = useState("");

  const handleClick = (value) => setExpression((prev) => prev + value);
  const handleClear = () => setExpression("");
  const handleDelete = () => setExpression((prev) => prev.slice(0, -1));

  const handleCalculate = () => {
    try {
      let exp = expression;

      // Replace user tokens/constants with JS-friendly values
      // Use uppercase tokens for constants to avoid interfering with numbers (we add PI and E using buttons)
      exp = exp.replace(/PI/g, `(${Math.PI})`);
      exp = exp.replace(/\bE\b/g, `(${Math.E})`);

      // percent -> divide by 100
      exp = exp.replace(/%/g, "/100");

      // caret to power operator (JS exponentiation)
      exp = exp.replace(/\^/g, "**");

      // sqrt or √
      exp = exp.replace(/√\(/g, "Math.sqrt(");
      exp = exp.replace(/sqrt\(/g, "Math.sqrt(");

      // logs: log(x) -> base-10, ln(x) -> natural
      exp = exp.replace(/log\(([^()]+)\)/g, (_, v) => `Math.log10(${v})`);
      exp = exp.replace(/ln\(([^()]+)\)/g, (_, v) => `Math.log(${v})`);

      // Trig: assume input is in DEGREES -> convert to radians
      // This handles simple expressions inside the parentheses (no nested same-function calls)
      exp = exp.replace(/sin\(([^()]+)\)/g, (_, v) => `Math.sin((${v}) * Math.PI / 180)`);
      exp = exp.replace(/cos\(([^()]+)\)/g, (_, v) => `Math.cos((${v}) * Math.PI / 180)`);
      exp = exp.replace(/tan\(([^()]+)\)/g, (_, v) => `Math.tan((${v}) * Math.PI / 180)`);

      // safety: prevent trailing operator errors often producing undefined from eval
      // (best-effort; complex validation is possible but out of scope)
      const result = eval(exp);
      setExpression(String(result));
    } catch (err) {
      setExpression("Error");
    }
  };

  return (
    <div className="calculator">
      <div className="display">{expression || "0"}</div>

      {/* Function buttons (top area) */}
      <div className="func-grid">
        <button className="clear" onClick={handleClear}>C</button>
        <button className="delete" onClick={handleDelete}>Del</button>
        <button onClick={() => handleClick("(")}>(</button>
        <button onClick={() => handleClick(")")}>)</button>
        <button onClick={() => handleClick("%")}>%</button>
        <button onClick={() => handleClick("^")}>^</button>

        <button onClick={() => handleClick("sin(")}>sin</button>
        <button onClick={() => handleClick("cos(")}>cos</button>
        <button onClick={() => handleClick("tan(")}>tan</button>
        <button onClick={() => handleClick("ln(")}>ln</button>
        <button onClick={() => handleClick("log(")}>log</button>
        <button onClick={() => handleClick("√(")}>√</button>
      </div>

      {/* Main numeric area + tall equal button */}
      <div className="main-grid">
        <div className="num-grid">
          {/* row 1 */}
          <button onClick={() => handleClick("7")}>7</button>
          <button onClick={() => handleClick("8")}>8</button>
          <button onClick={() => handleClick("9")}>9</button>
          <button className="operator" onClick={() => handleClick("/")}>÷</button>

          {/* row 2 */}
          <button onClick={() => handleClick("4")}>4</button>
          <button onClick={() => handleClick("5")}>5</button>
          <button onClick={() => handleClick("6")}>6</button>
          <button className="operator" onClick={() => handleClick("*")}>×</button>

          {/* row 3 */}
          <button onClick={() => handleClick("1")}>1</button>
          <button onClick={() => handleClick("2")}>2</button>
          <button onClick={() => handleClick("3")}>3</button>
          <button className="operator" onClick={() => handleClick("-")}>−</button>

          {/* row 4 */}
          <button className="zero" onClick={() => handleClick("0")}>0</button>
          <button onClick={() => handleClick("00")}>00</button>
          <button onClick={() => handleClick(".")}>.</button>
          <button className="operator" onClick={() => handleClick("+")}>+</button>

          {/* extras in numeric block (second row of extras) */}
          <button onClick={() => handleClick("PI")}>π</button>
          <button onClick={() => handleClick("E")}>e</button>
          <button onClick={() => handleClick(",")}>,</button>
          <button onClick={() => handleClick("sqrt(")}>sqrt</button>
        </div>

        {/* big vertical equal button on the right */}
        <button className="equal" onClick={handleCalculate}>=</button>
      </div>
    </div>
  );
}
