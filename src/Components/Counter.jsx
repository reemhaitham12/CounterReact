import { useState } from "react";

export default function Counter() {
  const [counter, setCounter] = useState(0);

  function handlerDecrement() {
    setCounter((prev) => (prev > 0 ? prev - 1 : 0));
  }

  function handlerIncrement() {
    setCounter((prev) => prev + 1);
  }

  function handlerRestart() {
    setCounter(0);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-80 text-center">
        <h1 className="text-2xl font-bold mb-6">Counter</h1>

        <div className="text-5xl font-semibold mb-6 text-gray-800">
          {counter}
        </div>

        <div className="flex justify-center gap-8">
          <button
            onClick={handlerDecrement}
            className="px-4 py-2 bg-red-500 text-white rounded-xl shadow hover:bg-red-600 transition"
          >
            -
          </button>

          <button
            onClick={handlerRestart}
            className="px-4 py-2 bg-gray-500 text-white rounded-xl shadow hover:bg-gray-600 transition"
          >
            Reset
          </button>

          <button
            onClick={handlerIncrement}
            className="px-4 py-2 bg-green-500 text-white rounded-xl shadow hover:bg-green-600 transition"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
