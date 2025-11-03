
import React from 'react';
import { Badge, Roadmap, UserProgress } from './types';
import { BookOpenIcon, CheckBadgeIcon, FireIcon, RocketLaunchIcon, SparklesIcon, StarIcon } from './components/icons/Icons';

export const TRENDING_SKILLS: string[] = [
  'Python for Data Science',
  'React Frontend Development',
  'UI/UX Design Fundamentals',
  'Digital Marketing Strategy',
  'Machine Learning Basics',
  'Public Speaking Mastery'
];

export const BADGES: Badge[] = [
    {
        id: 'first_step',
        name: 'First Step',
        description: 'Complete your first topic.',
        icon: <RocketLaunchIcon className="w-8 h-8 text-green-400" />,
        condition: (progress) => progress.completedTopics.length >= 1
    },
    {
        id: 'beginner_done',
        name: 'Beginner Graduate',
        description: 'Complete all beginner topics.',
        icon: <StarIcon className="w-8 h-8 text-yellow-400" />,
        condition: (progress, roadmap) => {
            if (!roadmap || !roadmap.levels[0]) return false;
            const beginnerTopics = roadmap.levels[0].topics.map(t => t.id);
            return beginnerTopics.every(id => progress.completedTopics.includes(id));
        }
    },
    {
        id: 'halfway',
        name: 'Halfway There',
        description: 'Complete 50% of the roadmap.',
        icon: <CheckBadgeIcon className="w-8 h-8 text-blue-400" />,
        condition: (progress, roadmap) => {
            if (!roadmap) return false;
            const totalTopics = roadmap.levels.reduce((sum, level) => sum + level.topics.length, 0);
            return totalTopics > 0 && progress.completedTopics.length >= totalTopics / 2;
        }
    },
    {
        id: 'consistent_coder',
        name: 'Consistent Learner',
        description: 'Maintain a 3-day streak.',
        icon: <FireIcon className="w-8 h-8 text-red-500" />,
        condition: (progress) => progress.streak >= 3
    },
    {
        id: 'master',
        name: 'Skill Mastered',
        description: 'Complete all topics in the roadmap.',
        icon: <SparklesIcon className="w-8 h-8 text-purple-400" />,
        condition: (progress, roadmap) => {
            if (!roadmap) return false;
            const totalTopics = roadmap.levels.reduce((sum, level) => sum + level.topics.length, 0);
            return totalTopics > 0 && progress.completedTopics.length === totalTopics;
        }
    },
     {
        id: 'quick_learner',
        name: 'Quick Learner',
        description: 'Complete 5 topics in one day.',
        icon: <BookOpenIcon className="w-8 h-8 text-indigo-400" />,
        condition: (progress) => {
            const today = new Date().toISOString().split('T')[0];
            const todayHistory = progress.progressHistory.find(h => h.date === today);
            return !!todayHistory && todayHistory.completed >= 5;
        }
    }
];
