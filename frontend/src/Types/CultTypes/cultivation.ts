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