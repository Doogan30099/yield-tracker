import {Route, Routes, Link} from 'react-router-dom'
import './App.css'
import HarvestsPage from './pages/HarvestsPage'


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
      {/* header: title + nav buttons */}
      <header className="header">
        <div className="header-title">
          
          <h1>Trim Department</h1>
          <p>Track your harvest yields efficiently</p>
        </div>
        <div className="header-nav">
          <Link to="/">Home</Link>
          <Link to="/trim/harvests">Harvests</Link>
          <Link to="/trim/data">Trim Data</Link>
          <Link to="/trim/supplies">Supplies</Link>
          <Link to="/trim/trends">Trends</Link>
        </div>
      </header> 
      <Routes>
        <Route path="/trim/harvests" element={<HarvestsPage />} />
      </Routes>
    </>
  )};



export default App
