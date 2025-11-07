from fastapi import APIRouter, HTTPException
from typing import List
from models import Appointment, AppointmentCreate, AppointmentUpdate
from database import get_db
from datetime import datetime
import logging

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/appointments", tags=["appointments"])

@router.post("", response_model=dict, status_code=201)
async def create_appointment(appointment: AppointmentCreate):
    """
    Create a new appointment booking
    """
    try:
        db = await get_db()
        
        # Create appointment object
        new_appointment = Appointment(**appointment.dict())
        appointment_dict = new_appointment.dict()
        
        # Insert into database
        result = await db.appointments.insert_one(appointment_dict)
        
        logger.info(f"New appointment created: {new_appointment.id}")
        
        return {
            "success": True,
            "message": "Appointment booked successfully! We'll contact you within 24 hours to confirm.",
            "appointment": {
                "id": new_appointment.id,
                "name": new_appointment.name,
                "service": new_appointment.service,
                "date": new_appointment.date,
                "time": new_appointment.time
            }
        }
    except Exception as e:
        logger.error(f"Error creating appointment: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to create appointment: {str(e)}")

@router.get("", response_model=dict)
async def get_all_appointments():
    """
    Get all appointments (for admin use)
    """
    try:
        db = await get_db()
        appointments = await db.appointments.find({}, {"_id": 0}).sort("createdAt", -1).to_list(1000)
        
        # Convert datetime objects to ISO strings
        for apt in appointments:
            if 'createdAt' in apt:
                apt['createdAt'] = apt['createdAt'].isoformat()
            if 'updatedAt' in apt:
                apt['updatedAt'] = apt['updatedAt'].isoformat()
        
        return {
            "success": True,
            "count": len(appointments),
            "appointments": appointments
        }
    except Exception as e:
        logger.error(f"Error fetching appointments: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to fetch appointments: {str(e)}")

@router.get("/{appointment_id}", response_model=dict)
async def get_appointment(appointment_id: str):
    """
    Get a specific appointment by ID
    """
    try:
        db = await get_db()
        appointment = await db.appointments.find_one({"id": appointment_id}, {"_id": 0})
        
        if not appointment:
            raise HTTPException(status_code=404, detail="Appointment not found")
        
        # Convert datetime objects to ISO strings
        if 'createdAt' in appointment:
            appointment['createdAt'] = appointment['createdAt'].isoformat()
        if 'updatedAt' in appointment:
            appointment['updatedAt'] = appointment['updatedAt'].isoformat()
        
        return {
            "success": True,
            "appointment": appointment
        }
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching appointment: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to fetch appointment: {str(e)}")

@router.patch("/{appointment_id}", response_model=dict)
async def update_appointment(appointment_id: str, update_data: AppointmentUpdate):
    """
    Update appointment status (confirm/cancel)
    """
    try:
        db = await get_db()
        
        # Prepare update data
        update_dict = {k: v for k, v in update_data.dict().items() if v is not None}
        update_dict["updatedAt"] = datetime.utcnow()
        
        # Update appointment
        result = await db.appointments.update_one(
            {"id": appointment_id},
            {"$set": update_dict}
        )
        
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Appointment not found")
        
        # Fetch updated appointment
        updated_appointment = await db.appointments.find_one({"id": appointment_id})
        
        logger.info(f"Appointment updated: {appointment_id}")
        
        return {
            "success": True,
            "message": "Appointment updated successfully",
            "appointment": updated_appointment
        }
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating appointment: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to update appointment: {str(e)}")
