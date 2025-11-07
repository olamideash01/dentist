from fastapi import APIRouter, HTTPException
from typing import List
from models import Contact, ContactCreate
from database import get_db
import logging

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/contacts", tags=["contacts"])

@router.post("", response_model=dict, status_code=201)
async def create_contact(contact: ContactCreate):
    """
    Submit a contact message
    """
    try:
        db = await get_db()
        
        # Create contact object
        new_contact = Contact(**contact.dict())
        contact_dict = new_contact.dict()
        
        # Insert into database
        result = await db.contacts.insert_one(contact_dict)
        
        logger.info(f"New contact message received: {new_contact.id}")
        
        return {
            "success": True,
            "message": "Message sent successfully! We'll get back to you soon.",
            "contact": {
                "id": new_contact.id,
                "name": new_contact.name
            }
        }
    except Exception as e:
        logger.error(f"Error creating contact: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to send message: {str(e)}")

@router.get("", response_model=dict)
async def get_all_contacts():
    """
    Get all contact messages (for admin use)
    """
    try:
        db = await get_db()
        contacts = await db.contacts.find().sort("createdAt", -1).to_list(1000)
        
        return {
            "success": True,
            "count": len(contacts),
            "contacts": contacts
        }
    except Exception as e:
        logger.error(f"Error fetching contacts: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to fetch contacts: {str(e)}")

@router.patch("/{contact_id}", response_model=dict)
async def mark_contact_read(contact_id: str):
    """
    Mark a contact message as read
    """
    try:
        db = await get_db()
        
        result = await db.contacts.update_one(
            {"id": contact_id},
            {"$set": {"status": "read"}}
        )
        
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Contact message not found")
        
        logger.info(f"Contact message marked as read: {contact_id}")
        
        return {
            "success": True,
            "message": "Contact marked as read"
        }
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating contact: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to update contact: {str(e)}")
