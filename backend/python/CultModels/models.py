from pydantic import BaseModel, ConfigDict
from sqlalchemy.orm import Mapped,mapped_column
from datetime import date
from sqlalchemy import String, ForeignKey
from database import Base


class RoomDBSchema(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    room_type: str


class RoomDB(Base):
    __tablename__ = "rooms"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(255))
    room_type: Mapped[str] = mapped_column(String(255))


class CycleDBSchema(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    cycle_number: str
    room_id: int
    current_stage: str
    entered_propagation: date
    entered_vegetative: date | None
    entered_flowering: date | None
    date_harvested: date | None
    trim_start_date: date | None
    trim_end_date: date | None

class CycleDB(Base):
    __tablename__ = "cycles"
    id: Mapped[int] = mapped_column(primary_key=True)
    room_id: Mapped[int] = mapped_column(ForeignKey("rooms.id"), nullable=False)
    cycle_number: Mapped[str] = mapped_column(String(50))
    current_stage: Mapped[str] = mapped_column(String(50))
    entered_propagation: Mapped[date] = mapped_column()
    entered_vegetative: Mapped[date| None]  = mapped_column()
    entered_flowering: Mapped[date| None] = mapped_column()
    date_harvested: Mapped[date| None] = mapped_column()
    trim_start_date: Mapped[date| None] = mapped_column()
    trim_end_date: Mapped[date| None] = mapped_column()





