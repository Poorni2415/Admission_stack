const express = require('express');
const router = express.Router();
const {createEntry,getAllEntries,getEntry,deleteEntry,updateEntry}  = require('../controllers/reccontroller');

// Sample route for getting all workouts
router.get('/', getAllEntries);

// Sample route for getting one workouts
router.get('/:id', getEntry);

// Sample route for posting all workouts
router.post('/', createEntry);

// Sample route for getting all workouts
router.delete('/:id', deleteEntry);

// Sample route for getting all workouts
router.patch('/:id', updateEntry);

module.exports = router;


