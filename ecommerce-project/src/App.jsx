import { Route, Routes } from 'react-router'
import HomePage from './pages/HomePage.jsx'
import CheckOut from './pages/CheckOut.jsx'
import Orders from './pages/Orders.jsx'
import Tracking from './pages/Tracking.jsx'
import './App.css'

function App() {

  return (
    <>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path='/checkout' element={<CheckOut />} />
        <Route path='/orders' element={<Orders />} />
        <Route path='/tracking' element={<Tracking />} />
      </Routes>
    </>
  )
}

export default App
