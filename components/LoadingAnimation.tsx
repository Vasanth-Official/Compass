import React, { useState, useEffect } from 'react';

const messages = (skillName: string) => [
  `Charting your course to master ${skillName}...`,
  'Consulting with AI sages for the optimal path...',
  'Assembling your personalized skill roadmap...',
  'Uncovering learning waypoints and milestones...',
  'Patience, young learner. Greatness takes a moment to forge.',
  'Did you know? A clear roadmap can increase learning efficiency by over 50%!',
];

interface LoadingAnimationProps {
    skillName: string;
}

const LoadingAnimation: React.FC<LoadingAnimationProps> = ({ skillName }) => {
    const [messageIndex, setMessageIndex] = useState(0);
    const loadingMessages = messages(skillName || 'your new skill');

    useEffect(() => {
        const intervalId = setInterval(() => {
            setMessageIndex((prevIndex) => (prevIndex + 1) % loadingMessages.length);
        }, 2500);

        return () => clearInterval(intervalId);
    }, [loadingMessages.length]);

    return (
        <div className="flex flex-col items-center justify-center min-h-full text-center p-4 animate-fade-in">
            <div className="relative w-48 h-48 mb-8 text-gray-500">
                {/* Outer circle */}
                <svg className="w-full h-full" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="2" fill="none" className="opacity-50" />
                    <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" fill="none" className="opacity-40" />
                </svg>

                {/* Compass Needle */}
                <div className="absolute inset-0 flex items-center justify-center animate-spin-slow">
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                        <polygon points="50,10 55,50 50,90 45,50" className="text-brand-primary" fill="currentColor" />
                         <polygon points="50,10 55,50 50,90 45,50" transform="rotate(180 50 50)" className="text-gray-400" fill="currentColor" />
                    </svg>
                </div>

                {/* Center pulse */}
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-4 h-4 bg-brand-light rounded-full animate-pulse"></div>
                 </div>
            </div>

            <h2 className="text-2xl font-bold text-white mb-4">Crafting Your Journey...</h2>
            
            <div className="h-6">
                <p key={messageIndex} className="text-lg text-gray-300 animate-fade-in">
                    {loadingMessages[messageIndex]}
                </p>
            </div>
        </div>
    );
};

export default LoadingAnimation;
