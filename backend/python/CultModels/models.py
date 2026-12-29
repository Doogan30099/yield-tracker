from pydantic import BaseModel, ConfigDict
from sqlalchemy.orm import Mapped,mapped_column
from datetime import date, datetime, time
from sqlalchemy import String, ForeignKey, Text, Numeric,Time, func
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


class EnvironmentalReadingsDB(Base):
    __tablename__ = "environmental_readings"
    id: Mapped[int] = mapped_column(primary_key=True)
    room_id: Mapped[int] = mapped_column(ForeignKey("rooms.id"), nullable=False)
    cycle_number: Mapped[str | None] = mapped_column(String(50))
    reading_date: Mapped[date] = mapped_column()
    recorded_at: Mapped[datetime | None] = mapped_column(server_default=func.now())
    temperature: Mapped[float | None] = mapped_column(Numeric(5, 2))
    humidity: Mapped[float | None] = mapped_column(Numeric(5, 2))
    co2_level: Mapped[float | None] = mapped_column(Numeric(10, 2))
    par: Mapped[float | None] = mapped_column(Numeric(10, 2))
    notes: Mapped[str | None] = mapped_column(Text)


class EnvironmentalReadingsDBSchema(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    room_id: int
    cycle_number: str | None
    reading_date: date
    recorded_at: datetime | None
    temperature: float | None
    humidity: float | None
    co2_level: float | None
    par: float | None
    notes: str | None


class EnvironmentalReadingCreateSchema(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    room_id: int
    cycle_number: str | None = None
    reading_date: date
    temperature: float | None = None
    humidity: float | None = None
    co2_level: float | None = None
    par: float | None = None
    notes: str | None = None



class RoomFeedReadingsDB(Base): 
    __tablename__="room_feed_readings"
    id: Mapped[int] = mapped_column(primary_key=True)
    room_id: Mapped[int] = mapped_column(ForeignKey("rooms.id"), nullable=False)
    cycle_number: Mapped[str | None] = mapped_column(String(50))
    reading_date: Mapped[date] = mapped_column()
    recorded_at: Mapped[datetime] = mapped_column(server_default=func.now())
    ec: Mapped[float | None] = mapped_column(Numeric(5, 2))
    ph: Mapped[float | None] = mapped_column(Numeric(5, 2))
    p1_time: Mapped[time | None] = mapped_column(Time)
    p1_amount: Mapped[int | None] = mapped_column()
    p2_time: Mapped[time | None] = mapped_column(Time)
    p2_amount: Mapped[int | None] = mapped_column()
    notes: Mapped[str | None] = mapped_column(Text)



class RoomFeedReadingsDBSchema(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int 
    room_id: int 
    cycle_number: str | None
    reading_date: date
    recorded_at: datetime
    ec: float | None
    ph: float | None
    p1_time: time | None
    p1_amount: int | None
    p2_time: time | None
    p2_amount: int | None
    notes: str | None


class RoomFeedReadingsCreateSchema(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    room_id: int 
    cycle_number: str | None = None
    reading_date: date
    ec: float | None = None
    ph: float | None = None
    p1_time: time | None = None
    p1_amount: int | None = None
    p2_time: time | None = None
    p2_amount: int | None = None
    notes: str | None = None

    




class SoilReadingsDB(Base): 
    __tablename__="soil_readings"
    id: Mapped[int] = mapped_column(primary_key=True)
    cycle_strain_id: Mapped[int] = mapped_column(ForeignKey("cycle_strain.id"), nullable=False)
    reading_date: Mapped[date] = mapped_column()
    recorded_at: Mapped[datetime] = mapped_column(server_default=func.now())
    water_content: Mapped[float | None] = mapped_column(Numeric(5, 2))
    soil_ec: Mapped[float | None] = mapped_column(Numeric(5, 2))
    notes: Mapped[str | None] = mapped_column(Text)



class SoilReadingsDBSchema(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    cycle_strain_id: int
    reading_date: date
    recorded_at: datetime
    water_content: float | None
    soil_ec: float | None
    notes: str | None


class CycleStrainDB(Base):
    __tablename__="cycle_strain"
    id: Mapped[int] = mapped_column(primary_key=True)
    cycle_number: Mapped[str] = mapped_column(String(50))
    strain_id: Mapped[int | None] = mapped_column(ForeignKey("strains.id"))
    date_cloned: Mapped[date | None] = mapped_column()
    clone_count: Mapped[int | None] = mapped_column()
    rooted_count: Mapped[int | None] = mapped_column()
    transplanted_count: Mapped[int | None] = mapped_column()


class CycleStrainDBSchema(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    cycle_number: str
    strain_id: int | None
    date_cloned: date | None
    clone_count: int | None
    rooted_count: int | None
    transplanted_count: int | None

class StrainsDB(Base):
    __tablename__="strains"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(255))
    notes: Mapped[str | None] = mapped_column(Text)

class StrainsDBSchema(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str
    notes: str | None

class SoilReadingCreateSchema(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    cycle_strain_id: int
    reading_date: date
    water_content: float | None = None 
    soil_ec: float | None = None
    notes: str | None = None

