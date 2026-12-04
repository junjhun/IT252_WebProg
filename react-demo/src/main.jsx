import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App_1stDemo from './App_1stDemo.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// -----------------------------------------------------------------------------
// import {useMemo} from "react";
//
// const visibleUsers = useMemo(() => {
//     const query = searchQuery.toLowerCase()trim();
//     return users.filter((u) => u.name.toLowerCase().includes(query));
//     }, [users, searchQuery]);




