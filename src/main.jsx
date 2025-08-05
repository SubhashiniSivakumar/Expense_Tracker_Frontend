import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import './index.css'
import ExpenseContainer from './Components/ExpenseContainer.jsx'

createRoot(document.getElementById('root')).render(
  <>
    <ExpenseContainer/>
  </>
)
