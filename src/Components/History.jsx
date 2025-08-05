import React from "react"
import ExpenseContainer from "./ExpenseContainer"
import ExpenseItem from "./ExpenseItem"

function History(props){
    const expenses=props.expense
    return(
        <>
        <div className="history">
            <h3 className="history-1">History</h3>  
            {
                expenses.map((expense)=>(
                    <ExpenseItem key={expense.id} expense={expense} deleteExpense={props.deleteExpense}/>
                ))
            }
        </div>

        </>
    )
}
export default History