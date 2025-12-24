import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import { Toaster } from 'react-hot-toast'
 import { ToastContainer } from 'react-toastify';
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* <Toaster/> */}
     <ToastContainer />
  </StrictMode>,
)
