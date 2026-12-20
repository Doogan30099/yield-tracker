import { useState } from "react";
import { getDayCount } from "../../utils/cycleUtils";
import "../../css/cultivationStyles.css";
import type { Cycle, CycleStrain, SoilReadings, Strain } from "../../Types/CultTypes/cultivation";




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
}: IrrigationRoomCardProps) {
  const [isNoteFormOpen, setIsNoteFormOpen] = useState(false);
  const [noteInput, setNoteInput] = useState("");
  const [notes, setNotes] = useState<string[]>([]);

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
  return (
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
    </div>
  );
}
