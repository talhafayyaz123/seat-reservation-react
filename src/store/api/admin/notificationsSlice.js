import config from "../../../config/config";
import { createApi, fetchBaseQuery, retry } from "@reduxjs/toolkit/query/react";
import { getToken } from "../../../utils/localStorageMethods";

const apiUrl = config.Url;

// Create a baseQuery with auth headers
const baseQuery = fetchBaseQuery({
  baseUrl: `${apiUrl}/v1/notification`, 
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

export const notificationsSlice = createApi({
  reducerPath: "notificationsSlice",
  baseQuery: baseQueryWithRetry,
  tagTypes: ["notifications"], 
  endpoints: (builder) => ({
    // Get All Admin Notifications
    getAllAdminNotifications: builder.query({
      query: ({ page, limit, search ,type}) => {
        const params = new URLSearchParams();
        if (page) params.append("page", page);
        if (limit) params.append("limit", limit);
        if (search) params.append("search", search);
        if (type) params.append("type", type);
        const queryString = params.toString();
        return `/get-admin-notifications?${queryString}`;
      },
      providesTags: ["notifications"],
    }),
    markNotificationsAsSeen: builder.mutation({
      query: (notificationIds) => ({
        url: "/mark-as-seen",
        method: "POST",
        body: { notificationIds },
      }),
      invalidatesTags: ["notifications"],
    }),
     
  }),
});

// Export hooks for usage in components
export const {
  useGetAllAdminNotificationsQuery,
  useMarkNotificationsAsSeenMutation,
 
} = notificationsSlice;