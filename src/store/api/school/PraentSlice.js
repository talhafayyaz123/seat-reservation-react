import { createApi, fetchBaseQuery, retry } from "@reduxjs/toolkit/query/react";
import config from "../../../config/config";
import { getToken } from "../../../utils/localStorageMethods";

const apiUrl = config.Url;

// Create a baseQuery with auth headers
const baseQuery = fetchBaseQuery({
  baseUrl: `${apiUrl}/v1/parent`,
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

export const PraentSlice = createApi({
  reducerPath: "PraentSlice",
  baseQuery: baseQueryWithRetry,
  tagTypes: ["Praent"],
  endpoints: (builder) => ({
    // GET all Parents with filters
    getAllParents: builder.query({
      query: ({ page = 1, limit = 10, search }) => {
        const params = new URLSearchParams();

        params.append("page", page);
        params.append("limit", limit);

        if (search) params.append("search", search);

        return `?${params.toString()}`;
      },
      providesTags: ["Praent"],
    }),
    // GET Praent by ID and child list
    getRecordDetails: builder.query({
      query: (endPoint) => endPoint,
      providesTags: ["Praent"],
    }),
    // Create New Parent with Child
    createRecord: builder.mutation({
      query: ({ data, endPoint }) => ({
        url: endPoint,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Praent"],
    }),
    // Update Praent
    updateRecord: builder.mutation({
      query: ({ data, endPoint }) => ({
        url: endPoint,
        method: "Put",
        body: data,
      }),
      invalidatesTags: ["Praent"],
    }),
    // DELETE a Praent / Student
    deleteRecord: builder.mutation({
      query: (endPoint) => ({
        url: endPoint,
        method: "Delete",
      }),
      invalidatesTags: ["Praent"],
    }),
  }),
});
// Export hooks for usage in components
export const {
  useGetAllParentsQuery,
  useGetRecordDetailsQuery,
  useCreateRecordMutation,
  useUpdateRecordMutation,
  useDeleteRecordMutation,
} = PraentSlice;
