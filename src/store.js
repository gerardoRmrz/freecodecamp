import { configureStore } from "@reduxjs/toolkit";
import sessionReducer from "./sessionSlice";
import breakReducer from "./breakSlice";
import controlsReducer from "./controlsSlice";

export default configureStore({
  reducer: {
    session: sessionReducer,
    break: breakReducer,
    controls: controlsReducer,
  },
});
