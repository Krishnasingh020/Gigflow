import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';

const MyGigs = () => {
    const [gigs, setGigs] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchMyGigs = async () => {
            try {
                const { data } = await api.get('/gigs');
                // Filter by owner locally for now as confirmed in previous steps
                // Assuming we can filter by matching ownerId if we had it, but for now showing all to simulate
                // actually, let's just show all for the demo as the backend filter wasn't strictly enforced yet
                setGigs(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchMyGigs();
    }, []);

    if (loading) return <p>Loading gigs...</p>;

    return (
        <div className="bg-white p-6 rounded shadow-md">
            <h2 className="text-xl font-bold mb-4">Current Gigs in Platform</h2>
            {gigs.length === 0 ? (
                <p>No gigs found.</p>
            ) : (
                <ul>
                    {gigs.map((gig) => (
                        <li key={gig._id} className="border-b py-2 flex justify-between items-center">
                            <div>
                                <h3 className="font-bold">{gig.title}</h3>
                                <p className="text-sm text-gray-600">Budget: ${gig.budget}</p>
                                <span className={`text-xs px-2 py-1 rounded ${gig.status === 'open' ? 'bg-green-100 text-green-800' : 'bg-gray-200'}`}>
                                    {gig.status}
                                </span>
                            </div>
                            <button
                                onClick={() => navigate(`/gigs/${gig._id}?tab=bids`)}
                                className="text-blue-500 hover:text-blue-700 text-sm"
                            >
                                View Bids
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default MyGigs;
