const express = require('express');
const { createGig, getGigs, getGigById } = require('../controllers/gigController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
    .get(getGigs)
    .post(protect, createGig);

router.route('/:id').get(getGigById);

module.exports = router;
