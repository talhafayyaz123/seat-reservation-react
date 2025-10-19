import { persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { authSlice } from "./api/authSlice";
import { userReducer } from "./reducer/UserReducer";
import { userSlice } from "./api/userSlice";
import { configurationSlice } from "./api/configurationSlice";
import { vehiclesSlice } from "./api/vendor/vehiclesSlice";
import { driversSlice } from "./api/vendor/driversSlice";
import { VendorSlice } from "./api/school/VendorSlice";
import { ReservationSlice } from "./api/school/ReservationSlice";
import { PraentSlice } from "./api/school/PraentSlice";
import { routesSchedulesSlice } from "./api/vendor/routesSchedulesSlice";
import { maintainanceSlice } from "./api/vendor/MaintainanceSlice";
import { seatAvailabilitySlice } from "./api/vendor/seatAvailabilitySlice";
import { regulatoryComplianceSlice } from "./api/vendor/regulatoryComplianceSlice";
import { adminRegulatoryComplianceSlice } from "./api/admin/regulatoryComplianceSlice";
import { notificationsSlice } from "./api/admin/notificationsSlice";
import { MessagesSlice } from "./api/vendor/MessagesSlice";

const persistConfig = {
  key: "user",
  storage,
  whitelist: ["user"],
};

// Redux Persist config for user slice
const persistedUserReducer = persistReducer(persistConfig, userReducer.reducer);

// Export combined reducer object
export const rootReducer = {
  reducer: {
    [userReducer.name]: persistedUserReducer,
    [authSlice.reducerPath]: authSlice.reducer,
    [userSlice.reducerPath]: userSlice.reducer,
    [vehiclesSlice.reducerPath]: vehiclesSlice.reducer,
    [driversSlice.reducerPath]: driversSlice.reducer,
    [configurationSlice.reducerPath]: configurationSlice.reducer,
    [VendorSlice.reducerPath]: VendorSlice.reducer,
    [ReservationSlice.reducerPath]: ReservationSlice.reducer,
    [PraentSlice.reducerPath]: PraentSlice.reducer,
    [routesSchedulesSlice.reducerPath]: routesSchedulesSlice.reducer,
    [maintainanceSlice.reducerPath]: maintainanceSlice.reducer,
    [seatAvailabilitySlice.reducerPath]: seatAvailabilitySlice.reducer,
    [regulatoryComplianceSlice.reducerPath]: regulatoryComplianceSlice.reducer,
    [adminRegulatoryComplianceSlice.reducerPath]:
      adminRegulatoryComplianceSlice.reducer,
    [notificationsSlice.reducerPath]: notificationsSlice.reducer,
    [MessagesSlice.reducerPath]: MessagesSlice.reducer,
  },
  devTools: process.env.REACT_APP_NODE_ENV !== "production",
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }).concat(
      authSlice.middleware,
      userSlice.middleware,
      vehiclesSlice.middleware,
      driversSlice.middleware,
      configurationSlice.middleware,
      VendorSlice.middleware,
      ReservationSlice.middleware,
      PraentSlice.middleware,
      routesSchedulesSlice.middleware,
      maintainanceSlice.middleware,
      seatAvailabilitySlice.middleware,
      regulatoryComplianceSlice.middleware,
      adminRegulatoryComplianceSlice.middleware,
      notificationsSlice.middleware,
      MessagesSlice.middleware
    ),
};
