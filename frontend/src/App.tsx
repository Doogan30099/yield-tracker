import {Route, Routes} from 'react-router-dom'
import './App.css'
import HarvestsPage from './pages/Trim/HarvestsPage'
import HomePage from './pages/HomePage'
import TrimData from './pages/Trim/TrimData'
import TrimSupplies from './pages/Trim/TrimSupplies'
import TrendsPage from './pages/TrendsPage'
import TrimLayout from './components/TrimLayout'
import HomeLayout from './components/HomeLayout'
import TrimHome from './pages/Trim/TrimHome'
import TrimTrendsPage from './pages/Trim/TrimTrendsPage'

export default function App() {
  return (
    
      <Routes>
        <Route path="/" element={<HomeLayout />}>
          <Route index element={<HomePage />} />
        </Route>
        <Route path="/trim/" element={<TrimLayout />}>
            <Route index element={<TrimHome />} />
            <Route path="TrimTrends" element={<TrimTrendsPage />} />
            <Route path="harvests" element={<HarvestsPage />} />
            <Route path="data" element={<TrimData />} />
            <Route path="supplies" element={<TrimSupplies />} />  
        </Route>
        <Route path="TrendsPage" element={<TrendsPage />} />
      </Routes>
    
  )};




