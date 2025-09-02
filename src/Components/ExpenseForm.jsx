import { useEffect, useState } from "react";

const ExpenseForm = (props) => {
    const{addExpense,editItem,updateExpense,setEditItem}=props
    const[title, setTitle]=useState("")
    const[amount,setAmount]=useState("")

    const handleTitlechange = (e) =>{
        setTitle(e.target.value)
    }

    const handleAmountchange =(e) =>{
        setAmount(e.target.value)
    }

    const handleSubmit = (e) =>{
        e.preventDefault();
        if(editItem)
        {
            updateExpense(editItem.id,title,amount)
            setEditItem(null)
        }
        else
        {
            addExpense(title,amount);
        }
    }

    useEffect(() =>{
        setTitle(editItem?.title || "")
        setAmount(editItem?.amount || "")

    },[editItem])



    
  return (
    <>
      <div className="expense-form">
        <h4>{editItem ? "Edit Transaction" : "Add Transaction"}</h4>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="title">Title</label>
            <input
              type="text"
              placeholder="Enter Title"
              id="title"
              name="title"
              value={title}
              onChange={handleTitlechange}
            />
          </div>
          <div>
            <label htmlFor="amount">Amount</label>
            <input
              type="number"
              placeholder="Enter Amount"
              id="amount"
              name="amount"
              value={amount}
              onChange={handleAmountchange}
            />
          </div>
          <button type="submit">{editItem ? "Edit " : "Add "}Transaction</button>
        </form>
      </div>
    </>
  );
};
export default ExpenseForm;
