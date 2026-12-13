import React from 'react';
import IrrigationRoomCard from '../../components/cultComponents/IrrigationRoomCard';

// Irrigation Page
// This page will focus on the irrigation systems and practices within the cultivation department.
// It will provide information on watering schedules, system maintenance, and water usage monitoring.
// The page will include tools for managing irrigation tasks and tracking water consumption.
// It will serve as a resource for the cultivation team to ensure efficient and effective irrigation management.

const fakeRoomsData = [
  {
    roomName: "Room 1",
    roomType: "Flower 3B",
    cycleNumber: "Cycle 123",
    dayCount: 5,
    temp: 25,
    humidity: 60,
    co2Level: 400,
    par: 300,
    ec: 1.5,
    ph: 6.5
  },
  {
    roomName: "Room 2",
    roomType: "Vegetative A",
    cycleNumber: "Cycle 124",
    dayCount: 3,
    temp: 24,
    humidity: 55,
    co2Level: 420,
    par: 280,
    ec: 1.4,
    ph: 6.4
  },
  {
    roomName: "Room 3",
    roomType: "Flower 2A",
    cycleNumber: "Cycle 125",
    dayCount: 2,
    temp: 26,
    humidity: 65,
    co2Level: 410,
    par: 310,
    ec: 1.6,
    ph: 6.6
  }
];


export default function Irrigation() {
  return (
    <div>
      <h1>Irrigation</h1>
      {/* Add irrigation tools and information here */}
      {fakeRoomsData.map((room) => (
        <div className="irrigation-grid">
          <IrrigationRoomCard
          key={room.roomName}
          roomName={room.roomName}
          roomType={room.roomType}
          cycleNumber={room.cycleNumber}
          dayCount={room.dayCount}
          temp={room.temp}
          humidity={room.humidity}
          co2Level={room.co2Level}
          par={room.par}
          ec={room.ec}
          ph={room.ph}
          />
        </div>
      ))}
    </div>
  );
}