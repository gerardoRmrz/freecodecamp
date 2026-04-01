import { createSlice } from "@reduxjs/toolkit";
import { setControls } from "./controlsSlice";
import initialState from "./initialState";

export const breakSlice = createSlice({
  name: "break",
  initialState,
  reducers: {
    setBreak: (state, action) => {
      switch (action.payload) {
        case "INCREMENT":
          if (state.breakLength < 3600000) {
            return { ...state, breakLength: state.breakLength + 60000 };
          }
          return { ...state, breakLength: state.breakLength };
        case "DECREMENT":
          if (state.breakLength > 60000) {
            return { ...state, breakLength: state.breakLength - 60000 };
          }
          return { ...state, breakLength: state.breakLength };
        case "RESET":
          return initialState;
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(setControls, (state, action) => {
      if (action.payload && action.payload.type === "RESET") {
        return initialState;
      }
    });
  },
});

export const { setBreak } = breakSlice.actions;

export default breakSlice.reducer;
