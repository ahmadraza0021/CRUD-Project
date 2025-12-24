import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Adduser from './CRUD/Adduser'
import Getuser from './CRUD/Getuser'
import Updateuser from './CRUD/Updateuser'

function App() {

  return (
    <>
    
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Getuser/>}/>
      <Route path='/add' element={<Adduser/>}/>
      <Route path='/edit/:id' element={<Updateuser/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
