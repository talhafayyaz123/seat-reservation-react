import { createApi, fetchBaseQuery, retry } from "@reduxjs/toolkit/query/react";
import config from "../../../config/config";
import { getToken } from "../../../utils/localStorageMethods";

const apiUrl = config.Url;

// Create a baseQuery with auth headers
const baseQuery = fetchBaseQuery({
  baseUrl: `${apiUrl}/v1/vehicle`,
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

export const vehiclesSlice = createApi({
  reducerPath: "vehiclesSlice",
  baseQuery: baseQueryWithRetry,
  tagTypes: ["vehicles"],
  endpoints: (builder) => ({
    // GET all vehicles with filters
    getAllVehicles: builder.query({
      query: ({ page, limit, make_id, color_id, vehicle_type_id, search }) => {
        const params = new URLSearchParams();

        if (page) params.append("page", page);
        if (limit) params.append("limit", limit);

        if (make_id) params.append("make_id", make_id);
        if (color_id) params.append("color_id", color_id);
        if (vehicle_type_id) params.append("vehicle_type_id", vehicle_type_id);
        if (search) params.append("search", search);

        const queryString = params.toString();
        return queryString ? `?${queryString}` : "";
      },
      providesTags: ["vehicles"],
    }),

    // Get All Admin Vehicles
    getAllAdminVehicles: builder.query({
      query: ({ page, limit, make_id, color_id, vehicle_type_id, search }) => {
        const params = new URLSearchParams();

        if (page) params.append("page", page);
        if (limit) params.append("limit", limit);

        if (make_id) params.append("make_id", make_id);
        if (color_id) params.append("color_id", color_id);
        if (vehicle_type_id) params.append("vehicle_type_id", vehicle_type_id);
        if (search) params.append("search", search);

        const queryString = params.toString();
        return `/all-vehicles?${queryString}`;
      },
      providesTags: ["vehicles"],
    }),
    // GET details of a single vehicle by ID
    getVehicleDetails: builder.query({
      query: (id) => `${id}`,
      providesTags: ["vehicles"],
    }),
    // POST a new vehicle
    addVehicles: builder.mutation({
      query: (data) => ({
        url: "",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["vehicles"],
    }),
    // PUT update vehicle by ID
    updateVehicles: builder.mutation({
      query: ({ data, id }) => ({
        url: `${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["vehicles"],
    }),
    // DELETE a vehicle
    deleteVehicle: builder.mutation({
      query: (id) => ({
        url: `${id}`,
        method: "Delete",
      }),
      invalidatesTags: ["vehicles"],
    }),
  }),
});
// Export hooks for usage in components
export const {
  useGetAllVehiclesQuery,
  useGetAllAdminVehiclesQuery,
  useGetVehicleDetailsQuery,
  useAddVehiclesMutation,
  useUpdateVehiclesMutation,
  useDeleteVehicleMutation,
} = vehiclesSlice;
