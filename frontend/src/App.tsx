import HarvestCard from './components/HarvestCard'
import './App.css'
import { useState, useEffect  } from 'react'
import HarvestForm from './components/HarvestForm'
import StatsCard from './components/StatsCard'
import { getHarvests, getStats } from './api'
import type { Harvest, Stats } from './types'

//    /trim              -> Trim section (main trim dashboard)
//    /trim/harvests  -> all harvests (the page we just built)
//    /trim/data      -> all trim data
//    /trim/supplies          -> Supplies section (main supplies dashboard)
//    /trim/trends            -> Trends section (main trends dashboard)

//1. import route,routes and Link from react router dom
//2. turn each button into a link that points to its path 
//3. below the header , a routes block with one route for trim/harvests that shows that Harvests page 

function App() {

 const [harvests, setHarvests] = useState<Harvest[]>([]);
 const [error, setError] = useState<string | null>(null);
 const [loading, setLoading] = useState<boolean>(true);
 const [searchTerm, setSearchTerm] = useState<string>("");
 const [showForm, setShowForm] = useState<boolean>(false);
 const [stats, setStats] = useState<Stats | null>(null);
 const [statsError, setStatsError] = useState<string | null>(null);

async function loadHarvests() {
  return getHarvests()
    .then((data) => setHarvests(data))
    .catch((error) => setError(error.message))
    .finally(() => setLoading(false));
}
async function loadStats() {
  return getStats()
    .then((data) => setStats(data))
    .catch((statsError) => setStatsError(statsError.message))
}

useEffect(() => {
  loadHarvests()
  loadStats()

}, []);


  return (
    <>
      {/* header: title + nav buttons */}
      <header className="header">
        <div className="header-title">
          
          <h1>Yield Tracker</h1>
          <p>Track your harvest yields efficiently</p>
        </div>
        <div className="header-nav">
          <button >Home</button>
          <button >Harvests</button>
          <button >Trim Data</button>
          <button >Supplies</button>
          <button >Trends</button>
        </div>
      </header> 
       {/* form toggle + form */}
       {/* title row: "Harvests" + sort/search on the right */}
      <div className='title-row'>
        <h2>Harvests</h2>
        {showForm && (
          <div className="modal-overlay">
            <HarvestForm
              onAdded={() => {
                loadHarvests();
                loadStats();
              }}
              onClose={() => {
                setShowForm(false)
              }}
              
            />
          </div>
        )}
        <input
            type="text"
            placeholder="Search by cycle number or strain"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        <button onClick={() => setShowForm(true)}>Add Harvest
        </button>
      </div>
      {/* card grid: only the mapped HarvestCards */}

      <section className="harvest-card">
        <div className='card-grid'>
          
          {harvests
            .filter(
              (harvest) =>
                harvest.cycle_number
                  .toString()
                  .toLowerCase()
                  .includes(searchTerm.toLowerCase()) ||
                harvest.strain
                  ?.toLowerCase()
                  .includes(searchTerm.toLowerCase()),
            )
            .map((harvest) => (
              <HarvestCard key={harvest.id} harvest={harvest} />
            ))}
        </div>
        {error && <p style={{ color: "red" }}>{error}</p>}
        {loading && <p>Loading...</p>}
        {!loading && !error && harvests.length === 0 && (
          <p>No harvests found.</p>
        )}
      </section>
      <section id="statsCard">
        <StatsCard stats={stats} error={statsError} />
      </section>
    </>
  );
}



export default App
