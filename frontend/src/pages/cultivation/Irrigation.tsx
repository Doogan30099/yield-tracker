import IrrigationRoomCard from '../../components/cultComponents/IrrigationRoomCard';
import { useState, useEffect } from 'react';
import type { Room, Cycle, EnvironmentalReading, RoomFeedReading, CycleStrain,SoilReadings, Strain } from '../../Types/CultTypes/cultivation';
import { getRooms, getCycles, getEnvironmentalReadings, getRoomFeedReadings, getCycleStrains, getSoilReadings, getStrains} from '../../api';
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
  const [environmentalReadings, setEnvironmentalReadings] = useState<EnvironmentalReading[]>([]);
  const [roomFeedReadings, setRoomFeedReadings] = useState<RoomFeedReading[]>([])
  const [cycleStrains, setCycleStrains] = useState<CycleStrain[]>([])
  const [soilReadings, setSoilReadings] = useState<SoilReadings[]>([]) 
  const [strains, setStrains] = useState<Strain[]>([]) 



  useEffect(() => {
    Promise.all([getRooms(), getCycles(true), getEnvironmentalReadings(true), getRoomFeedReadings(true), getCycleStrains(), getSoilReadings(true), getStrains()])
      .then(([roomsData, cyclesData, environmentalReadingsData, roomFeedReadingsData, cycleStrainData, SoilReadingsData, strainsData]) => {
        setRooms(roomsData);
        setCycles(cyclesData);
        setEnvironmentalReadings(environmentalReadingsData);
        setRoomFeedReadings(roomFeedReadingsData);
        setCycleStrains(cycleStrainData);
        setSoilReadings(SoilReadingsData)
        setStrains(strainsData)
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

    function refreshSoilReadings(){
      getSoilReadings(true)
        .then((SoilReadingsData) => setSoilReadings(SoilReadingsData))
        .catch((err) => setError(err.message));

    }

    function refreshEnvironmentalReadings(){
      getEnvironmentalReadings(true)
        .then((environmentalReadingsData) => setEnvironmentalReadings(environmentalReadingsData))
        .catch((err) => setError(err.message));
    }

    function refreshRoomFeedReadings(){
      getRoomFeedReadings(true)
        .then((roomFeedReadingData) => setRoomFeedReadings(roomFeedReadingData))
        .catch((err) => setError(err.message));
    }
    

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
          const roomCycles = cycles.filter(c => c.room_id === room.id);
          const readings = environmentalReadings.filter(er => er.room_id === room.id);
          const feedReadings = roomFeedReadings.filter(fr => fr.room_id === room.id)
          const roomCycleStrains = cycleStrains.filter(cs => roomCycles.some(rc => rc.cycle_number === cs.cycle_number))
          const mediaReadings = soilReadings.filter(sr => roomCycleStrains.some(cs => cs.id === sr.cycle_strain_id))
          return (
            <IrrigationRoomCard
              roomId={room.id}
              key={room.id}
              roomName={room.name}
              roomType={room.room_type}
              cycles={roomCycles}
              temp={readings.length > 0 ? readings[0].temperature ?? null : null}
              humidity={readings.length > 0 ? readings[0].humidity ?? null : null}
              co2Level={readings.length > 0 ? readings[0].co2_level ?? null : null}
              par={readings.length > 0 ? readings[0].par ?? null : null}
              ec={feedReadings.length > 0 ? feedReadings[0].ec ?? null : null}
              ph={feedReadings.length > 0 ? feedReadings[0].ph ?? null : null}
              strains={roomCycleStrains}
              strainNames={strains}
              mediaReadings={mediaReadings}
              refreshSoilReadings={refreshSoilReadings}
              refreshEnvironmentalReadings={refreshEnvironmentalReadings}
              refreshRoomFeedReadings={refreshRoomFeedReadings}
            />
          );
        })
      )}
      </div>
    </div>
  );
}