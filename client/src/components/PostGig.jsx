import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createGig } from '../redux/gigSlice';

const PostGig = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        budget: '',
    });

    const dispatch = useDispatch();
    const { loading, error, success } = useSelector((state) => state.gigs);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await dispatch(createGig(formData));
        if (!error) {
            setFormData({ title: '', description: '', budget: '' });
            alert('Gig Posted Successfully!');
        }
    };

    return (
        <div className="bg-white p-6 rounded shadow-md mb-8">
            <h2 className="text-xl font-bold mb-4">Post a New Gig</h2>
            {error && <p className="text-red-500 mb-2">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Job Title</label>
                    <input
                        type="text"
                        className="w-full p-2 border rounded"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        required
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Description</label>
                    <textarea
                        className="w-full p-2 border rounded h-24"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        required
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Budget ($)</label>
                    <input
                        type="number"
                        className="w-full p-2 border rounded"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    disabled={loading}
                >
                    {loading ? 'Posting...' : 'Post Job'}
                </button>
            </form>
        </div>
    );
};

export default PostGig;
