import { catalogueItem } from "../../app/catalogue";
import { apiSlice } from "../api/apiSlice";

export const catalogueApiSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getCatalogueData: build.query<catalogueItem[], void>({
      query: () => "/catalogue",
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
        url: `/catalogue/${id}`,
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
} = catalogueApiSlice;
