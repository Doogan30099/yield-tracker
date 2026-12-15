from fastapi import APIRouter
from CultModels.models import RoomDBSchema, RoomDB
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
