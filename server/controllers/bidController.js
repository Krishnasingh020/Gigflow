const Bid = require('../models/Bid');
const Gig = require('../models/Gig');

// @desc    Place a bid on a gig
// @route   POST /api/bids
// @access  Private (Freelancer)
const placeBid = async (req, res) => {
    const { gigId, message, price } = req.body;

    const gig = await Gig.findById(gigId);
    if (!gig) {
        res.status(404).json({ message: 'Gig not found' });
        return;
    }

    // Prevent owner from bidding on their own gig
    if (gig.ownerId.toString() === req.user._id.toString()) {
        res.status(400).json({ message: 'You cannot bid on your own gig' });
        return;
    }

    // Check if already bid
    const existingBid = await Bid.findOne({ gigId, freelancerId: req.user._id });
    if (existingBid) {
        res.status(400).json({ message: 'You have already placed a bid on this gig' });
        return;
    }

    const bid = await Bid.create({
        gigId,
        freelancerId: req.user._id,
        message,
        price,
    });

    res.status(201).json(bid);
};

// @desc    Get all bids for a gig
// @route   GET /api/bids/:gigId
// @access  Private (Gig Owner Only)
const getBidsForGig = async (req, res) => {
    const gig = await Gig.findById(req.params.gigId);

    if (!gig) {
        res.status(404).json({ message: 'Gig not found' });
        return;
    }

    // Check if user is owner
    if (gig.ownerId.toString() !== req.user._id.toString()) {
        res.status(403).json({ message: 'Not authorized to view bids for this gig' });
        return;
    }

    const bids = await Bid.find({ gigId: req.params.gigId }).populate('freelancerId', 'name email');

    res.json(bids);
};

// @desc    Hire a freelancer (Atomic update logic)
// @route   PATCH /api/bids/:bidId/hire
// @access  Private (Gig Owner Only)
const hireFreelancer = async (req, res) => {
    const bid = await Bid.findById(req.params.bidId);

    if (!bid) {
        res.status(404).json({ message: 'Bid not found' });
        return;
    }

    const gig = await Gig.findById(bid.gigId);

    if (!gig) {
        res.status(404).json({ message: 'Gig not found' });
        return;
    }

    if (gig.ownerId.toString() !== req.user._id.toString()) {
        res.status(403).json({ message: 'Not authorized to hire for this gig' });
        return;
    }

    if (gig.status !== 'open') {
        res.status(400).json({ message: 'Gig is not open for hiring' });
        return;
    }

    // ATOMIC / TRANSACTIONAL LOGIC
    // 1. Update Gig status to assigned
    gig.status = 'assigned';
    await gig.save();

    // 2. Update chosen bid status to hired
    bid.status = 'hired';
    await bid.save();

    // 3. Reject all other bids for this gig
    await Bid.updateMany(
        { gigId: gig._id, _id: { $ne: bid._id } },
        { $set: { status: 'rejected' } }
    );

    res.json({ message: 'Freelancer hired successfully', bid });
};

module.exports = {
    placeBid,
    getBidsForGig,
    hireFreelancer,
};
