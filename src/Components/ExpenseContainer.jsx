import React from "react"
import ExpenseForm from "./ExpenseForm"
import { useState, useEffect } from "react"
import {v4 as uid} from "uuid"
import History from "./history"
import BalanceContainer from "./BalanceContainer"


function ExpenseContainer(){  

    const [expense,setExpense]=useState([]);
    const [loading,setLoading]=useState(true);

    const fetchExpenses=async()=>{
        setLoading(true)
        try{
          const response=await fetch('http://localhost:3000/expenses');
          const data=await response.json()
          setExpense(data)
        }
        catch(error){
            console.log('Failed to fetch',error);
        }
        setLoading(false)
    }
    console.log(expense);

    useEffect(()=>{
        fetchExpenses();
    },[]);




//     const EXPENSE =[{
//         id:uid(),               //to create unique id for each expense
//         title:"Expense1",
//         amount:100
//     },{
//         id:uid(),
//         title:"Expense2",
//         amount:500
//     }]

// const[expense, setExpense]= useState(EXPENSE)                           // all the components sholud be inside the ExpenseConatainer

// function addExpense(title,amount){
//     setExpense([...expense,{id:uid(),title,amount}])

// }
const addExpense=async(title,amount)=>
  {
    try{
      const response=await fetch('http://localhost:3000/expenses',{
        method:'POST',
        headers:{'Content-type':'application/json'},
        body:JSON.stringify({title,amount}),
})
      if(response.ok){
        const newItem=await response.json()
        setExpense((prev)=> [...prev,newItem])
      }else{
        console.log('Failed to add expense');
      }
    }

    catch(error){
        console.log('Error adding expense');
    }
  }

// function deleteExpense(_id){
//     setExpense(expense.filter((exp)=>exp._id!=_id))

// }

const deleteExpense=async(_id)=>{
    try{
      const response=await fetch(`http://localhost:3000/expenses/${_id}`,
        {
          method:'DELETE',
        })
        if(response.ok)
        {
          setExpense(expense.filter((exp)=>exp._id!==_id))
        }
        else
        {console.log('Failed to delete expense')}
    }
    catch(error)
    {console.error('Error in deleting expense',error)}
  }

// console.log(expense);
    return(
        <>
        <div className="expense-container">
           <BalanceContainer expense={expense}/>
           <History expense={expense} deleteExpense={deleteExpense}/>
           <ExpenseForm addExpense={addExpense}/> 
           {loading && <p>Loading....</p>}
           
        </div>           
        </>
    )
}
export default ExpenseContainer