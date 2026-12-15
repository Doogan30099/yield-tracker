from pydantic import BaseModel, ConfigDict
from sqlalchemy.orm import Mapped,mapped_column
from sqlalchemy import String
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








