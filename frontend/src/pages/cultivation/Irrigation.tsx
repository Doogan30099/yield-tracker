import IrrigationRoomCard from '../../components/cultComponents/IrrigationRoomCard';
import { useState, useEffect } from 'react';
import type { Room, Cycle } from '../../Types/CultTypes/cultivation';
import { getRooms, getCycles } from '../../api';
import { getDayCount } from '../../utils/cycleUtils';
// Irrigation Page
// This page will focus on the irrigation systems and practices within the cultivation department.
// It will provide information on watering schedules, system maintenance, and water usage monitoring.
// The page will include tools for managing irrigation tasks and tracking water consumption.
// It will serve as a resource for the cultivation team to ensure efficient and effective irrigation management.




export default function Irrigation() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cycles, setCycles] = useState<Cycle[]>([]);

  useEffect(() => {
    Promise.all([getRooms(), getCycles()])
      .then(([roomsData, cyclesData]) => {
        setRooms(roomsData);
        setCycles(cyclesData);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1>Irrigation</h1>
      <div className="irrigation-grid">
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>Error: {error}</p>
      ) : (
        rooms.map((room) => {
          const cycle = cycles.find(c => c.room_id === room.id);
          return (
            <IrrigationRoomCard
              key={room.id}
              roomName={room.name}
              roomType={room.room_type}
              cycleNumber={cycle ? cycle.cycle_number : "N/A"}
              dayCount={getDayCount(cycle)}
              temp={0}
              humidity={0}
              co2Level={0}
              par={0}
              ec={0}
              ph={0}
            />
          );
        })
      )}
      </div>
    </div>
  );
}