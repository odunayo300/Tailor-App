import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.API_BASE_URL || "http://10.23.221.209:3000/",
  }),
  tagTypes: ["Catalogue", "Invoice", "Profile"],
  endpoints: (build) => ({}),
});
