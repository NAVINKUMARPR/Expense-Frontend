import { useState } from "react";
import History from "./History";
import ExpenseForm from "./ExpenseForm";
import { toast } from "react-toastify";
import BalanceContainer from "./BalanceContainer";

const INITIAL_EXPENSE = [
  {
    id: 1,
    title: "Salary",
    amount: 1000,
  },
  {
    id: 2,
    title: "Rent",
    amount: -500,
  },
];

const Container = () => {
  const [transaction, setTranscation] = useState(INITIAL_EXPENSE);
  const[editItem,setEditItem]=useState(null)
  console.log(editItem)
  const addExpense = (title, amount) => {
    setTranscation([
      ...transaction,
      { id: transaction.length + 1, title: title, amount: amount },
    ]);
     toast.success("Item added successfully")
  };
  const deleteExpense = (id) => {
      let res = transaction.filter((tnx) => {
        return tnx.id !== id;
      });
      setTranscation(res);
      toast.info("Item deleted successfully")
    };

    const updateExpense = (id, title, amount) =>{
      const res=transaction.map((tnx) =>{
        if(tnx.id === id)
        {
          return{id:id,title: title,amount: amount}
        }
        else
        {
          return tnx
        }
      })
      setTranscation(res)

    }

    const editExpense = (item) =>{
      setEditItem(item)
    }

  return (
    <div className="container">
      <h2>Expense Tacker</h2>
      <BalanceContainer transactions={transaction} />
      <History transactions={transaction} deleteExpense={deleteExpense} editExpense={editExpense}/>
      <ExpenseForm addExpense={addExpense} editItem={editItem} updateExpense={updateExpense} setEditItem={setEditItem}/>
    </div>
  );
};

export default Container;
