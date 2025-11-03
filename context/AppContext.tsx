
import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Roadmap, UserProgress, Settings, AppContextType } from '../types';
import useLocalStorage from '../hooks/useLocalStorage';
import { generateRoadmap } from '../services/geminiService';
import { BADGES } from '../constants';

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialProgress: UserProgress = {
    completedTopics: [],
    xp: 0,
    streak: 0,
    lastCompletedDate: null,
    badges: [],
    progressHistory: []
};

const initialSettings: Settings = {
    dailyGoal: 2
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [roadmap, setRoadmap] = useLocalStorage<Roadmap | null>('compass-roadmap', null);
    const [progress, setProgress] = useLocalStorage<UserProgress>('compass-progress', initialProgress);
    const [settings, setSettings] = useLocalStorage<Settings>('compass-settings', initialSettings);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const skill = roadmap ? roadmap.skill : null;

    const clearJourney = () => {
        setRoadmap(null);
        setProgress(initialProgress);
    };

    const searchSkill = useCallback(async (skillName: string) => {
        setLoading(true);
        setError(null);
        clearJourney();
        try {
            const newRoadmap = await generateRoadmap(skillName);
            setRoadmap(newRoadmap);
        } catch (e) {
            if (e instanceof Error) {
                setError(e.message);
            } else {
                setError('An unknown error occurred.');
            }
        } finally {
            setLoading(false);
        }
    }, [setRoadmap, setProgress]);

    const setDailyGoal = (hours: number) => {
        setSettings(prev => ({ ...prev, dailyGoal: hours }));
    };

    const toggleTopicComplete = useCallback((topicId: string) => {
        setProgress(prevProgress => {
            const isCompleted = prevProgress.completedTopics.includes(topicId);
            const newCompletedTopics = isCompleted
                ? prevProgress.completedTopics.filter(id => id !== topicId)
                : [...prevProgress.completedTopics, topicId];

            const topic = roadmap?.levels.flatMap(l => l.topics).find(t => t.id === topicId);
            const xpChange = topic ? topic.hours * 10 : 0;
            const newXp = isCompleted ? prevProgress.xp - xpChange : prevProgress.xp + xpChange;

            const today = new Date();
            const todayStr = today.toISOString().split('T')[0];
            const lastDate = prevProgress.lastCompletedDate ? new Date(prevProgress.lastCompletedDate) : null;
            let newStreak = prevProgress.streak;

            if (!isCompleted) {
                if (lastDate) {
                    const diffDays = Math.round((today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
                    if (diffDays === 1) {
                        newStreak += 1;
                    } else if (diffDays > 1) {
                        newStreak = 1;
                    }
                } else {
                    newStreak = 1;
                }
            }

            const newProgressHistory = [...prevProgress.progressHistory];
            const todayHistoryIndex = newProgressHistory.findIndex(h => h.date === todayStr);

            if (!isCompleted) {
                if (todayHistoryIndex > -1) {
                    newProgressHistory[todayHistoryIndex].completed += 1;
                } else {
                    newProgressHistory.push({ date: todayStr, completed: 1 });
                }
            }

            const newProgress = {
                ...prevProgress,
                completedTopics: newCompletedTopics,
                xp: Math.max(0, newXp),
                streak: newStreak,
                lastCompletedDate: !isCompleted ? today.toISOString() : prevProgress.lastCompletedDate
            };
            
            const earnedBadges = BADGES.filter(badge => !prevProgress.badges.includes(badge.id) && badge.condition(newProgress, roadmap));
            const newBadges = [...prevProgress.badges, ...earnedBadges.map(b => b.id)];

            return { ...newProgress, badges: newBadges, progressHistory: newProgressHistory };
        });
    }, [setProgress, roadmap]);

    const value = {
        skill,
        roadmap,
        progress,
        settings,
        loading,
        error,
        searchSkill,
        toggleTopicComplete,
        setDailyGoal,
        clearJourney
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = (): AppContextType => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};
