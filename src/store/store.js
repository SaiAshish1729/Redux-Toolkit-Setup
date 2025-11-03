import { configureStore } from '@reduxjs/toolkit'
import { userReducer } from './slice/user/user.slice'

export const store = configureStore({
    reducer: {
        userReducer,
    },
    middleware: (getDefaultMiddlware) =>
        getDefaultMiddlware({
            serializableCheck: {
                ignoredPaths: ["socketReducer.socket"],
            },
        }),
})