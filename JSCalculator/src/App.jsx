import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setDisplay, clear, getResult } from "./calculatorSlice";

import "./App.css";

function App() {
  const dispatch = useDispatch();

  let display = useSelector((state) => {
    return state.calculator.display;
  });
  let mathExp = useSelector((state) => {
    return state.calculator.stringMath;
  });
  let former = useSelector((state) => {
    return state.calculator.former;
  });

  useEffect(() => {
    dispatch(setDisplay("0"));
  }, []);

  const setDisplayFunc = (value) => {
    dispatch(setDisplay(value));
    console.log(display, former, mathExp);
  };

  const buttons = [
    { id: "clear", value: "AC", function: () => dispatch(clear()) },
    { id: "divide", value: "/", function: () => setDisplayFunc("/") },
    { id: "multiply", value: "*", function: () => setDisplayFunc("*") },
    {
      id: "seven",
      value: "7",
      function: () => setDisplayFunc("7"),
    },
    {
      id: "eight",
      value: "8",
      function: () => setDisplayFunc("8"),
    },
    {
      id: "nine",
      value: "9",
      function: () => setDisplayFunc("9"),
    },
    { id: "subtract", value: "-", function: () => setDisplayFunc("-") },
    {
      id: "four",
      value: "4",
      function: () => setDisplayFunc("4"),
    },
    {
      id: "five",
      value: "5",
      function: () => setDisplayFunc("5"),
    },
    {
      id: "six",
      value: "6",
      function: () => setDisplayFunc("6"),
    },
    { id: "add", value: "+", function: () => setDisplayFunc("+") },
    {
      id: "one",
      value: "1",
      function: () => setDisplayFunc("1"),
    },
    {
      id: "two",
      value: "2",
      function: () => setDisplayFunc("2"),
    },
    {
      id: "three",
      value: "3",
      function: () => setDisplayFunc("3"),
    },
    { id: "equals", value: "=", function: () => dispatch(getResult()) },
    {
      id: "zero",
      value: "0",
      function: () => setDisplayFunc("0"),
    },
    {
      id: "decimal",
      value: ".",
      function: () => setDisplayFunc("."),
    },
  ];

  const keyPad = () => {
    const buttonsClass = (index) => [`item${index}`, "buttons"].join(" ");
    return buttons.map((button, index) => (
      <button
        id={button.id}
        key={button.id}
        className={buttonsClass(index)}
        onClick={button.function}
      >
        {button.value}
      </button>
    ));
  };

  return (
    <>
      <section id="display-section">
        <p id="display">{display}</p>
      </section>
      <section id="keypad-section">{keyPad()}</section>
    </>
  );
}

export default App;
