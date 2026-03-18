import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  display: "0",
  stringMath: "0",
};

export const calculatorSlice = createSlice({
  name: "calculator",
  initialState,
  reducers: {
    setDisplay: (state, action) => {
      let mathExp = "";
      let display = "";
      switch (true) {
        case state.stringMath === "0":
          if (action.payload == ".") {
            mathExp = state.stringMath + action.payload;
          } else if (
            action.payload.match(/[0-9]/) ||
            action.payload.match(/-/)
          ) {
            mathExp = action.payload;
          } else {
            mathExp = state.stringMath;
          }
          display = mathExp;
          break;
        case action.payload.match(/[0-9]/) !== null:
          mathExp = state.stringMath + action.payload;
          if (state.display.match(/^[+-/*]$/)) {
            display = action.payload;
          } else {
            display = state.display + action.payload;
          }
          break;
        case action.payload === ".":
          if (state.display.match(/.+\..*/)) {
            mathExp = state.stringMath;
            display = state.display;
          } else {
            mathExp = state.stringMath + action.payload;
            display = state.display + action.payload;
          }
          break;
        case action.payload.match(/[+-/*]/) !== null:
          if (!state.stringMath.match(/[+-/*]$/)) {
            mathExp = state.stringMath + action.payload;
          } else {
            if (state.stringMath.match(/[*/]$/) && action.payload === "-") {
              mathExp = state.stringMath + action.payload;
            } else if (state.stringMath.match(/[*/][-]$/)) {
              mathExp = state.stringMath.slice(0, -2) + action.payload;
            } else {
              mathExp = state.stringMath.slice(0, -1) + action.payload;
            }
          }
          display = action.payload;
          break;
      }
      console.log("display: ", display, mathExp);
      return {
        display: display,
        stringMath: mathExp,
      };
    },
    clear: (state) => {
      Object.assign(state, initialState);
    },
    getResult: (state) => {
      console.log("from getResult: ", state.stringMath);
      const newStringMath = eval(state.stringMath);
      return { stringMath: String(newStringMath), display: newStringMath };
    },
  },
});

export const { setDisplay, clear, getResult } = calculatorSlice.actions;

export default calculatorSlice.reducer;
