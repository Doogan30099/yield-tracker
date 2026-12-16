import type { Cycle } from '../Types/CultTypes/cultivation';



export function getDayCount(cycle: Cycle | undefined): number {
    if(!cycle) return 0;
    let startDate: string | null =  null;
    if (cycle.current_stage === "Propagation") {
        startDate = cycle.entered_propagation;
    }
    else if (cycle.current_stage === "Vegetative") {
        startDate = cycle.entered_vegetative;
    }
    else if (cycle.current_stage === "Bloom") {
        startDate = cycle.entered_flowering;
    }
    if (!startDate) return 0;
    const start = new Date(startDate + "T00:00:00");
    const now = new Date();
    const diffTime = now.getTime() - start.getTime();
    return Math.floor(diffTime / (1000 * 60 * 60 * 24)+1);
}