import { BrowserRouter, Routes, Route } from 'react-router-dom';

import './App.css'
import HomePage from './pages/HomePage';
import Dashboard from './pages/Dashboard';
import FlagDetails from './pages/FlagDetails';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/flag/:key' element={<FlagDetails/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
