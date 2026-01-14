import { useSelector } from 'react-redux';
import PostGig from '../components/PostGig';
import MyGigs from '../components/MyGigs';

const Dashboard = () => {
    const { userInfo } = useSelector((state) => state.auth);

    return (
        <div className="container mx-auto p-8">
            <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
            <p className="text-xl mb-8">Welcome, {userInfo?.name}!</p>

            {userInfo?.isClient ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <PostGig />
                    <MyGigs />
                </div>
            ) : (
                <div className="bg-white p-6 rounded shadow-md">
                    <h2 className="text-xl font-bold mb-4">Find Work</h2>
                    <p>Go to the Home page to browse available gigs!</p>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
