

import './App.css'
import { Route, Routes } from 'react-router-dom'
import Discount from './components/Discount.jsx'

function App() {

  return (
    <>
    <Routes>
      <Route path='/' element={<Discount />} />
      </Routes>  
    </>
  )
}

export default App
