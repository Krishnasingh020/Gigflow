import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchGigs } from '../redux/gigSlice';

const Home = () => {
    const [search, setSearch] = useState('');
    const dispatch = useDispatch();
    const { gigs, loading } = useSelector((state) => state.gigs);
    const { userInfo } = useSelector((state) => state.auth);

    useEffect(() => {
        dispatch(fetchGigs(search));
    }, [dispatch, search]);

    const handleSearch = (e) => {
        setSearch(e.target.value);
    };

    return (
        <div className="container mx-auto p-8">
            <div className="text-center mb-12">
                <h1 className="text-5xl font-bold mb-4 text-blue-600">GigFlow</h1>
                <p className="text-xl text-gray-600">Where Talent Meets Opportunity.</p>
            </div>

            <div className="max-w-xl mx-auto mb-10">
                <input
                    type="text"
                    placeholder="Search for gigs..."
                    className="w-full p-4 border rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    value={search}
                    onChange={handleSearch}
                />
            </div>

            {loading ? (
                <p className="text-center">Loading gigs...</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {gigs.length === 0 ? (
                        <p className="text-center col-span-3 text-gray-500">No open gigs found.</p>
                    ) : (
                        gigs.map((gig) => (
                            <div key={gig._id} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                                {userInfo ? (
                                    <Link to={`/gigs/${gig._id}`}>
                                        <h3 className="text-xl font-bold mb-2 hover:text-blue-600 cursor-pointer">{gig.title}</h3>
                                    </Link>
                                ) : (
                                    <h3 className="text-xl font-bold mb-2">{gig.title}</h3>
                                )}
                                <p className="text-gray-600 mb-4 line-clamp-3">{gig.description}</p>
                                <div className="flex justify-between items-center mb-4">
                                    <span className="font-bold text-green-600">${gig.budget}</span>
                                    <span className="text-sm text-gray-500">Posted by {gig.ownerId?.name || 'Unknown'}</span>
                                </div>
                                {userInfo && !userInfo.isClient && (
                                    <Link
                                        to={`/gigs/${gig._id}`}
                                        className="block text-center bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
                                    >
                                        View & Apply
                                    </Link>
                                )}
                                {!userInfo && (
                                    <Link to="/login" className="block text-center text-blue-500 hover:underline">
                                        Login to Apply
                                    </Link>
                                )}
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
};

export default Home;
