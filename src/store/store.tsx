import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./user-slice";
import uiSlice from "./ui-slice";

const store = configureStore({
    reducer: {
        // chaque slice devient une "branche" du state global
        user: userSlice.reducer,
        ui: uiSlice.reducer
    }
})

export default store;