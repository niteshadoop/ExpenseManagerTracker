import { useState } from "react";
import Card from "../ui/Card";
import { useSelector, useDispatch } from "react-redux";
import { setFilteredYear } from "../../features/expenses/expensesSlice";
import ExpenseFilter from "./ExpenseFilter";
import ExpenseItem from "./ExpenseItem";
import "./Expenses.css";

const Expenses = (props) => {
  const dispatch = useDispatch();
  const filteredYear = useSelector((state) => state.expensesUi.filteredYear);

  // expenses data will be coming from RTK query, not props :  data can be fetched from backend as per filtered year.

  const changeFilteredYearHandler = (selectedYear) => {
    dispatch(setFilteredYear(selectedYear));
  };

  return (
    <Card className="expenses">
      <ExpenseFilter
        selected={filteredYear}
        onChangeFilter={changeFilteredYearHandler}
      />
      {/* expense list redering logic */}
    </Card>
  );
};
export default Expenses;
