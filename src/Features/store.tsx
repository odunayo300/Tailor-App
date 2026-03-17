import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "./api/apiSlice";
import clientReducer from "./client/clientSlice";

const store = configureStore({
  reducer: {
    clientMeasurements: clientReducer,
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  // and other useful features of `rtk-query`.
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
});

export default store;
