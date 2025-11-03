import { Route, Routes } from 'react-router'
import HomePage from './pages/HomePage.jsx'
import CheckOut from './pages/CheckOut.jsx'
import './App.css'

function App() {

  return (
    <>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path='/checkout' element={<CheckOut />} />
      </Routes>
    </>
  )
}

export default App
