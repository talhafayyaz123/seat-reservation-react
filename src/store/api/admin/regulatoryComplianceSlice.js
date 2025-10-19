import { createApi, fetchBaseQuery, retry } from "@reduxjs/toolkit/query/react";
import config from "../../../config/config";
import { getToken } from "../../../utils/localStorageMethods";

const apiUrl = config.Url;

// Create a baseQuery with auth headers
const baseQuery = fetchBaseQuery({
  baseUrl: `${apiUrl}/v1/compliance`,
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

export const adminRegulatoryComplianceSlice = createApi({
  reducerPath: "adminRegulatoryComplianceSlice",
  baseQuery: baseQueryWithRetry,
  tagTypes: ["regulatoryCompliance"],
  endpoints: (builder) => ({
    // GET regulatory Compliance List
    getRegulatoryCompliance: builder.query({
      query: ({ page, limit, search, endPoint = "", method = "Get" }) => {
        const params = new URLSearchParams();

        if (page) params.append("page", page);
        if (limit) params.append("limit", limit);
        if (search) params.append("search", search);

        const queryString = params.toString();
        const url = queryString ? `${endPoint}?${queryString}` : endPoint;

        return {
          url,
          method, // Ensure it's uppercase: GET, POST, etc.
        };
      },
      providesTags: ["regulatoryCompliance"],
    }),
    changeRegulatoryComplianceStatus: builder.mutation({
      query: ({ data, id }) => ({
        url: `/update-status/${id}`,
        method: "put",
        body: data,
      }),
      invalidatesTags: ["regulatoryCompliance"],
    }),
  }),
});

export const {
  useGetRegulatoryComplianceQuery,
  useChangeRegulatoryComplianceStatusMutation,
} = adminRegulatoryComplianceSlice;
