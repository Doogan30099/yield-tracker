import { useState } from "react";
import type { NewHarvest } from "../types";
import { createHarvest } from "../api";


interface HarvestFormProps {
    onAdded: () => void
    onClose: () => void
}



function HarvestForm(props: HarvestFormProps) {
  const [cycleNumber, setCycleNumber] = useState("");
  const [strain, setStrain] = useState("");
  const [harvestDate, setHarvestDate] = useState("");
  const [trimStartDate, setTrimStartDate] = useState("");
  const [gradeAGrams, setGradeAGrams] = useState("");
  const [extractionGrams, setExtractionGrams] = useState("");
  const [plantCount, setPlantCount] = useState("");
  const [avgPotencyPct, setAvgPotencyPct] = useState("");
  let gramsPerPlant: number | null = null;
  const gradeA = Number(gradeAGrams);
  const extractGrams = Number(extractionGrams);
  const plants = Number(plantCount);

  if (plants > 0) {
    gramsPerPlant = (gradeA + extractGrams) / plants;
  }



  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const newHarvest: NewHarvest = {
      cycle_number: cycleNumber,
      strain: strain,
      harvest_date: harvestDate,
      trim_start_date: trimStartDate,
      grade_a_grams: gradeA,
      extraction_grams: extractGrams,
      plant_count: plants,
      avg_potency_pct: avgPotencyPct === "" ? null : Number(avgPotencyPct) ,
    };
 
    try {
      await createHarvest(newHarvest);  
      setCycleNumber("");
      setStrain("");
      setHarvestDate("");
      setTrimStartDate("");
      setGradeAGrams("");
      setExtractionGrams("");
      setPlantCount("");
      setAvgPotencyPct("");
      props.onAdded();
      props.onClose();  
    } catch (error) {
      console.error("Failed to create harvest", error);
    }
  
  
}

  return (
    <div>
      <form onSubmit={handleSubmit} className="harvest-form">
        <label htmlFor="cycleNumber">Cycle Number</label>
        <input
          type="text"
          name="cycleNumber"
          id="cycleNumber"
          placeholder="Enter Cycle Number"
          value={cycleNumber}
          onChange={(e) => setCycleNumber(e.target.value)}
        />
        <label htmlFor="StrainName">Strain Name</label>
        <input
          type="text"
          name="StrainName"
          id="StrainName"
          placeholder="Enter Strain Name"
          value={strain}
          onChange={(e) => setStrain(e.target.value)}
        />
        <label htmlFor="harvestDate">Harvest Date</label>
        <input
          type="date"
          name="harvestDate"
          id="harvestDate"
          placeholder="Enter Harvest Date"
          value={harvestDate}
          onChange={(e) => setHarvestDate(e.target.value)}
        />
        <label htmlFor="trimStartDate">Trim start Date</label>
        <input
          type="date"
          name="trimStartDate"
          id="trimStartDate"
          placeholder="Enter Trim Start Date"
          value={trimStartDate}
          onChange={(e) => setTrimStartDate(e.target.value)}
        />
        <label htmlFor="gradeAGrams">Grade A Grams</label>
        <input
          type="number"
          name="gradeAGrams"
          id="gradeAGrams"
          placeholder="Enter Grade A Grams"
          value={gradeAGrams}
          onChange={(e) => setGradeAGrams(e.target.value)}
        />
        <label htmlFor="extractionGrams">Exctraction Grams</label>
        <input
          type="number"
          name="extractionGrams"
          id="extractionGrams"
          placeholder="Enter Extraction Grams"
          value={extractionGrams}
          onChange={(e) => setExtractionGrams(e.target.value)}
        />
        <label htmlFor="plantCount">Plant Count</label>
        <input
          type="number"
          name="plantCount"
          id="plantCount"
          placeholder="Enter Plant Count"
          value={plantCount}
          onChange={(e) => setPlantCount(e.target.value)}
        />
        <label htmlFor="avgPotencyPct">Average Potency Percentage</label>
        <input
          type="number"
          name="avgPotencyPct"
          id="avgPotencyPct"
          placeholder="Enter Potency Percentage"
          value={avgPotencyPct}
          onChange={(e) => setAvgPotencyPct(e.target.value)}
        />
        <p>
          Grams Per Plant:
          {gramsPerPlant !== null ? gramsPerPlant.toFixed(2) : "-"}
        </p>
        <div className="form-buttons">
          <button type="submit">Add Harvest</button>
          <button type="button" onClick={props.onClose}>Cancel</button>
        </div>
          
          
      
        

      </form>
    </div>
  );
}


export default HarvestForm