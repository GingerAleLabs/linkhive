import { configureStore } from "@reduxjs/toolkit";
import linksReducer from "./linksSlice";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"; // localStorage

// Configure persist for just links
const persistConfig = {
  key: "links",
  storage,
  whitelist: ["linksByCategory"], // only persist this part
};

const persistedReducer = persistReducer(persistConfig, linksReducer);

export const store = configureStore({
  reducer: {
    links: persistedReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST"], // ignore redux-persist actions
      },
    }),
});

export const persistor = persistStore(store);