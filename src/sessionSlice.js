import { createSlice } from "@reduxjs/toolkit";
import { setControls } from "./controlsSlice";
import initialState from "./initialState";

export const sessionSlice = createSlice({
  name: "session",
  initialState,
  reducers: {
    setSession: (state, action) => {
      switch (action.payload) {
        case "INCREMENT":
          if (state.sessionLength < 3600000) {
            return {
              ...state,
              sessionLength: state.sessionLength + 60000,
            };
          }
          return { ...state, sessionLength: state.sessionLength };
        case "DECREMENT":
          if (state.sessionLength > 60000) {
            return {
              ...state,
              sessionLength: state.sessionLength - 60000,
            };
          }
          return { ...state, sessionLength: state.sessionLength };
        case "RESET":
          return initialState;
        default:
          return initialState;
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(setControls, (state, action) => {
      // console.log({ ...action });
      if (action.payload && action.payload.type === "RESET") {
        return initialState;
      }
      return state;
    });
  },
});

export const { setSession } = sessionSlice.actions;

export default sessionSlice.reducer;
