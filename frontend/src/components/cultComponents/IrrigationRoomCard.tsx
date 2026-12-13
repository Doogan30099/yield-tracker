import { useState } from 'react';
import '../../css/cultivationStyles.css';

interface IrrigationRoomCardProps {
    roomName: string;
    roomType: string;
    cycleNumber: string;
    dayCount: number;
    temp: number;
    humidity: number;
    co2Level: number;
    par: number;
    ec: number;
    ph: number;
}
// add a boolean state for whether the note form is open (starts as false)
// add a button that toggles that state (e.g. "Add Note" when closed, "Cancel" when open)
// only render the form when that boolean is true (using && or a ternary)
// inside the form, keep your noteInput state and notes[] state, and close the form after saving a note



export default function IrrigationRoomCard({
    roomName,
    roomType,
    cycleNumber,
    dayCount,
    temp,
    humidity,
    co2Level,
    par,
    ec,
    ph
}: IrrigationRoomCardProps) {

    const [isNoteFormOpen, setIsNoteFormOpen] = useState(false);
    const [noteInput, setNoteInput] = useState('');
    const [notes, setNotes] = useState<string[]>([]);

    const toggleNoteForm = () => {
        setIsNoteFormOpen(!isNoteFormOpen);
    };

    const saveNote = () => {
        if (noteInput.trim() !== '') {
            setNotes([...notes, noteInput]);
            setNoteInput('');
            setIsNoteFormOpen(false);
        }
    };
    return (
        <div className="irrigation-room-card">
            <div className="room-card-header">
                <h2>{roomName}</h2>
                <p>Type: {roomType}</p>
                <p>Cycle: {cycleNumber}</p>
                <p>Day Count: {dayCount}</p>
            </div>
            <div className="room-readings-grid">
                <p>Temperature: {temp}</p>
                <p>Humidity: {humidity}</p>
                <p>CO2 Level: {co2Level}</p>
                <p>PAR: {par}</p>
                <p>EC: {ec}</p>
                <p>pH: {ph}</p>
            </div>
            <div className="room-notes-section">
                <button onClick={toggleNoteForm}>
                    {isNoteFormOpen ? 'Cancel' : 'Add Note'}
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

