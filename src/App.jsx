import {  Route, Routes } from 'react-router'
import { Home } from './pages/Home'
import CreateNewpost from './pages/CreateNewpost'
import './App.css'

function App() {

  return (
    <>
      <Routes>
         <Route path="/" element={<Home />} />
         <Route path="/create-new-post" element={<CreateNewpost />} />
      </Routes>
    </>
  )
}

export default App
