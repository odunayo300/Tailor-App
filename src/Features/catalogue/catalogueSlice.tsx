import { apiSlice } from "../api/apiSlice";

export const extendApiSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getCatalogueData: build.query({
      query: () => "/catalogue",
      transformResponse: (responseData) => {
        return responseData;
      },
      providesTags: ["Catalogue"],
    }),

    addCatalogue: build.mutation({
      query: (newCatalogue) => ({
        url: "/catalogue",
        method: "POST",
        body: newCatalogue,
      }),
      invalidatesTags: ["Catalogue"],
    }),

    deleteCatalogue: build.mutation({
      query: ({ id }) => ({
        url: `/catalogue${id}`,
        method: "DELETE",
        // body: id
      }),
      invalidatesTags: ["Catalogue"],
    }),
  }),
});

export const {
  useGetCatalogueDataQuery,
  useAddCatalogueMutation,
  useDeleteCatalogueMutation,
} = extendApiSlice;
