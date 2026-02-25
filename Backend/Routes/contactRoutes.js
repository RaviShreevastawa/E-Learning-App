// routes/contactRoutes.js

import express from 'express';
import { addContact, getContacts } from '../Controllers/contactController.js';

const router = express.Router();

// Route to add a new contact
router.route('/contacts').post(addContact);

// Route to get all contacts (optional)
router.route('/contacts').get(getContacts);

export default router;