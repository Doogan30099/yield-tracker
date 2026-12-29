import { useState } from "react";
import { getDayCount } from "../../utils/cycleUtils";
import "../../css/cultivationStyles.css";
import type { Cycle, CycleStrain, SoilReadings, Strain, SoilReadingInput, EnvironmentalReadingInput, RoomFeedReadingInput } from "../../Types/CultTypes/cultivation";
import { createSoilReading, createEnvironmentalReading, createRoomFeedReading, } from "../../api";



interface IrrigationRoomCardProps {
  roomId: number;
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
  refreshEnvironmentalReadings: () => void;
  refreshRoomFeedReadings: () => void;

  // for each strain in strains:
//   find the media reading whose cycle_strain_id equals that strain's id
//   show the strain's strain_id
//   show that reading's water_content, or "--" if there is no reading
//   show that reading's soil_ec, or "--" if there is no reading
// hint: .find returns one reading, or undefined if none matches
}
export default function IrrigationRoomCard({
  roomId,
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
  refreshEnvironmentalReadings,
  refreshRoomFeedReadings,

}: IrrigationRoomCardProps) {
  const [isFeedFormOpen, setIsFeedFormOpen] = useState(false);
  const [feedReadingDate, setFeedReadingDate] = useState("");
  const [ecInput, setEcInput] = useState("");
  const [phInput, setPhInput] = useState("");
  const [p1TimeInput, setP1TimeInput] = useState("");
  const [p1AmountInput, setP1AmountInput] = useState("");
  const [p2TimeInput, setP2TimeInput] = useState("");
  const [p2AmountInput, setP2AmountInput] = useState("");
  const [feedNotes, setFeedNotes] = useState("");
  const [isNoteFormOpen, setIsNoteFormOpen] = useState(false);
  const [isSoilReadingFormOpen, setIsSoilReadingFormOpen] = useState(false);
  const [noteInput, setNoteInput] = useState("");
  const [notes, setNotes] = useState<string[]>([]);
  const [cycle_strain_id, set_cycle_strain_id] = useState("");
  const [water_content, set_water_content] = useState("");
  const [soil_ec, set_soil_ec] = useState("");
  const [reading_date, set_reading_date] = useState("");
  const [soilNotes, setSoilNotes] = useState("");
  const [isEnvFormOpen, setIsEnvFormOpen] = useState(false);
  const [envReadingDate, setEnvReadingDate] = useState("");
  const [tempInput, setTempInput] = useState("");
  const [humidityInput, setHumidityInput] = useState("");
  const [co2LevelInput, setCo2LevelInput] = useState("");
  const [parInput, setParInput] = useState("");
  const [envNotes, setEnvNotes] = useState("");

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

  const toggleEnvForm = () => {
    setIsEnvFormOpen(!isEnvFormOpen);
  };

  const saveEnvironmentalReading = (envReadingInput: EnvironmentalReadingInput) => {
    createEnvironmentalReading(envReadingInput)
      .then(() => {
        refreshEnvironmentalReadings();
        setIsEnvFormOpen(false);

        setTempInput("");
        setHumidityInput("");
        setCo2LevelInput("");
        setParInput("");
        setEnvNotes("");
        setEnvReadingDate("");

      })
      .catch((error) => {
        console.error("Failed to save environmental reading:", error);
      });
  };

  const toggleFeedForm = () => {
    setIsFeedFormOpen(!isFeedFormOpen);
  };

  const saveFeedReading = (feedReadingInput: RoomFeedReadingInput) => {
    createRoomFeedReading(feedReadingInput)
      .then(() => {
        refreshRoomFeedReadings();
        setIsFeedFormOpen(false);
        setFeedReadingDate("");
        setEcInput("");
        setPhInput("");
        setP1TimeInput("");
        setP1AmountInput("");
        setP2TimeInput("");
        setP2AmountInput("");
        setFeedNotes("");
      })
      .catch((error) => {
        console.error("Failed to save feed reading:", error);
      });
  };


  return (
    
    <>
        <div className="irrigation-room-card">
        <div className="room-card-header">
            <p>Room ID: {roomId}</p>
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
        <div className= "environmental-reading-section">
            <button onClick={toggleEnvForm}>
              {isEnvFormOpen ? "Cancel" : "Add Environmental Reading"}
            </button>
            {isEnvFormOpen && (
              <div>
                <input
                  type="date"
                  value={envReadingDate}
                  onChange={(e) => setEnvReadingDate(e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Temperature"
                  value={tempInput}
                  onChange={(e) => setTempInput(e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Humidity"
                  value={humidityInput}
                  onChange={(e) => setHumidityInput(e.target.value)}
                />
                <input
                  type="number"
                  placeholder="CO2 Level"
                  value={co2LevelInput}
                  onChange={(e) => setCo2LevelInput(e.target.value)}
                />
                <input
                  type="number"
                  placeholder="PAR"
                  value={parInput}
                  onChange={(e) => setParInput(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Notes"
                  value={envNotes}
                  onChange={(e) => setEnvNotes(e.target.value)}
                />
                <button onClick={() => {
                  if (!envReadingDate) {
                    alert("Please fill in the reading date");
                    return;
                  }
                  saveEnvironmentalReading({room_id: roomId, cycle_number: cycles.length > 0 ? cycles[cycles.length - 1].cycle_number : null, temperature: tempInput === "" ? null : Number(tempInput), humidity: humidityInput === "" ? null : Number(humidityInput), co2_level: co2LevelInput === "" ? null : Number(co2LevelInput), par: parInput === "" ? null : Number(parInput), reading_date: envReadingDate, notes: envNotes === "" ? null : envNotes });
                }}>
                  Save Environmental Reading
                </button>
              </div>
            )}
        </div>
        <div className="feed-reading-section">
            <button onClick={toggleFeedForm}>
              {isFeedFormOpen ? "Cancel" : "Add Feed Reading"}
            </button>
            {isFeedFormOpen && (
              <div>
                <input
                  type="date"
                  value={feedReadingDate}
                  onChange={(e) => setFeedReadingDate(e.target.value)}
                />
                <input
                  type="number"
                  placeholder="EC"
                  value={ecInput}
                  onChange={(e) => setEcInput(e.target.value)}
                />
                <input
                  type="number"
                  placeholder="PH"
                  value={phInput}
                  onChange={(e) => setPhInput(e.target.value)}
                />
                <input
                  type="time"
                  placeholder="P1 Time"
                  value={p1TimeInput}
                  onChange={(e) => setP1TimeInput(e.target.value)}
                />
                <input
                  type="number"
                  placeholder="P1 Amount"
                  value={p1AmountInput}
                  onChange={(e) => setP1AmountInput(e.target.value)}
                />
                <input
                  type="time"
                  placeholder="P2 Time"
                  value={p2TimeInput}
                  onChange={(e) => setP2TimeInput(e.target.value)}
                />
                <input
                  type="number"
                  placeholder="P2 Amount"
                  value={p2AmountInput}
                  onChange={(e) => setP2AmountInput(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Notes"
                  value={feedNotes}
                  onChange={(e) => setFeedNotes(e.target.value)}
                />
                <button onClick={() => {
                  if (!feedReadingDate) {
                    alert("Please fill in the reading date");
                    return;
                  }
                  saveFeedReading({
                    room_id: roomId,
                    ec: ecInput === "" ? null : Number(ecInput),
                    ph: phInput === "" ? null : Number(phInput),
                    p1_time: p1TimeInput === "" ? null : p1TimeInput,
                    p1_amount:
                      p1AmountInput === "" ? null : Number(p1AmountInput),
                    p2_time: p2TimeInput === "" ? null : (p2TimeInput),
                    p2_amount:
                      p2AmountInput === "" ? null : Number(p2AmountInput),
                    reading_date: feedReadingDate,
                    notes: feedNotes === "" ? null : feedNotes,
                  });
                }}>
                  Save Feed Reading
                </button>
              </div>
            )}
        </div>
        </div>
    </>
    
    );
}
