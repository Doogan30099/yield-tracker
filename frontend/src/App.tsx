import {Route, Routes} from 'react-router-dom'
import './App.css'
import HarvestsPage from './pages/HarvestsPage'
import HomePage from './pages/HomePage'
import Header from './components/Header'
import TrimData from './pages/TrimData'
import TrimSupplies from './pages/TrimSupplies'
import TrendsPage from './pages/TrendsPage'

 

export default function App() {

 

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/trim/harvests" element={<HarvestsPage />} />
        <Route path="/trim/data" element={<TrimData />} />
        <Route path="/trim/supplies" element={<TrimSupplies />} />
        <Route path="/trim/trends" element={<TrendsPage />} />
      </Routes>
    </>
  )};




