import React from 'react';
import { useAppContext } from '../context/AppContext';
import { RoadmapLevel } from '../types';
import NoSkillPage from './NoSkillPage';

const SkillTreePage: React.FC = () => {
    const { roadmap, progress } = useAppContext();

    if (!roadmap) {
        return <NoSkillPage />;
    }

    return (
        <div className="animate-fade-in p-4">
            <h1 className="text-3xl md:text-4xl font-bold mb-2 text-center">Skill Tree: <span className="text-brand-primary">{roadmap.skill}</span></h1>
            <p className="text-lg text-gray-400 mb-8 text-center">Visualize your learning path from roots to mastery.</p>
            
            <div className="flex flex-col items-center space-y-4">
                {roadmap.levels.map((level: RoadmapLevel, levelIndex) => (
                    <React.Fragment key={level.title}>
                        <div className="w-full max-w-4xl">
                            <h2 className="text-2xl font-bold text-center text-brand-light p-2 bg-gray-800 rounded-lg">{level.title}</h2>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12 w-full max-w-6xl py-8 relative">
                            {level.topics.map((topic, topicIndex) => {
                                const isCompleted = progress.completedTopics.includes(topic.id);
                                return (
                                    <div key={topic.id} className="relative flex justify-center animate-slide-in-up" style={{ animationDelay: `${topicIndex * 50}ms` }}>
                                        <div className={`w-36 h-36 rounded-full flex flex-col items-center justify-center p-4 text-center border-4 transition-all duration-300 ${isCompleted ? 'bg-green-500 border-green-300 shadow-lg shadow-green-500/20' : 'bg-gray-700 border-gray-500'}`}>
                                            <p className={`font-bold text-sm ${isCompleted ? 'text-white' : 'text-gray-200'}`}>{topic.title}</p>
                                            <p className={`text-xs mt-1 ${isCompleted ? 'text-green-100' : 'text-gray-400'}`}>{topic.hours} hrs</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        
                        {levelIndex < roadmap.levels.length - 1 && (
                            <div className="w-1 h-16 bg-gray-600 rounded-full" />
                        )}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
};

export default SkillTreePage;