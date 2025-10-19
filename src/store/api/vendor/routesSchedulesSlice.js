import { createApi, fetchBaseQuery, retry } from "@reduxjs/toolkit/query/react";
import config from "../../../config/config";
import { getToken } from "../../../utils/localStorageMethods";

const apiUrl = config.Url;

// Create a baseQuery with auth headers
const baseQuery = fetchBaseQuery({
  baseUrl: `${apiUrl}/v1/routesSchedules`,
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

export const routesSchedulesSlice = createApi({
  reducerPath: "routesSchedulesSlice",
  baseQuery: baseQueryWithRetry,
  tagTypes: ["routesSchedules"],
  endpoints: (builder) => ({
    // GET all routesSchedules with filters

    getAllRoutesSchedules: builder.query({
      query: ({ page, limit, search }) => {
        const params = new URLSearchParams();

        if (page) params.append("page", page);
        if (limit) params.append("limit", limit);
        if (search) params.append("search", search);

        const queryString = params.toString();
        return queryString ? `?${queryString}` : "";
      },
      providesTags: ["routesSchedules"],
    }),

    // GET details of a single vehicle by ID
    getRoutesSchedulesDetails: builder.query({
      query: (id) => `${id}`,
      providesTags: ["routesSchedules"],
    }),

    // POST a new vehicle
    addRoutesSchedules: builder.mutation({
      query: (data) => ({
        url: "",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["routesSchedules"],
    }),

    // PUT update vehicle by ID
    updateRoutesSchedules: builder.mutation({
      query: ({ data, id }) => ({
        url: `${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["routesSchedules"],
    }),

    // DELETE a vehicle
    deleteRoutesSchedules: builder.mutation({
      query: (id) => ({
        url: `${id}`,
        method: "Delete",
      }),
      invalidatesTags: ["routesSchedules"],
    }),
  }),
});
// Export hooks for usage in components
export const {
  useGetAllRoutesSchedulesQuery,
  useAddRoutesSchedulesMutation,
  useUpdateRoutesSchedulesMutation,
  useDeleteRoutesSchedulesMutation,
  useGetRoutesSchedulesDetailsQuery,
} = routesSchedulesSlice;
