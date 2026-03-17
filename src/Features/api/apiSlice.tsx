import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: "http://10.226.2.129:3500/" }),
  tagTypes: ["Catalogue"],
  endpoints: (build) => ({}),
});
