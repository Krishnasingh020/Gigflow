import { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import api from '../api/axiosConfig';
import { placeBid, fetchBidsForGig, hireFreelancer, resetBidStatus } from '../redux/bidSlice';

const GigDetails = () => {
    const { id } = useParams();
    const [gig, setGig] = useState(null);
    const [gigLoading, setGigLoading] = useState(true);
    const [error, setError] = useState(false);

    // Form State
    const [bidMessage, setBidMessage] = useState('');
    const [bidPrice, setBidPrice] = useState('');

    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Redux State
    const { userInfo } = useSelector((state) => state.auth);
    const { bids, loading: bidsLoading, error: bidError, success: bidSuccess } = useSelector((state) => state.bids || {});

    // 1. Fetch Gig Details
    useEffect(() => {
        let isMounted = true;
        const fetchGigDetails = async () => {
            try {
                setGigLoading(true);
                const { data } = await api.get(`/gigs/${id}`);
                if (isMounted) {
                    setGig(data);
                    setError(false);
                }
            } catch (error) {
                console.error("Failed to fetch gig:", error);
                if (isMounted) setError(true);
            } finally {
                if (isMounted) setGigLoading(false);
            }
        };
        fetchGigDetails();
        return () => { isMounted = false; };
    }, [id]);

    // 2. Fetch Bids (Client Only)
    useEffect(() => {
        if (gig && userInfo?.isClient && gig.ownerId?._id === userInfo._id) {
            dispatch(fetchBidsForGig(id));
        }
    }, [gig, userInfo, dispatch, id]);

    // 3. Handle Bid Success
    useEffect(() => {
        if (bidSuccess) {
            alert('Action Successful!');
            dispatch(resetBidStatus());
            if (userInfo?.isClient) {
                window.location.reload();
            } else {
                navigate('/dashboard');
            }
        }
    }, [bidSuccess, navigate, dispatch, userInfo]);

    // Handlers
    const handlePlaceBid = (e) => {
        e.preventDefault();
        dispatch(placeBid({ gigId: id, message: bidMessage, price: bidPrice }));
    };

    const handleHire = (bidId) => {
        if (window.confirm('Are you sure you want to hire this freelancer?')) {
            dispatch(hireFreelancer(bidId));
        }
    };

    // Tab Logic
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const showBidsInitial = searchParams.get('tab') === 'bids';
    const [showBidsSection, setShowBidsSection] = useState(showBidsInitial);

    useEffect(() => {
        setShowBidsSection(showBidsInitial);
    }, [showBidsInitial]);

    // --- RENDER GUARDS ---
    if (error) return <div className="text-center mt-10 text-red-500">Error loading gig. Please try again.</div>;
    if (gigLoading || !gig) return <div className="text-center mt-10">Loading details...</div>;

    const isOwner = userInfo?.isClient && gig.ownerId?._id === userInfo._id;

    return (
        <div className="container mx-auto p-8">
            <div className="bg-white p-8 rounded shadow-lg mb-8">
                {/* Header */}
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-3xl font-bold mb-4">{gig.title}</h1>
                        <p className="text-gray-600 mb-6">{gig.description}</p>
                    </div>
                    <div className="text-right">
                        <span className={`px-3 py-1 rounded text-sm font-bold ${gig.status === 'open' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                            {gig.status?.toUpperCase()}
                        </span>
                        <p className="mt-2 text-2xl font-bold text-green-600">${gig.budget}</p>
                        <p className="text-sm text-gray-400 mt-1">Posted by: {gig.ownerId?.name || 'Unknown'}</p>
                    </div>
                </div>

                {/* Freelancer Bidding Form - Only for Non-Clients on Open Gigs */}
                {userInfo && !userInfo.isClient && gig.status === 'open' && (
                    <div className="mt-8 border-t pt-6">
                        <h2 className="text-xl font-bold mb-4">Place Your Bid</h2>
                        {bidError && <p className="text-red-500 mb-2">{bidError}</p>}
                        <form onSubmit={handlePlaceBid} className="space-y-4 max-w-lg">
                            <div>
                                <label className="block text-gray-700">Cover Letter</label>
                                <textarea
                                    className="w-full p-2 border rounded"
                                    value={bidMessage}
                                    onChange={(e) => setBidMessage(e.target.value)}
                                    required
                                    placeholder="Why are you the best fit?"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700">Your Price ($)</label>
                                <input
                                    type="number"
                                    className="w-full p-2 border rounded"
                                    value={bidPrice}
                                    onChange={(e) => setBidPrice(e.target.value)}
                                    required
                                    placeholder="e.g. 50"
                                />
                            </div>
                            <button
                                type="submit"
                                className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
                                disabled={bidsLoading}
                            >
                                {bidsLoading ? 'Submitting...' : 'Submit Proposal'}
                            </button>
                        </form>
                    </div>
                )}

                {/* Owner Toggle for Bids */}
                {isOwner && !showBidsSection && (
                    <div className="mt-6 border-t pt-4">
                        <button
                            onClick={() => setShowBidsSection(true)}
                            className="text-blue-600 font-bold hover:underline"
                        >
                            Show Received Bids ↓
                        </button>
                    </div>
                )}
            </div>

            {/* Bids Section (Client Only) */}
            {isOwner && showBidsSection && (
                <div className="bg-white p-8 rounded shadow-lg">
                    <div className="flex justify-between mb-6">
                        <h2 className="text-2xl font-bold">Received Bids</h2>
                        <button onClick={() => setShowBidsSection(false)} className="text-gray-500 hover:text-gray-700">Hide</button>
                    </div>

                    {!bids || !Array.isArray(bids) || bids.length === 0 ? (
                        <p className="text-gray-500 italic">No bids received yet.</p>
                    ) : (
                        <div className="space-y-4">
                            {bids.map((bid) => (
                                <div key={bid._id} className={`border p-4 rounded flex justify-between items-center ${bid.status === 'hired' ? 'border-green-500 bg-green-50' : ''}`}>
                                    <div>
                                        <h3 className="font-bold text-lg">{bid.freelancerId?.name || 'Unknown Freelancer'}</h3>
                                        <p className="text-gray-700 mt-1">{bid.message}</p>
                                        <div className="flex items-center gap-4 mt-2">
                                            <span className="font-bold text-blue-600">Bid: ${bid.price}</span>
                                            <span className={`text-xs px-2 py-1 rounded ${bid.status === 'hired' ? 'bg-green-200 text-green-800' :
                                                    bid.status === 'rejected' ? 'bg-red-200 text-red-800' : 'bg-gray-200'
                                                }`}>
                                                {bid.status.toUpperCase()}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Hire Button Logic */}
                                    {gig.status === 'open' && bid.status === 'pending' && (
                                        <button
                                            onClick={() => handleHire(bid._id)}
                                            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
                                        >
                                            Hire
                                        </button>
                                    )}
                                    {bid.status === 'hired' && <span className="text-green-600 font-bold px-4">HIRED</span>}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default GigDetails;
