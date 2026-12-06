import HarvestCard from "../../components/trimComponents/HarvestCard";
import { useState, useEffect } from "react";
import HarvestForm from "../../components/trimComponents/HarvestForm";
import StatsCard from "../../components/trimComponents/StatsCard";
import { getHarvests, getStats } from "../../api";
import type { Harvest, Stats } from "../../Types/trimTypes/types";

function HarvestsPage() {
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
      .catch((statsError) => setStatsError(statsError.message));
  }

  useEffect(() => {
    loadHarvests();
    loadStats();
  }, []);

  return (
    <>
      <div className="title-row">
        <h2>Harvests</h2>
        {showForm && (
          <div className="modal-overlay">
            <HarvestForm
              onAdded={() => {
                loadHarvests();
                loadStats();
              }}
              onClose={() => {
                setShowForm(false);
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
        <button onClick={() => setShowForm(true)}>Add Harvest</button>
      </div>
      {/* card grid: only the mapped HarvestCards */}

      <section className="harvest-section">
        <div className="card-grid">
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

export default HarvestsPage;
