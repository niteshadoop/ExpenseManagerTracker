import { useState } from "react";
import Card from "../ui/Card";
import ConfirmationModal from "../ui/ConfirmationModal";
import ExpenseDate from "./ExpenseDate";
import "./ExpenseItem.css";

const ExpenseItem = (props) => {
  const { id, title, amount, date, onEditExpense, onDeleteExpense } = props;
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

  const editHandler = (event) => {
    event.preventDefault();
    if (onEditExpense) {
      onEditExpense(id);
    }
  };

  const deleteHandler = (event) => {
    event.preventDefault();
    setIsConfirmingDelete(true);
  };

  const confirmDeleteHandler = () => {
    setIsConfirmingDelete(false);
    if (onDeleteExpense) {
      onDeleteExpense(id);
    }
  };

  const cancelDeleteHandler = () => {
    setIsConfirmingDelete(false);
  };

  return (
    <>
      {isConfirmingDelete && (
        <ConfirmationModal
          title="Delete Expense"
          message={`Are you sure you want to delete "${title}"?`}
          confirmText="Delete"
          cancelText="Cancel"
          onConfirm={confirmDeleteHandler}
          onCancel={cancelDeleteHandler}
        />
      )}
      <Card className="expense-item">
        <ExpenseDate date={date} />
        <div className="expense-item__description">
          <h2>{title}</h2>
          <div className="expense-item__price">
            <span>&#x20B9;</span> {amount}
          </div>
          <div className="expense-item__actions">
            <a
              href="#"
              className="expense-item__button expense-item__button--edit"
              onClick={editHandler}
            >
              Edit
            </a>
            <a
              href="#"
              className="expense-item__button expense-item__button--delete"
              onClick={deleteHandler}
            >
              Delete
            </a>
          </div>
        </div>
      </Card>
    </>
  );
};
export default ExpenseItem;
