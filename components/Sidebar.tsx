import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { HomeIcon, RoadmapIcon, ChartBarIcon, SkillTreeIcon, AdjustmentsHorizontalIcon, ArrowLeftOnRectangleIcon, Bars3Icon, XMarkIcon } from './icons/Icons';
import ProgressBar from './ProgressBar';

const Sidebar: React.FC = () => {
    const { skill, progress, roadmap, clearJourney } = useAppContext();
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const level = Math.floor(progress.xp / 100) + 1;
    const xpForNextLevel = 100;
    const currentXp = progress.xp % 100;
    
    const totalTopics = roadmap?.levels.reduce((acc, level) => acc + level.topics.length, 0) ?? 0;
    const completedTopics = progress.completedTopics.length;
    const overallProgress = totalTopics > 0 ? (completedTopics / totalTopics) * 100 : 0;

    const handleClear = () => {
        clearJourney();
        navigate('/');
    };
    
    const navItems = [
        { to: "/", icon: <HomeIcon />, label: "Home" },
        { to: "/roadmap", icon: <RoadmapIcon />, label: "Roadmap", disabled: !skill },
        { to: "/dashboard", icon: <ChartBarIcon />, label: "Dashboard", disabled: !skill },
        { to: "/skill-tree", icon: <SkillTreeIcon />, label: "Skill Tree", disabled: !skill },
    ];

    const NavItem: React.FC<{ to: string, icon: React.ReactNode, label: string, disabled?: boolean }> = ({ to, icon, label, disabled }) => (
        <NavLink
            to={disabled ? "#" : to}
            className={({ isActive }) =>
                `flex items-center space-x-3 p-3 rounded-lg transition-colors duration-200 ${
                    disabled
                        ? 'text-gray-600 cursor-not-allowed'
                        : isActive
                        ? 'bg-brand-primary text-white shadow-lg'
                        : 'text-gray-400 hover:bg-gray-700 hover:text-white'
                }`
            }
            onClick={(e) => {
              if (disabled) e.preventDefault();
              setIsOpen(false);
            }}
        >
            <div className="w-6 h-6">{icon}</div>
            <span className="font-medium">{label}</span>
        </NavLink>
    );

    const sidebarContent = (
        <div className="flex flex-col h-full bg-gray-800 p-4">
            <div className="flex items-center space-x-2 mb-8">
                <AdjustmentsHorizontalIcon className="w-8 h-8 text-brand-primary" />
                <h1 className="text-2xl font-bold text-white">Compass</h1>
            </div>

            {skill && (
                <div className="mb-8 p-4 bg-gray-700 rounded-lg">
                    <p className="text-sm text-gray-400">Current Journey</p>
                    <h2 className="text-lg font-semibold text-white truncate">{skill}</h2>
                    <div className="mt-4">
                        <div className="flex justify-between items-center text-xs text-gray-300 mb-1">
                            <span>Level {level}</span>
                            <span>{currentXp} / {xpForNextLevel} XP</span>
                        </div>
                        <ProgressBar progress={(currentXp/xpForNextLevel)*100} colorClass="bg-xp-gold" />
                    </div>
                </div>
            )}
            
            <nav className="flex-1 space-y-2">
                {navItems.map(item => <NavItem key={item.to} {...item} />)}
            </nav>

            {skill && (
                 <div className="mt-auto">
                    <button onClick={handleClear} className="w-full flex items-center space-x-3 p-3 rounded-lg transition-colors duration-200 text-gray-400 hover:bg-red-800 hover:text-white">
                         <ArrowLeftOnRectangleIcon className="w-6 h-6"/>
                        <span className="font-medium">End Journey</span>
                    </button>
                 </div>
            )}
        </div>
    );

    return (
        <>
            <div className="hidden md:block md:w-64 flex-shrink-0">
                {sidebarContent}
            </div>
            
            <button className="md:hidden fixed top-4 left-4 z-20 p-2 bg-gray-800 rounded-md" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
            </button>

            {isOpen && (
                <div className="md:hidden fixed inset-0 z-10">
                    <div className="absolute inset-0 bg-black opacity-50" onClick={() => setIsOpen(false)}></div>
                    <div className="absolute top-0 left-0 h-full w-64">
                       {sidebarContent}
                    </div>
                </div>
            )}
        </>
    );
};

export default Sidebar;