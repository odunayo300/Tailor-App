import { invoiceItem } from "@/src/app/invoice";
import { invoiceDetails } from "@/src/app/invoiceDetails/[id]";
import {
  createEntityAdapter,
  createSelector,
  EntityAdapter,
  EntityState,
} from "@reduxjs/toolkit";
import { apiSlice } from "../api/apiSlice";

const invoiceAdapter = createEntityAdapter() as EntityAdapter<
  invoiceItem,
  string
>;

const initialState = invoiceAdapter.getInitialState();

export const invoiceApiSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getInvoiceData: build.query<EntityState<invoiceItem, string>, void>({
      query: () => "/invoice",
      providesTags: (result, _error, _arg) =>
        result
          ? [
              ...result.ids.map((id) => ({ type: "Invoice" as const, id })),
              { type: "Invoice", id: "LIST" },
            ]
          : [{ type: "Invoice", id: "LIST" }],
      transformResponse: (response: invoiceItem[]) => {
        return invoiceAdapter.setAll(initialState, response);
      },
    }),

    getInvoiceById: build.query<invoiceDetails, string>({
      query: (invoiceId) => `invoice/${invoiceId}`,
      providesTags: (_result, _error, invoiceId) => [
        { type: "Invoice", id: invoiceId },
      ],
    }),

    addInvoice: build.mutation({
      query: (newInvoice) => ({
        url: "/invoice",
        method: "POST",
        body: newInvoice,
      }),
      invalidatesTags: (_result, _error, _arg) => [
        { type: "Invoice", id: "LIST" },
      ],
    }),
    deleteInvoice: build.mutation({
      query: ({ id }) => ({
        url: `/invoice/${id}`,
        method: "DELETE",
        // body: id
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "Invoice", id },
        { type: "Invoice", id: "LIST" },
      ],
    }),
  }),
});

const selectInvoiceResult =
  invoiceApiSlice.endpoints.getInvoiceData.select(undefined);

const selectInvoiceData = createSelector(
  selectInvoiceResult,
  (invoiceResult) => invoiceResult.data ?? initialState,
);

export const {
  selectAll: selectAllInvoice,
  selectById: selectInvoiceById,
  selectIds: selectInvoiceIds,
} = invoiceAdapter.getSelectors(selectInvoiceData);

export const {
  useGetInvoiceDataQuery,
  useGetInvoiceByIdQuery,
  useAddInvoiceMutation,
  useDeleteInvoiceMutation,
} = invoiceApiSlice;
