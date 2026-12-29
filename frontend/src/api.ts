// const API_URL from import.meta.env.VITE_API_URL
// getHarvests: fetch /harvests, check ok, return JSON typed as Harvest[]
// createHarvest: POST a new harvest, check ok
// getStats: fetch /stats, check ok, return JSON typed as Stats
import type { Stats, Harvest, NewHarvest } from "./Types/trimTypes/types";
import type { Cycle, Room, EnvironmentalReading, RoomFeedReading, SoilReadings, CycleStrain, Strain, SoilReadingInput, EnvironmentalReadingInput, RoomFeedReadingInput } from "./Types/CultTypes/cultivation";





const API_URL = import.meta.env.VITE_API_URL;
//Trim API functions
export async function getHarvests(): Promise<Harvest[]> {
  const response = await fetch(`${API_URL}/harvests`);
  if (!response.ok) {
    throw new Error("Network response was not ok!");
  }
  return await response.json();
}

export async function createHarvest(harvest: NewHarvest): Promise<void> {
  const response = await fetch(`${API_URL}/harvests`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(harvest),
  });
  if (!response.ok) {
    throw new Error("Network response was not ok!");
  }
}

export async function getStats(): Promise<Stats> {
  const response = await fetch(`${API_URL}/stats`);
  if (!response.ok) {
    throw new Error("Network response was not ok!");
  }
  return await response.json();
}

//Rooms API functions
export async function getRooms(): Promise<Room[]> {
  const response = await fetch(`${API_URL}/rooms`);
  if (!response.ok) {
    throw new Error("Network response was not ok!");
  }
  return await response.json();
}


export async function getCycles(active: boolean = false): Promise<Cycle[]> {
  let url = `${API_URL}/cycles`;
  if (active) {
    url += "?active=true";
  }
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Network response was not ok!");
  }
  return await response.json();
}


export async function getEnvironmentalReadings(latest: boolean = false, room_id: number | null = null): Promise<EnvironmentalReading[]> {
  let url = `${API_URL}/environmental_readings`;
  const params : string[] = [];
  if (latest) {
    params.push("latest=true");
  }
  if (room_id !== null) {
    params.push(`room_id=${room_id}`);
  }
  if (params.length > 0) {
    url += `?${params.join("&")}`;
  }
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Network response was not ok!");
  }
  return await response.json();
}


export async function getRoomFeedReadings(latest: boolean = false, room_id: number | null = null): Promise<RoomFeedReading[]> {
  let url = `${API_URL}/room_feed_readings`;
  const params : string[] = []
  if (latest) {
    params.push("latest=true");
  }
  if (room_id !== null) {
    params.push(`room_id=${room_id}`);
  }
  if (params.length > 0) {
    url += `?${params.join("&")}`;
  }
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Network response was not ok!");
  }
  return await response.json();

}

export async function getSoilReadings(latest: boolean = false, cycle_strain_id: number | null = null): Promise<SoilReadings[]> {
  let url = `${API_URL}/soil_readings`;
  const params : string[] = [];
  if (latest) {
    params.push("latest=true");
  }
  if (cycle_strain_id !== null) {
    params.push(`cycle_strain_id=${cycle_strain_id}`);
  }
  if (params.length > 0) {
    url += `?${params.join("&")}`;
  }
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Network response was not ok!");
  }
  return await response.json();
}

export async function getCycleStrains( cycle_number: string | null = null): Promise<CycleStrain[]> {
  let url = `${API_URL}/cycle_strain`;
    const params: string[] = [];
    if (cycle_number !== null) {
      params.push(`cycle_number=${cycle_number}`);
    }
    if (params.length > 0) {
    url += `?${params.join("&")}`;
  }
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Network response was not ok!");
  }
  return await response.json();
}

export async function getStrains(): Promise<Strain[]> {
  const url = `${API_URL}/strains`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Network response was not ok!");
  }
  return await response.json();
}


export async function createSoilReading(soilReadingInput: SoilReadingInput): Promise<SoilReadings> {
  const url = `${API_URL}/soil_readings`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(soilReadingInput)
  });
  if (!response.ok) {
    throw new Error("Network response was not ok!");
  }
  return await response.json();
}

export async function createEnvironmentalReading(envReadingInput: EnvironmentalReadingInput): Promise<EnvironmentalReading> {
  const url = `${API_URL}/environmental_readings`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(envReadingInput)
  });
  if (!response.ok) {
    throw new Error("Network response was not ok!");
  }
  return await response.json();
}


export async function createRoomFeedReading(roomFeedReadingInput: RoomFeedReadingInput): Promise<RoomFeedReading> {
  const url = `${API_URL}/room_feed_readings`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(roomFeedReadingInput)
  });
  if (!response.ok) {
    throw new Error("Network response was not ok!");
  }
  return await response.json();
}
  

