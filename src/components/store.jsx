import { configureStore } from "@reduxjs/toolkit";
import { taskReducer } from "../features/tasks/taskSlice.jsx";

//RTK SLICE
export const store = configureStore({
    reducer:{
        taskReducer:taskReducer.reducer,
    },
});


