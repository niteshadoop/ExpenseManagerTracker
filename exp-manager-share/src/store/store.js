import { configureStore } from "@reduxjs/toolkit";
import expensesUiReducer from "../features/expenses/expensesUiSlice";

const store = configureStore({
  reducer: {
    expensesUi: expensesUiReducer,
  },
});

export default store;
