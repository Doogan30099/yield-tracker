from sqlalchemy.orm import Mapped,mapped_column
from sqlalchemy import String
from database import Base
from datetime import date
from typing import Optional
from dotenv import load_dotenv



class Harvest(Base):
    __tablename__ = "harvests"
    id:Mapped[int] = mapped_column(primary_key=True)
    harvest_date: Mapped[date] = mapped_column()
    trim_start_date: Mapped[date] = mapped_column()
    cycle_number: Mapped[str] = mapped_column(String(50))
    strain: Mapped[str] = mapped_column(String(50))
    grade_a_grams: Mapped[Optional[float]] = mapped_column()
    extraction_grams: Mapped[Optional[float]] = mapped_column()
    plant_count: Mapped[Optional[int]] = mapped_column()
    avg_potency_pct: Mapped[Optional[float]] = mapped_column()
    grams_per_plant: Mapped[Optional[float]] = mapped_column()

load_dotenv()