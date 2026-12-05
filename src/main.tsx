import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import './index.css'

const savedTheme = localStorage.getItem('bunkcalc-theme')
const initialDark = savedTheme ? savedTheme === 'dark' : true
document.documentElement.classList.toggle('dark', initialDark)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
