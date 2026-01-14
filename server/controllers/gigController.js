const Gig = require('../models/Gig');

// @desc    Create a new gig
// @route   POST /api/gigs
// @access  Private
const createGig = async (req, res) => {
    const { title, description, budget } = req.body;

    if (!title || !description || !budget) {
        res.status(400).json({ message: 'Please add all fields' });
        return;
    }

    const gig = await Gig.create({
        title,
        description,
        budget,
        ownerId: req.user._id,
    });

    res.status(201).json(gig);
};

// @desc    Get all gigs (with search)
// @route   GET /api/gigs
// @access  Public
const getGigs = async (req, res) => {
    const keyword = req.query.search
        ? {
            title: {
                $regex: req.query.search,
                $options: 'i',
            },
        }
        : {};

    // Only show open gigs
    const gigs = await Gig.find({ ...keyword, status: 'open' }).populate('ownerId', 'name email');

    res.json(gigs);
};

// @desc    Get gig by ID
// @route   GET /api/gigs/:id
// @access  Public
const getGigById = async (req, res) => {
    try {
        const gig = await Gig.findById(req.params.id).populate('ownerId', 'name email');

        if (gig) {
            res.json(gig);
        } else {
            res.status(404).json({ message: 'Gig not found' });
        }
    } catch (error) {
        res.status(404).json({ message: 'Gig not found' });
    }
};

module.exports = {
    createGig,
    getGigs,
    getGigById,
};
