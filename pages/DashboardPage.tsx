import React from 'react';
import { useAppContext } from '../context/AppContext';
import { BADGES } from '../constants';
import Badge from '../components/Badge';
import { FireIcon, SparklesIcon, StarIcon } from '../components/icons/Icons';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import NoSkillPage from './NoSkillPage';

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string | number; color: string }> = ({ icon, label, value, color }) => (
    <div className="bg-gray-800 p-6 rounded-lg flex items-center space-x-4">
        <div className={`p-3 rounded-full bg-${color}-500/20 text-${color}-400`}>
            {icon}
        </div>
        <div>
            <p className="text-gray-400 text-sm">{label}</p>
            <p className="text-2xl font-bold text-white">{value}</p>
        </div>
    </div>
);

const DashboardPage: React.FC = () => {
    const { roadmap, progress, settings, setDailyGoal } = useAppContext();

    if (!roadmap) {
        return <NoSkillPage />;
    }

    const totalTopics = roadmap.levels.reduce((acc, level) => acc + level.topics.length, 0);
    const completedTopics = progress.completedTopics.length;
    const completionPercentage = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
    
    const chartData = progress.progressHistory.map(h => ({ name: new Date(h.date).toLocaleDateString('en-US', {month: 'short', day: 'numeric'}), completed: h.completed}));
    
    const unlockedBadges = BADGES.filter(b => progress.badges.includes(b.id));
    const lockedBadges = BADGES.filter(b => !progress.badges.includes(b.id));

    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">Your Dashboard</h1>
                <p className="text-lg text-gray-400">Track your progress for <span className="font-semibold text-brand-light">{roadmap.skill}</span>.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard icon={<SparklesIcon className="w-6 h-6" />} label="XP Points" value={progress.xp} color="yellow" />
                <StatCard icon={<FireIcon className="w-6 h-6" />} label="Current Streak" value={`${progress.streak} days`} color="red" />
                <StatCard icon={<StarIcon className="w-6 h-6" />} label="Completion" value={`${completionPercentage}%`} color="blue" />
            </div>

            <div className="bg-gray-800 p-6 rounded-lg">
                <h2 className="text-xl font-bold mb-4">Progress Over Time</h2>
                <div style={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer>
                        <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
                            <XAxis dataKey="name" stroke="#a0aec0" />
                            <YAxis stroke="#a0aec0" allowDecimals={false} />
                            <Tooltip contentStyle={{ backgroundColor: '#1a202c', border: '1px solid #4a5568' }} />
                            <Legend />
                            <Line type="monotone" dataKey="completed" name="Topics Completed" stroke="#4f46e5" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }}/>
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-gray-800 p-6 rounded-lg">
                    <h2 className="text-xl font-bold mb-4">Badges</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {unlockedBadges.map(badge => <Badge key={badge.id} badge={badge} isUnlocked={true} />)}
                        {lockedBadges.map(badge => <Badge key={badge.id} badge={badge} isUnlocked={false} />)}
                    </div>
                </div>

                <div className="bg-gray-800 p-6 rounded-lg">
                    <h2 className="text-xl font-bold mb-4">Daily Goal</h2>
                    <p className="text-gray-400 mb-4">Set how many hours you plan to study each day. This helps in estimating your journey's timeline.</p>
                    <div className="flex items-center space-x-4">
                        <input
                            type="range"
                            min="1"
                            max="8"
                            step="1"
                            value={settings.dailyGoal}
                            onChange={(e) => setDailyGoal(Number(e.target.value))}
                            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                        />
                        <span className="font-bold text-lg text-brand-primary w-24 text-center">{settings.dailyGoal} hours/day</span>
                    </div>
                     <p className="text-sm text-gray-400 mt-4">Estimated completion: <span className="font-semibold text-white">{Math.ceil(roadmap.totalHours / settings.dailyGoal)} days</span></p>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;