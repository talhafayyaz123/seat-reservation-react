import { createApi, fetchBaseQuery, retry } from "@reduxjs/toolkit/query/react";
import config from "../../config/config";
import { getToken } from "../../utils/localStorageMethods";

const apiUrl = config.Url;

const baseQuery = fetchBaseQuery({
  baseUrl: `${apiUrl}/v1/`,
  credentials: "include",
  prepareHeaders: (headers) => {
    const token = getToken();
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

const baseQueryWithRetry = retry(baseQuery, { maxRetries: 3 });

export const configurationSlice = createApi({
  reducerPath: "configurationSlice",
  baseQuery: baseQueryWithRetry,
  tagTypes: ["configurations"],
  endpoints: (builder) => ({
    // GET All Records
    getData: builder.query({
      query: ({ page, limit, search, endPoint }) => {
        const params = new URLSearchParams();

        if (page) params.append("page", page);
        if (limit) params.append("limit", limit);
        if (search) params.append("search", search);

        const queryString = params.toString();
        return queryString ? `${endPoint}?${queryString}` : endPoint;
      },
      providesTags: ["configurations"],
    }),
    // GET Record Details By ID
    getDetails: builder.query({
      query: ({ id, endPoint }) => `${endPoint}/${id}`,
      providesTags: ["configurations"],
    }),
    // GET Country States List
    getCountryStates: builder.query({
      query: (id) => `state?country=${id}`,
      providesTags: ["configurations"],
    }),
    // GET Model List by make id
    getModels: builder.query({
      query: (id) => `vehicle-model?make=${id}`,
      providesTags: ["configurations"],
    }),
    // Create Record
    create: builder.mutation({
      query: ({ data, endPoint }) => ({
        url: endPoint,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["configurations"],
    }),

    // UPDATE Record
    update: builder.mutation({
      query: ({ data, endPoint }) => ({
        url: `${endPoint}/${data.id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["configurations"],
    }),

    // DELETE Single Record
    deleteRecord: builder.mutation({
      query: ({ id, endPoint }) => ({
        url: `${endPoint}/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["configurations"],
    }),

    // Create Record
    sendMessage: builder.mutation({
      query: (data) => ({
        url: "support",
        method: "POST",
        body: data,
      }),
    }),
  }),
});

// Export hooks for usage in components
export const {
  useGetDataQuery,
  useGetCountryStatesQuery,
  useGetModelsQuery,
  useCreateMutation,
  useGetDetailsQuery,
  useUpdateMutation,
  useDeleteRecordMutation,
  useSendMessageMutation,
} = configurationSlice;
