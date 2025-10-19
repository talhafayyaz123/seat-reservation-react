import { createApi, fetchBaseQuery, retry } from "@reduxjs/toolkit/query/react";
import config from "../../../config/config";
import { getToken } from "../../../utils/localStorageMethods";

const apiUrl = config.Url;

// Create a baseQuery with auth headers
const baseQuery = fetchBaseQuery({
  baseUrl: `${apiUrl}/v1/maintenance`,
  credentials: "include",
  prepareHeaders: (headers) => {
    const token = getToken();
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});
// Wrap the baseQuery with retry logic
const baseQueryWithRetry = retry(baseQuery, { maxRetries: 3 });

export const maintainanceSlice = createApi({
  reducerPath: "maintainanceSlice",
  baseQuery: baseQueryWithRetry,
  tagTypes: ["maintainanceSlice"],
  endpoints: (builder) => ({
    // GET all routesSchedules with filters

    getAllMaintainance: builder.query({
      query: ({ page, limit, search }) => {
        const params = new URLSearchParams();

        if (page) params.append("page", page);
        if (limit) params.append("limit", limit);
        if (search) params.append("search", search);

        const queryString = params.toString();
        return queryString ? `?${queryString}` : "";
      },
      providesTags: ["maintainanceSlice"],
    }),

    // GET details of a single vehicle by ID
    getMaintainanceDetails: builder.query({
      query: (id) => `${id}`,
      providesTags: ["maintainanceSlice"],
    }),

    // POST a new vehicle
    addMaintainance: builder.mutation({
      query: (data) => ({
        url: "",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["maintainanceSlice"],
    }),

    // PUT update vehicle by ID
    updateMaintainance: builder.mutation({
      query: ({ data, id }) => ({
        url: `${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["maintainanceSlice"],
    }),

    // DELETE a vehicle
    deleteMaintainance: builder.mutation({
      query: (id) => ({
        url: `${id}`,
        method: "Delete",
      }),
      invalidatesTags: ["maintainanceSlice"],
    }),
  }),
});
// Export hooks for usage in components
export const {
  useGetAllMaintainanceQuery,
  useAddMaintainanceMutation,
  useUpdateMaintainanceMutation,
  useDeleteMaintainanceMutation,
  useGetMaintainanceDetailsQuery,
} = maintainanceSlice;
