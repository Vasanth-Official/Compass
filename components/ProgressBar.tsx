
import React from 'react';

interface ProgressBarProps {
  progress: number;
  colorClass?: string;
  heightClass?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress, colorClass = 'bg-brand-primary', heightClass = 'h-2' }) => {
  const safeProgress = Math.max(0, Math.min(100, progress));
  return (
    <div className={`w-full bg-gray-700 rounded-full ${heightClass} overflow-hidden`}>
      <div
        className={`${colorClass} ${heightClass} rounded-full transition-all duration-500 ease-out`}
        style={{ width: `${safeProgress}%` }}
      ></div>
    </div>
  );
};

export default ProgressBar;
