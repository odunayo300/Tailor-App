import { createSelector } from "@reduxjs/toolkit";
import { ProfileItems } from "../../app/invoiceDetails/[id]";
import { apiSlice } from "../api/apiSlice";

export const profileApiSlice = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    getProfile: build.query<ProfileItems, void>({
      query: () => "profile",
      keepUnusedDataFor: 60 * 60 * 5, // 5 hours
      providesTags: (_result, _error, _arg) => [
        { type: "Profile", id: "PROFILE" },
      ],
    }),
    updateProfile: build.mutation({
      query: (data) => ({
        url: "/profile",
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (_result, _error, _arg) => [
        { type: "Profile", id: "PROFILE" },
      ],
    }),
  }),
});

const selectProfileResult =
  profileApiSlice.endpoints.getProfile.select(undefined);

export const selectProfileData = createSelector(
  selectProfileResult,
  (profileResult) => profileResult.data ?? null,
);

export const selectAllProfile = createSelector(
  selectProfileData,
  (profileData) => profileData,
);

export const { useGetProfileQuery, useUpdateProfileMutation } = profileApiSlice;
