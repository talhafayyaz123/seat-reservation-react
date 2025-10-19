import { configureStore } from "@reduxjs/toolkit";
import { persistStore } from "redux-persist";
import { rootReducer } from "./rootReducer";

const store = configureStore(rootReducer);

// Export persistor and store
export const persistor = persistStore(store);
export { store };
