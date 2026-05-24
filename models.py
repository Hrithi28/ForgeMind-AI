from sqlalchemy import Column, Integer, String, Float
from database import Base

class Agent(Base):
    __tablename__ = "agents"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    type = Column(String)
    status = Column(String)
    model = Column(String)
    tasks = Column(Integer, default=0)
    accuracy = Column(String, default="100%")
    uptime = Column(String, default="100%")
    icon = Column(String, default="🤖")
    color = Column(String, default="#00d4ff")
