
import React from 'react';

export interface Topic {
  id: string;
  title: string;
  description: string;
  hours: number;
}

export interface RoadmapLevel {
  title: string;
  topics: Topic[];
}

export interface Roadmap {
  skill: string;
  levels: RoadmapLevel[];
  totalHours: number;
}

export interface UserProgress {
  completedTopics: string[];
  xp: number;
  streak: number;
  lastCompletedDate: string | null;
  badges: string[];
  progressHistory: { date: string; completed: number }[];
}

export interface Settings {
    dailyGoal: number; // hours
}

export interface Badge {
    id: string;
    name: string;
    description: string;
    icon: React.ReactNode;
    condition: (progress: UserProgress, roadmap?: Roadmap | null) => boolean;
}

export interface AppContextType {
    skill: string | null;
    roadmap: Roadmap | null;
    progress: UserProgress;
    settings: Settings;
    loading: boolean;
    error: string | null;
    searchSkill: (skillName: string) => Promise<void>;
    toggleTopicComplete: (topicId: string) => void;
    setDailyGoal: (hours: number) => void;
    clearJourney: () => void;
}
