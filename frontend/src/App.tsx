import {Route, Routes} from 'react-router-dom'
import './App.css'
import HarvestsPage from './pages/HarvestsPage'
import HomePage from './pages/HomePage'
import Header from './components/Header'
import TrimData from './pages/TrimData'
import TrimSupplies from './pages/TrimSupplies'
import TrendsPage from './pages/TrendsPage'

 const trimLinks = {title: "Trim Department", links: [
        { path: "/", label: "Home" },
        { path: "/trim/harvests", label: "Harvests" },
        { path: "/trim/data", label: "Trim Data" },
        { path: "/trim/supplies", label: "Supplies" },
        { path: "/trim/trends", label: "Trends" }
      ]}

export default function App() {
  return (
    <>
      <Header title={trimLinks.title} links={trimLinks.links} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/trim/harvests" element={<HarvestsPage />} />
        <Route path="/trim/data" element={<TrimData />} />
        <Route path="/trim/supplies" element={<TrimSupplies />} />
        <Route path="/trim/trends" element={<TrendsPage />} />
      </Routes>
    </>
  )};




