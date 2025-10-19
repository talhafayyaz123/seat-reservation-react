import { createApi, fetchBaseQuery, retry } from "@reduxjs/toolkit/query/react";
import config from "../../../config/config";
import { getToken } from "../../../utils/localStorageMethods";

const apiUrl = config.Url;

// Create a baseQuery with auth headers
const baseQuery = fetchBaseQuery({
  baseUrl: `${apiUrl}/v1/driver`,
  credentials: "include",
  prepareHeaders: (headers) => {
    const token = getToken(); // Get token from cookies or storage
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

// Wrap the baseQuery with retry logic
const baseQueryWithRetry = retry(baseQuery, { maxRetries: 3 });

export const driversSlice = createApi({
  reducerPath: "driversSlice",
  baseQuery: baseQueryWithRetry,
  tagTypes: ["drivers"],
  endpoints: (builder) => ({
    // GET Drivers List
    getDrivers: builder.query({
      query: ({ page, limit, search, duty_status, shift_type }) => {
        const params = new URLSearchParams();

        if (page) params.append("page", page);
        if (limit) params.append("limit", limit);

        if (search) params.append("search", search);
        if (duty_status) params.append("duty_status", duty_status);
        if (shift_type) params.append("shift_type", shift_type);

        const queryString = params.toString();
        return queryString ? `get-drivers?${queryString}` : "get-drivers";
      },
      providesTags: ["drivers"],
    }),
    getDriverDetails: builder.query({
      query: (id) => `${id}`,
      providesTags: ["drivers"],
    }),
    // Create New Driver
    createDriver: builder.mutation({
      query: (data) => ({
        url: "",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["drivers"],
    }),
    // Update Driver
    updateDriver: builder.mutation({
      query: ({ data, id }) => ({
        url: `${id}`,
        method: "Put",
        body: data,
      }),
      invalidatesTags: ["drivers"],
    }),
    // DELETE a Driver
    deleteDriver: builder.mutation({
      query: (id) => ({
        url: `${id}`,
        method: "Delete",
      }),
      invalidatesTags: ["drivers"],
    }),
  }),
});

export const {
  useGetDriversQuery,
  useGetDriverDetailsQuery,
  useCreateDriverMutation,
  useUpdateDriverMutation,
  useDeleteDriverMutation,
} = driversSlice;
