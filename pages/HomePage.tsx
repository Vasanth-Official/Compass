import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { TRENDING_SKILLS } from '../constants';
import { AdjustmentsHorizontalIcon, RoadmapIcon } from '../components/icons/Icons';
import LoadingAnimation from '../components/LoadingAnimation';

const HomePage: React.FC = () => {
    const [query, setQuery] = useState('');
    const [searchedSkill, setSearchedSkill] = useState('');
    const { searchSkill, loading, error, roadmap } = useAppContext();

    const handleSearch = async (skill: string) => {
        if (!skill.trim()) return;
        setSearchedSkill(skill);
        await searchSkill(skill);
    };

    if (loading) {
        return <LoadingAnimation skillName={searchedSkill} />
    }

    if (roadmap) {
        return (
            <div className="flex flex-col items-center justify-center min-h-full text-center p-4 animate-fade-in">
                <div className="w-full max-w-2xl">
                    <h2 className="text-4xl font-bold text-green-400 mb-4">Your Journey Awaits!</h2>
                    <p className="text-xl text-gray-300 mb-8">
                        Your personalized roadmap for <span className="font-bold text-brand-light">{roadmap.skill}</span> is ready.
                    </p>
                    <Link
                        to="/roadmap"
                        className="inline-flex items-center gap-2 bg-brand-primary text-white font-semibold px-6 py-3 rounded-full hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-brand-primary transition-colors duration-300"
                    >
                        <RoadmapIcon className="w-5 h-5" />
                        <span>View Your Roadmap</span>
                    </Link>
                </div>
            </div>
        )
    }
    
    return (
        <div className="flex flex-col items-center justify-center min-h-full text-center p-4 animate-fade-in">
            <div className="w-full max-w-2xl">
                <div className="flex justify-center items-center gap-4 mb-4">
                     <AdjustmentsHorizontalIcon className="w-16 h-16 text-brand-primary" />
                     <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-brand-primary to-brand-secondary text-transparent bg-clip-text">
                        Compass
                    </h1>
                </div>
                <p className="text-xl md:text-2xl text-gray-300 mb-8">
                    Your AI-powered guide to mastering any skill.
                </p>

                <div className="relative mb-8">
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSearch(query)}
                        placeholder="What skill do you want to master?"
                        className="w-full p-4 pl-6 pr-32 text-lg bg-gray-800 border-2 border-gray-700 rounded-full focus:ring-2 focus:ring-brand-primary focus:outline-none transition-all duration-300"
                        disabled={loading}
                    />
                    <button
                        onClick={() => handleSearch(query)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-brand-primary text-white font-semibold px-6 py-2.5 rounded-full hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-brand-primary transition-colors duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed"
                        disabled={loading}
                    >
                        {loading ? (
                            <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
                        ) : "Start"}
                    </button>
                </div>

                {error && <p className="text-red-400 mb-6">{error}</p>}

                <div className="animate-slide-in-up">
                    <h3 className="text-lg text-gray-400 mb-4">Or try a trending skill:</h3>
                    <div className="flex flex-wrap justify-center gap-3">
                        {TRENDING_SKILLS.map(skill => (
                            <button
                                key={skill}
                                onClick={() => handleSearch(skill)}
                                className="px-4 py-2 bg-gray-700 text-gray-200 rounded-full hover:bg-brand-primary hover:text-white transition-colors duration-300 disabled:opacity-50"
                                disabled={loading}
                            >
                                {skill}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;