import React, { useState } from "react";
import { Delete } from "lucide-react";

const App = () => {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };
  const handleClear = () => {
    setInput("");
  };
  const handleBackSpace = () => {
    setInput(input.slice(0, -1));
  };
  const handleResult = () => {
    try {
      setInput(eval(input));
    } catch (error) {
      setInput("Error", error);
    }
  };
  const buttonStyle =
    "bg-[#393E46] py-4 rounded-lg font-bold text-xl cursor-pointer shadow-md shadow-black hover:bg-gray-500 transition ";

  const operatorButtonStyle =
    "bg-[#1B56FD] py-2 rounded-lg  font-bold text-xl cursor-pointer shadow-md shadow-black hover:bg-blue-500 transition ";

  return (
    <>
      <div className="flex bg-blue-300 min-h-screen justify-center items-center">
        <div className="bg-[#131a20] px-10 py-8 pt-15 rounded-xl w-100 shadow-xl text-white">
          <div className="my-3 text-right text-3xl overflow-hidden w-full">
            {input || 0}
            <hr className="border-gray-400" />
            <div className="grid grid-cols-4 gap-3 mt-5">
              <button onClick={handleClear} className={operatorButtonStyle}>
                AC
              </button>
              <button
                onClick={() => handleClick("%")}
                className={operatorButtonStyle}
              >
                %
              </button>
              <button
                onClick={handleBackSpace}
                className={`pl-4 ${operatorButtonStyle}`}
              >
                <Delete size={40} />
              </button>
              <button
                onClick={() => handleClick("/")}
                className={operatorButtonStyle}
              >
                /
              </button>

              <button onClick={() => handleClick("7")} className={buttonStyle}>
                7
              </button>
              <button onClick={() => handleClick("8")} className={buttonStyle}>
                8
              </button>
              <button onClick={() => handleClick("9")} className={buttonStyle}>
                9
              </button>
              <button
                onClick={() => handleClick("*")}
                className={operatorButtonStyle}
              >
                x
              </button>

              <button onClick={() => handleClick("4")} className={buttonStyle}>
                4
              </button>
              <button onClick={() => handleClick("5")} className={buttonStyle}>
                5
              </button>
              <button onClick={() => handleClick("6")} className={buttonStyle}>
                6
              </button>
              <button
                onClick={() => handleClick("-")}
                className={operatorButtonStyle}
              >
                -
              </button>

              <button onClick={() => handleClick("1")} className={buttonStyle}>
                1
              </button>
              <button onClick={() => handleClick("2")} className={buttonStyle}>
                2
              </button>
              <button onClick={() => handleClick("3")} className={buttonStyle}>
                3
              </button>
              <button
                onClick={() => handleClick("+")}
                className={operatorButtonStyle}
              >
                +
              </button>

              <button
                onClick={() => handleClick("0")}
                className={`col-span-2 ${buttonStyle}`}
              >
                0
              </button>
              <button onClick={() => handleClick(".")} className={buttonStyle}>
                .
              </button>
              <button onClick={handleResult} className={operatorButtonStyle}>
                =
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
