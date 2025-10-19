import { createApi, fetchBaseQuery, retry } from "@reduxjs/toolkit/query/react";
import config from "../../../config/config";
import { getToken } from "../../../utils/localStorageMethods";

const apiUrl = config.Url;

// Create a baseQuery with auth headers
const baseQuery = fetchBaseQuery({
  baseUrl: `${apiUrl}/v1/reservations`,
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
// const baseQueryWithRetry = retry(baseQuery, { maxRetries: 1 });

export const ReservationSlice = createApi({
  reducerPath: "ReservationSlice",
  baseQuery: baseQuery,
  tagTypes: ["reservations"],
  endpoints: (builder) => ({
    // GET all reservations with filters
    getAllReservations: builder.query({
      query: ({ page = 1, limit = 10, search, endPoint }) => {
        const params = new URLSearchParams();

        params.append("page", page);
        params.append("limit", limit);

        if (search) params.append("search", search);

        return `${endPoint}?${params.toString()}`;
      },
      providesTags: ["reservations"],
    }),
    // GET vehicle by vendor ID
    getVendorDetails: builder.query({
      query: (id) => `/${id}`,
      providesTags: ["Vendor"],
    }),
    // school make reservation
    createReservation: builder.mutation({
      query: (data) => ({
        url: "",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["reservations"],
    }),
    // vendor assing reservation to Driver
    assignReservation: builder.mutation({
      query: ({ data, id }) => ({
        url: `/${id}/assign-reservation`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["reservations"],
    }),
    // Update reservation
    updateReservation: builder.mutation({
      query: ({ data, id }) => ({
        url: `/${id}`,
        method: "Put",
        body: data,
      }),
      invalidatesTags: ["reservations"],
    }),
    // DELETE a reservation
    deleteReservation: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "Delete",
      }),
      invalidatesTags: ["reservations"],
    }),
  }),
});
// Export hooks for usage in components
export const {
  useGetAllReservationsQuery,
  useCreateReservationMutation,
  useDeleteReservationMutation,
  useUpdateReservationMutation,
  useAssignReservationMutation,
} = ReservationSlice;
