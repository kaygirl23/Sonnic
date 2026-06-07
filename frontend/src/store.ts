import { configureStore } from '@reduxjs/toolkit'
import thunk from 'redux-thunk'

// Placeholder for reducers
const rootReducer = {
  // Will add slices here
}

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(thunk),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export default store
