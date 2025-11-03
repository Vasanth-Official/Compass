import React from 'react';
import { useAppContext } from '../context/AppContext';
import ProgressBar from '../components/ProgressBar';
import { CheckIcon } from '../components/icons/Icons';
import { Topic, RoadmapLevel } from '../types';
import NoSkillPage from './NoSkillPage';

interface TopicCardProps {
  topic: Topic;
  isCompleted: boolean;
  onToggle: (id: string) => void;
  isUnlocked: boolean;
}

const TopicCard: React.FC<TopicCardProps> = ({ topic, isCompleted, onToggle, isUnlocked }) => {
  return (
    <div
      className={`p-4 rounded-lg transition-all duration-300 flex items-start space-x-4 ${
        isUnlocked ? 'bg-gray-800' : 'bg-gray-800 opacity-50 cursor-not-allowed'
      }`}
    >
      <button
        onClick={() => isUnlocked && onToggle(topic.id)}
        disabled={!isUnlocked}
        className={`w-8 h-8 flex-shrink-0 rounded-full border-2 flex items-center justify-center transition-colors duration-300 ${
          isCompleted
            ? 'bg-green-500 border-green-500'
            : isUnlocked
            ? 'border-gray-500 hover:border-green-500'
            : 'border-gray-600'
        }`}
      >
        {isCompleted && <CheckIcon className="w-5 h-5 text-white" />}
      </button>
      <div className="flex-1">
        <h4 className={`font-semibold ${isUnlocked ? 'text-white' : 'text-gray-400'}`}>{topic.title}</h4>
        <p className="text-sm text-gray-400 mt-1">{topic.description}</p>
        <p className="text-xs text-brand-light mt-2">{topic.hours} hours</p>
      </div>
    </div>
  );
};

const RoadmapPage: React.FC = () => {
    const { roadmap, progress, toggleTopicComplete } = useAppContext();

    if (!roadmap) {
        return <NoSkillPage />;
    }

    const totalTopics = roadmap.levels.reduce((acc, level) => acc + level.topics.length, 0);
    const completedTopicsCount = progress.completedTopics.length;
    const overallProgress = totalTopics > 0 ? (completedTopicsCount / totalTopics) * 100 : 0;

    let completedInPreviousLevels = 0;

    return (
        <div className="animate-fade-in">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Your Roadmap to <span className="text-brand-primary">{roadmap.skill}</span></h1>
            <p className="text-lg text-gray-400 mb-6">Total estimated time: {roadmap.totalHours} hours</p>

            <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                    <h3 className="font-semibold">Overall Progress</h3>
                    <span className="text-brand-primary font-bold">{Math.round(overallProgress)}%</span>
                </div>
                <ProgressBar progress={overallProgress} />
            </div>

            <div className="space-y-12">
                {roadmap.levels.map((level: RoadmapLevel, levelIndex) => {
                    const topicsInLevel = level.topics.length;
                    const completedInLevel = level.topics.filter(t => progress.completedTopics.includes(t.id)).length;
                    const levelProgress = topicsInLevel > 0 ? (completedInLevel / topicsInLevel) * 100 : 0;
                    
                    const isLevelUnlocked = levelIndex === 0 || completedInPreviousLevels === roadmap.levels[levelIndex-1].topics.length;
                    
                    completedInPreviousLevels += completedInLevel;

                    return (
                        <div key={level.title} className="animate-slide-in-up" style={{ animationDelay: `${levelIndex * 100}ms`}}>
                           <div className="mb-4">
                             <h2 className="text-2xl font-bold mb-1">{level.title}</h2>
                             <ProgressBar progress={levelProgress} heightClass="h-1" colorClass="bg-brand-secondary" />
                           </div>
                            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                {level.topics.map(topic => (
                                    <TopicCard
                                        key={topic.id}
                                        topic={topic}
                                        isCompleted={progress.completedTopics.includes(topic.id)}
                                        onToggle={toggleTopicComplete}
                                        isUnlocked={isLevelUnlocked}
                                    />
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default RoadmapPage;