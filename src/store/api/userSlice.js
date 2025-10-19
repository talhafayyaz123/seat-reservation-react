import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import config from "../../config/config";
import { getToken } from "../../utils/localStorageMethods";

const apiUrl = config.Url;

export const userSlice = createApi({
  reducerPath: "userSlice",
  baseQuery: fetchBaseQuery({
    baseUrl: `${apiUrl}/v1/user`,
    credentials: "include",
    prepareHeaders: (headers) => {
      const token = getToken(); // Get token from cookies
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["users"],
  endpoints: (builder) => ({
    getAllUsers: builder.query({
      query: ({ page = 1, limit = 10, role, email, active ,exclude=false}) => {
        const params = new URLSearchParams();

        params.append("page", page);
        params.append("limit", limit);

        if (role) params.append("role", role);
        if (email) params.append("email", email);
         if (exclude) params.append("exclude", exclude);
        if (active && active === "yes") params.append("active", true);
        else if (active && active === "no") params.append("active", false);

        return `?${params.toString()}`;
      },
      providesTags: ["users"],
    }),
    getUserDetails: builder.query({
      query: (id) => id,
      providesTags: ["users"],
    }),
    createUser: builder.mutation({
      query: (data) => ({
        url: "register",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["users"],
    }),
    updateUser: builder.mutation({
      query: ({ data, id }) => ({
        url: `/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["users"],
    }),
    deleteSingleUser: builder.mutation({
      query: (id) => ({
        url: `${id}`,
        method: "Delete",
      }),
      invalidatesTags: ["users"],
    }),
    deleteMultiUser: builder.mutation({
      query: (data) => ({
        url: "bulk-delete",
        method: "Post",
        body: data,
      }),
      invalidatesTags: ["users"],
    }),
    updateProfile: builder.mutation({
      query: ({ data, id }) => ({
        url: `${id}`,
        method: "PUT",
        body: data,
      }),
    }),

    activateMultiUser: builder.mutation({
      query: (data) => ({
        url: "active",
        method: "Post",
        body: data,
      }),
      invalidatesTags: ["users"],
    }),
  }),
});

export const {
  useGetAllUsersQuery,
  useGetUserDetailsQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useUpdateProfileMutation,
  useDeleteSingleUserMutation,
  useDeleteMultiUserMutation,
  useActivateMultiUserMutation,
} = userSlice;
