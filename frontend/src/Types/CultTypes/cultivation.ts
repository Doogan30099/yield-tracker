export interface Room {
  id: number;
  name: string;
  room_type: string;
}


export interface Cycle {
  id: number;
  cycle_number: string;
  room_id: number;
  current_stage: string;
  entered_propagation: string;
  entered_vegetative: string | null;
  entered_flowering: string | null;
  date_harvested: string | null;
  trim_start_date: string | null;
  trim_end_date: string | null;
}

export interface EnvironmentalReading {
  id: number;
  room_id: number;
  cycle_number: string | null;
  reading_date: string;
  recorded_at: string | null;
  temperature: number | null;
  humidity: number | null;
  co2_level: number | null;
  par: number | null;
  notes: string | null;
}

export interface RoomFeedReading {
  id: number;
  room_id: number;
  cycle_number: string | null;
  reading_date: string;
  recorded_at: string;
  ec: number |null;
  ph: number | null;
  p1_time: string | null;
  p1_amount: number | null;
  p2_time: string | null;
  p2_amount: number | null;
  notes: string | null;
}

export interface SoilReadings {
  id: number;
  cycle_strain_id: number;
  reading_date: string;
  recorded_at: string;
  water_content: number | null;
  soil_ec: number | null;
  notes: string | null;
}


export interface CycleStrain {
  id: number;
  cycle_number: string;
  strain_id: number | null;
  date_cloned: string | null;
  clone_count: number | null;
  rooted_count: number | null;
  transplanted_count: number | null;
}

export interface Strain {
  id: number;
  name: string;
  notes: string | null;
}

export interface SoilReadingInput {
  cycle_strain_id: number;
  reading_date: string;
  water_content: number | null;
  soil_ec: number | null;
  notes: string | null;
}

export interface EnvironmentalReadingInput {
  room_id: number;
  cycle_number?: string | null;
  reading_date: string;
  temperature?: number | null;
  humidity?: number | null;
  co2_level?: number | null;
  par?: number | null;
  notes?: string | null;
}

export interface RoomFeedReadingInput {
  room_id: number;
  cycle_number: string | null;
  reading_date: string;
  ec: number | null;
  ph: number | null;
  p1_time: string | null;
  p1_amount: number | null;
  p2_time: string | null;
  p2_amount: number | null;
  notes: string | null;
}