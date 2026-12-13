"use client";
/**
 * Next js CSR is not a perfect example of PURE Client side rendering.
 * Since, next js pre-render the HTML content and hydrates it later.
 */
import { useState } from "react";

export default function CSR() {
  const [counter, setCounter] = useState(0);

  const countHandler = (type: "increase" | "decrease") => {
    switch (type) {
      case "increase":
        setCounter((prevCount) => prevCount + 1);
        break;

      case "decrease":
        setCounter((prevCount) => prevCount - 1);
        break;
    }
  };

  return (
    <div className="container mx-auto">
      <h1 className="text-2xl font-bold">Client Side Rendering</h1>
      <div className="flex gap-2">
        <button
          className="btn-primary"
          onClick={() => countHandler("decrease")}
        >
          decrease
        </button>
        <span>{counter}</span>
        <button
          className="btn-primary"
          onClick={() => countHandler("increase")}
        >
          increase
        </button>
      </div>
    </div>
  );
}
