import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { register, clearError } from '../redux/authSlice';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        isClient: true,
    });

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error, userInfo } = useSelector((state) => state.auth);

    useEffect(() => {
        if (userInfo) {
            navigate('/dashboard');
        }
        return () => {
            dispatch(clearError());
        };
    }, [userInfo, navigate, dispatch]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(register(formData));
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-96">
                <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
                {error && <div className="bg-red-100 text-red-700 p-2 mb-4 rounded">{error}</div>}

                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Name</label>
                    <input
                        type="text"
                        name="name"
                        className="w-full p-2 border rounded"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Email</label>
                    <input
                        type="email"
                        name="email"
                        className="w-full p-2 border rounded"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Password</label>
                    <input
                        type="password"
                        name="password"
                        className="w-full p-2 border rounded"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-6">
                    <label className="block text-gray-700 mb-2 font-bold">I want to...</label>
                    <div className="flex gap-4">
                        <label className={`flex-1 border p-3 rounded cursor-pointer text-center ${formData.isClient ? 'bg-blue-100 border-blue-500' : 'bg-gray-50'}`}>
                            <input
                                type="radio"
                                name="role"
                                className="hidden"
                                checked={formData.isClient}
                                onChange={() => setFormData(prev => ({ ...prev, isClient: true }))}
                            />
                            <span className="font-bold text-blue-700">HIRE Talent</span>
                            <div className="text-xs text-gray-500 mt-1">I am a Client</div>
                        </label>
                        <label className={`flex-1 border p-3 rounded cursor-pointer text-center ${!formData.isClient ? 'bg-green-100 border-green-500' : 'bg-gray-50'}`}>
                            <input
                                type="radio"
                                name="role"
                                className="hidden"
                                checked={!formData.isClient}
                                onChange={() => setFormData(prev => ({ ...prev, isClient: false }))}
                            />
                            <span className="font-bold text-green-700">FIND Work</span>
                            <div className="text-xs text-gray-500 mt-1">I am a Freelancer</div>
                        </label>
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600"
                    disabled={loading}
                >
                    {loading ? 'Registering...' : 'Register'}
                </button>
            </form>
        </div>
    );
};

export default Register;
