import { createSlice } from "@reduxjs/toolkit";
import initialState from "./initialState";
import { setSession } from "./sessionSlice";
import { setBreak } from "./breakSlice";

export const controlsSlice = createSlice({
  name: "controls",
  initialState,
  reducers: {
    setControls: (state = initialState, action) => {
      switch (action.payload.type) {
        case "PLAY":
          return {
            ...state,
            remainingTime: action.payload.value - 1000,
            isRunning: true,
          };
        case "PAUSE":
          return {
            ...state,
            isRunning: false,
            remainingTime: state.remainingTime,
          };
        case "BREAK":
          return {
            ...state,
            remainingTime: state.breakLength,
            isSession: false,
          };
        case "REPLAY":
          return {
            ...state,
            remainingTime: action.payload.value,
            isSession: true,
          };
        case "RESET":
          return { ...initialState, resetAudio: true };
        default:
          return state;
      }
    },
  },
  extraReducers: (builder) => {
    (builder.addCase(setSession, (state, action) => {
      switch (action.payload) {
        case "INCREMENT":
          if (state.remainingTime < 3600000) {
            return { ...state, remainingTime: state.remainingTime + 60000 };
          } else {
            return { ...state, remainingTime: state.remainingTime };
          }

        case "DECREMENT":
          if (state.remainingTime > 60000) {
            return { ...state, remainingTime: state.remainingTime - 60000 };
          } else {
            return { ...state, remainingTime: state.remainingTime };
          }

        default:
          return initialState;
      }
    }),
      builder.addCase(setBreak, (state, action) => {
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
      }));
  },
});

export const { setControls } = controlsSlice.actions;

export default controlsSlice.reducer;
