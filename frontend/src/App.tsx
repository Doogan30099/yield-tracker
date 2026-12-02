import {Route, Routes,} from 'react-router-dom'
import './App.css'
import HarvestsPage from './pages/HarvestsPage'
import Header from './components/Header'

//    /trim              -> Trim section (main trim dashboard)
//    /trim/harvests  -> all harvests (the page we just built)
//    /trim/data      -> all trim data
//    /trim/supplies          -> Supplies section (main supplies dashboard)
//    /trim/trends            -> Trends section (main trends dashboard)

//1. import route,routes and Link from react router dom
//2. turn each button into a link that points to its path 
//3. below the header , a routes block with one route for trim/harvests that shows that Harvests page 

function App() {

 

  return (
    <>
      <Header />
      <Routes>
        <Route path="/trim/harvests" element={<HarvestsPage />} />
      </Routes>
    </>
  )};



export default App
