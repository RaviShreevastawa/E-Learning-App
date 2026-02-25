// controllers/contactController.js
import { asyncHandler } from '../utils/asyncHandler.js';
import Contact from '../Model/contactSchema.js';

// Add a contact
export const addContact = asyncHandler (async(req, res) => {
    const { name, email, subject, message } = req.body;

    // Validate all fields are present
    if (!name || !email || !subject || !message) {
        return res.status(400).json({ message: 'All fields are required.' });
    }

    try {
        // Create new contact object
        const newContact = new Contact({
            name,
            email,
            subject,
            message,
        });

        // Save contact to database
        await newContact.save();
        res.status(201).json({
            message: 'Contact added successfully!',
            contact: newContact,
        });
    } catch (err) {
        res.status(500).json({
            message: 'Error saving contact.',
            error: err.message,
        });
    }
});

// Get all contacts (if needed for admin or testing purposes)
export const getContacts = asyncHandler (async(req, res) => {
    try {
        const contacts = await Contact.find();
        res.status(200).json({ contacts });
    } catch (err) {
        res.status(500).json({
            message: 'Error fetching contacts.',
            error: err.message,
        });
    }
});
