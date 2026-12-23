import { useState } from "react";
import { getDayCount } from "../../utils/cycleUtils";
import "../../css/cultivationStyles.css";
import type { Cycle, CycleStrain, SoilReadings, Strain, SoilReadingInput } from "../../Types/CultTypes/cultivation";
import { createSoilReading } from "../../api";



interface IrrigationRoomCardProps {
  roomName: string;
  roomType: string;
  cycles: Cycle[];
  temp: number | null;
  humidity: number | null;
  co2Level: number | null;
  par: number | null;
  ec: number | null;
  ph: number | null;
  strains: CycleStrain[];
  mediaReadings: SoilReadings[];
  strainNames: Strain[];
  refreshSoilReadings: () => void;

  // for each strain in strains:
//   find the media reading whose cycle_strain_id equals that strain's id
//   show the strain's strain_id
//   show that reading's water_content, or "--" if there is no reading
//   show that reading's soil_ec, or "--" if there is no reading
// hint: .find returns one reading, or undefined if none matches
}
export default function IrrigationRoomCard({
  roomName,
  roomType,
  cycles,
  temp,
  humidity,
  co2Level,
  par,
  ec,
  ph,
  strains,
  mediaReadings,
  strainNames,
  refreshSoilReadings,  

}: IrrigationRoomCardProps) {
  const [isNoteFormOpen, setIsNoteFormOpen] = useState(false);
  const [isSoilReadingFormOpen, setIsSoilReadingFormOpen] = useState(false);
  const [noteInput, setNoteInput] = useState("");
  const [notes, setNotes] = useState<string[]>([]);
  const [cycle_strain_id, set_cycle_strain_id] = useState("");
  const [water_content, set_water_content] = useState("");
  const [soil_ec, set_soil_ec] = useState("");
  const [reading_date, set_reading_date] = useState("");
  const [soilNotes, setSoilNotes] = useState("");


  const toggleNoteForm = () => {
    setIsNoteFormOpen(!isNoteFormOpen);
  };

  const saveNote = () => {
    if (noteInput.trim() !== "") {
      setNotes([...notes, noteInput]);
      setNoteInput("");
      setIsNoteFormOpen(false);
    }
  };
  const toggleSoilReadingForm = () => {
    setIsSoilReadingFormOpen(!isSoilReadingFormOpen);
  };

  const saveSoilReading = (soilReadingInput: SoilReadingInput) => {
    // Call the API to save the soil reading
    createSoilReading(soilReadingInput)
      .then(() => {
        refreshSoilReadings();
        setIsSoilReadingFormOpen(false);
        setSoilNotes("");   
        set_soil_ec("");
        set_water_content("");
        set_cycle_strain_id("");
        set_reading_date("");
      })
      .catch((error) => {
        console.error("Failed to save soil reading:", error);
      });
  };


  return (
    
    <>
        <div className="irrigation-room-card">
        <div className="room-card-header">
            <h2>{roomName}</h2>
            <p>Type: {roomType}</p>
        </div>
      <div className="room-cycles">
        {cycles.length === 0 ? (
          <p>No active cycle</p>
        ) : (
          cycles.map((cycle) => (
            <div key={cycle.cycle_number}>
              <p>Cycle: {cycle.cycle_number}</p>
              <p>Day Count: {getDayCount(cycle)}</p>
            </div>
          ))
        )}
      </div>

      <div className="room-readings-grid">
        <p>Temperature: {temp ?? "--"} </p>
        <p>Humidity: {humidity ?? "--"} </p>
        <p>CO2 Level: {co2Level ?? "--"} </p>
        <p>PAR: {par ?? "--"} </p>
        <p>EC: {ec ?? "--"} </p>
        <p>pH: {ph ?? "--"} </p>
        {strains == null || strains.length === 0 ? (
          <p>No strains available</p>
        ) : (
          strains.map((strain) => {
            const mediaReading = mediaReadings.find(mr => mr.cycle_strain_id === strain.id);
            return (
              <div key={strain.id}>
                <p>Strain: {strainNames.find(s => s.id === strain.strain_id)?.name ?? "--"}</p>
                <p>Water Content: {mediaReading?.water_content ?? "--"}</p>
                <p>Soil EC: {mediaReading?.soil_ec ?? "--"}</p>
              </div>
            );
          })
        )}
      </div>
      <div className="room-notes-section">
        <button onClick={toggleNoteForm}>
          {isNoteFormOpen ? "Cancel" : "Add Note"}
        </button>
        {isNoteFormOpen && (
          <div>
            <textarea
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
            />
            <button onClick={saveNote}>Save Note</button>
          </div>
        )}
        <ul>
          {notes.map((note, index) => (
            <li key={index}>{note}</li>
          ))}
        </ul>
      </div>
      <div className="soil-reading-section">
        <button onClick={toggleSoilReadingForm}>
          {isSoilReadingFormOpen ? "Cancel" : "Add Soil Reading"}
        </button>
        {isSoilReadingFormOpen && (
            <div>
               <select value={cycle_strain_id} onChange={(e) => set_cycle_strain_id(e.target.value)}>
                 <option value="">Select Cycle Strain</option>
                 {strains.map((strain) => (
                   <option key={strain.id} value={strain.id}>
                     {strainNames.find(s => s.id === strain.strain_id)?.name ?? "--"}
                   </option>
                 ))}
                
               </select>
        
               <input
                 type="number"
                 placeholder="Water Content"
                 value={water_content}
                 onChange={(e) => set_water_content(e.target.value)}
               />
               <input
                 type="number"
                 placeholder="Soil EC"
                 value={soil_ec}
                 onChange={(e) => set_soil_ec(e.target.value)}
               />
               <input
                 type="date"
                 value={reading_date}
                 onChange={(e) => set_reading_date(e.target.value)}
               />
               <textarea
                 placeholder="Notes"
                 value={soilNotes}
                 onChange={(e) => setSoilNotes(e.target.value)}
               /> 
               <button onClick={() => {
                 if (!cycle_strain_id || !reading_date) {
                   alert("Please fill in id and reading date");
                   return;
                 }
                 saveSoilReading({ cycle_strain_id: Number(cycle_strain_id), water_content: water_content === "" ? null : Number(water_content), soil_ec: soil_ec === "" ? null : Number(soil_ec), reading_date, notes: soilNotes });
               }}>
                 Save Soil Reading
               </button>
            </div>
        )}
        </div>
        </div>
    </>
    
    );
}
