import { configureStore, ThunkAction, Action } from "@reduxjs/toolkit"
import { setupListeners } from "@reduxjs/toolkit/query"
import { authApi } from "../services/auth.service"
import { surveyApi } from "../services/surveyApi"
import { providersApi } from "../services/provider.service"
// import { playerApi } from "../services/player.service"
// import counterReducer from "../features/counter/counterSlice"

export const store = configureStore({
  reducer: {
    //counter: counterReducer,
    [authApi.reducerPath]: authApi.reducer,
    [surveyApi.reducerPath]: surveyApi.reducer,
    [providersApi.reducerPath]: providersApi.reducer,
    //[playerApi.reducerPath]: playerApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(authApi.middleware,surveyApi.middleware,providersApi.middleware),
})

setupListeners(store.dispatch)

export type AppDispatch = typeof store.dispatch
export type RootState = ReturnType<typeof store.getState>
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>
