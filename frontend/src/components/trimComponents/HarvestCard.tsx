import { useState } from "react";
import type { Harvest } from "../../Types/trimTypes/types";
// change heading to strain cycle
//

interface HarvestCardProps {
  harvest: Harvest;
}

function HarvestCard({ harvest }: HarvestCardProps) {
  const [count, setCount] = useState(0);
  return (
    <div className="harvest-card">
      <h2>Harvest Cycle {harvest.cycle_number}</h2>
      <p>Strain Name: {harvest.strain}</p>
      <p>Yield: {harvest.grade_a_grams ?? "N/A"}g</p>
      <p>Potency percentage: {harvest.avg_potency_pct ?? "N/A"}%</p>
      <p>Harvest Date: {harvest.harvest_date}</p>
      <p>Trim Start Date: {harvest.trim_start_date}</p>
      <p>Extraction Grams: {harvest.extraction_grams ?? "N/A"}g</p>
      <p>Plant Count: {harvest.plant_count ?? "N/A"}</p>
      {harvest.grams_per_plant && (
        <p>Grams per Plant: {harvest.grams_per_plant.toFixed(2)}g</p>
      )}
      <button onClick={() => setCount((previousCount) => previousCount + 1)}>
        Like {count}
      </button>
    </div>
  );
}

export type { HarvestCardProps };
export default HarvestCard;
