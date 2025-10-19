import { createApi, fetchBaseQuery, retry } from "@reduxjs/toolkit/query/react";
import config from "../../../config/config";
import { getToken } from "../../../utils/localStorageMethods";

const apiUrl = config.Url;

// Create a baseQuery with auth headers
const baseQuery = fetchBaseQuery({
  baseUrl: `${apiUrl}/v1/school`,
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

export const VendorSlice = createApi({
  reducerPath: "VendorSlice",
  baseQuery: baseQueryWithRetry,
  tagTypes: ["Vendor"],
  endpoints: (builder) => ({
    // GET all Vendors with filters
    getAllVendors: builder.query({
      query: ({ page = 1, limit = 10, search }) => {
        const params = new URLSearchParams();

        params.append("page", page);
        params.append("limit", limit);

        if (search) params.append("search", search);

        return `/get-vendors?${params.toString()}`;
      },
      providesTags: ["Vendor"],
    }),
    // GET vehicle by vendor ID
    getVendorDetails: builder.query({
      query: (id) => `get-vehicles/${id}`,
      providesTags: ["Vendor"],
    }),
    getBusFee: builder.mutation({
      query: (data) => ({
        url: "get-bus-fee",
        method: "POST",
        body: data,
      }),
      // invalidatesTags: ["Vendor"],
    }),
  }),
});
// Export hooks for usage in components
export const {
  useGetAllVendorsQuery,
  useGetVendorDetailsQuery,
  useGetBusFeeMutation,
} = VendorSlice;
