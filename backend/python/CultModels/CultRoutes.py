from fastapi import APIRouter
from CultModels.models import RoomDBSchema, RoomDB, CycleDBSchema, CycleDB, EnvironmentalReadingsDBSchema, EnvironmentalReadingsDB, RoomFeedReadingsDBSchema, RoomFeedReadingsDB, SoilReadingsDBSchema, SoilReadingsDB, CycleStrainDB, CycleStrainDBSchema, StrainsDB, StrainsDBSchema, SoilReadingCreateSchema, EnvironmentalReadingCreateSchema, RoomFeedReadingsCreateSchema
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

@router.get("/environmental_readings", response_model=list[EnvironmentalReadingsDBSchema])
def get_all_environmental_readings(latest: bool = False, room_id: int | None = None):
    with Session(engine) as session:
        stmt = select(EnvironmentalReadingsDB)
        if latest:
            stmt = stmt.distinct(EnvironmentalReadingsDB.room_id).order_by(EnvironmentalReadingsDB.room_id.desc(), EnvironmentalReadingsDB.reading_date.desc(), EnvironmentalReadingsDB.recorded_at.desc())
        else:
            stmt = stmt.order_by(EnvironmentalReadingsDB.reading_date.desc(), EnvironmentalReadingsDB.recorded_at.desc())
        if room_id is not None:
            stmt = stmt.where(EnvironmentalReadingsDB.room_id == room_id)
        result = session.execute(stmt)
        readings = result.scalars().all()
        return readings


@router.get("/room_feed_readings", response_model=list[RoomFeedReadingsDBSchema])
def get_room_feed_readings(latest: bool = False, room_id: int | None = None):
    with Session(engine) as session:
        stmt = select(RoomFeedReadingsDB)
        if latest:
            stmt = stmt.distinct(RoomFeedReadingsDB.room_id).order_by(RoomFeedReadingsDB.room_id.desc(), RoomFeedReadingsDB.reading_date.desc(), RoomFeedReadingsDB.recorded_at.desc())
        else:
            stmt = stmt.order_by(RoomFeedReadingsDB.reading_date.desc(), RoomFeedReadingsDB.recorded_at.desc())
        if room_id is not None:
            stmt = stmt.where(RoomFeedReadingsDB.room_id == room_id)
        result = session.execute(stmt)
        readings = result.scalars().all()
        return readings


@router.post("/room_feed_readings" , response_model=RoomFeedReadingsDBSchema)
def create_room_feed_readings(room_feed_reading_create: RoomFeedReadingsCreateSchema):
    with Session(engine) as session:
        room_reading = RoomFeedReadingsDB(**room_feed_reading_create.model_dump())
        session.add(room_reading)
        session.commit()
        session.refresh(room_reading)
        return room_reading
        


@router.get("/soil_readings", response_model=list[SoilReadingsDBSchema])
def get_soil_readings(latest: bool = False, cycle_strain_id: int | None = None):
    with Session(engine) as session:
        stmt = select(SoilReadingsDB)
        if latest:
            stmt = stmt.distinct(SoilReadingsDB.cycle_strain_id).order_by(SoilReadingsDB.cycle_strain_id.desc(), SoilReadingsDB.reading_date.desc(), SoilReadingsDB.recorded_at.desc())
        else:
            stmt = stmt.order_by(SoilReadingsDB.reading_date.desc(), SoilReadingsDB.recorded_at.desc())
        if cycle_strain_id is not None:
            stmt = stmt.where(SoilReadingsDB.cycle_strain_id == cycle_strain_id)
        result = session.execute(stmt)
        readings = result.scalars().all()
        return readings


@router.get("/cycle_strain", response_model=list[CycleStrainDBSchema])
def get_cycle_strain(cycle_number:str | None = None):
        with Session(engine) as session:
            stmt = select(CycleStrainDB)
            if (cycle_number):
                stmt = stmt.filter(CycleStrainDB.cycle_number == cycle_number)
            stmt = stmt.order_by(CycleStrainDB.id)
            result = session.execute(stmt)
            strain = result.scalars().all()
            return strain 


@router.get("/strains", response_model=list[StrainsDBSchema])
def get_strains():
    with Session(engine) as session:
        stmt = select(StrainsDB)
        result = session.execute(stmt)
        strains = result.scalars().all()
        return strains

@router.post("/soil_readings", response_model=SoilReadingsDBSchema)
def create_soil_readings(soilReadingCreate: SoilReadingCreateSchema):
  with Session(engine) as session:
        soil_reading = SoilReadingsDB(**soilReadingCreate.model_dump())
        session.add(soil_reading)
        session.commit()
        session.refresh(soil_reading)
        return soil_reading


@router.post("/environmental_readings", response_model=EnvironmentalReadingsDBSchema)
def create_environmental_reading(envReadingCreate: EnvironmentalReadingCreateSchema):
    with Session(engine) as session:
        env_reading = EnvironmentalReadingsDB(**envReadingCreate.model_dump())
        session.add(env_reading)
        session.commit()
        session.refresh(env_reading)
        return env_reading