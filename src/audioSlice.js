import { createSlice } from "@reduxjs/toolkit";
import initialState from "./initialState";
import { setSession } from "./sessionSlice";
import { setBreak } from "./breakSlice";

export const audioSlice = createSlice({
  name: "audioSlice",
  initialState,
  reducers: {
    playAudio: (state, action) => {},
    resetAudio: (state, action) => {
      return initialState;
    },
  },
});

export const { playAudio, resteAudio } = audioSlice.actions;

export default audioSlice.reducer;
