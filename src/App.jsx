import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'
import Mui from './components/Mui'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import View from './pages/View'
import Form from './components/Form'
import Add from './pages/Add'
import { ToastContainer, toast } from 'react-toastify';
import Edit from './pages/Edit'


function App() {
  const [count, setCount] = useState(0)


  return (
    <>
      <div>
        <ToastContainer />
        <BrowserRouter>
        <Routes>
          <Route path="/" element={<View/>}/>
          <Route path="/add" element={<Add/>}/>
          <Route path="/edit/:id" element={<Edit/>}/>


         </Routes>
          </BrowserRouter>
        
      </div>
      
    </>
  )
}

export default App
