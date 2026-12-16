from fastapi import APIRouter
from CultModels.models import RoomDBSchema, RoomDB, CycleDBSchema, CycleDB
from sqlalchemy.orm import Session
from sqlalchemy import select
from database import engine





router = APIRouter(tags=["Cultivation"])


@router.get("/rooms", response_model=list[RoomDBSchema])
def get_all_rooms():
    with Session(engine) as session:
        stmt = select(RoomDB)
        result = session.execute(stmt)
        rooms = result.scalars().all()
        return rooms

@router.get("/cycles", response_model=list[CycleDBSchema])
def get_all_cycles(active: bool = False, current_stage: str | None = None):
    with Session(engine) as session:
        stmt = select(CycleDB)
        if active:
            stmt = stmt.where(CycleDB.date_harvested.is_(None))
        if current_stage:
            stmt = stmt.where(CycleDB.current_stage == current_stage)
        result = session.execute(stmt)
        cycles = result.scalars().all()
        return cycles
