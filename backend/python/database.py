from sqlalchemy import create_engine 
import os
from dotenv import load_dotenv
from sqlalchemy.orm import DeclarativeBase



class Base(DeclarativeBase):
    pass





load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")
engine = create_engine(DATABASE_URL)

