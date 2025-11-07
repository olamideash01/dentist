from pydantic import BaseModel, Field
from typing import Optional, Literal
from datetime import datetime
import uuid

# Appointment Models
class AppointmentCreate(BaseModel):
    name: str
    phone: str
    email: Optional[str] = None
    service: str
    date: str
    time: str
    message: Optional[str] = None

class Appointment(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: Optional[str] = None
    service: str
    date: str
    time: str
    message: Optional[str] = None
    status: Literal["pending", "confirmed", "cancelled"] = "pending"
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

class AppointmentUpdate(BaseModel):
    status: Optional[Literal["pending", "confirmed", "cancelled"]] = None

# Contact Models
class ContactCreate(BaseModel):
    name: str
    phone: str
    message: str

class Contact(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    message: str
    status: Literal["unread", "read"] = "unread"
    createdAt: datetime = Field(default_factory=datetime.utcnow)
