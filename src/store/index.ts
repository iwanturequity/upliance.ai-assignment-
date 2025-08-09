import { configureStore } from '@reduxjs/toolkit';
import currentFormReducer from './currentFormSlice';
import savedFormsReducer from './savedFormsSlice';

export const store = configureStore({
  reducer: {
    currentForm: currentFormReducer,
    savedForms: savedFormsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
