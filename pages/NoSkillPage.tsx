import React from 'react';
import { Link } from 'react-router-dom';
import { HomeIcon } from '../components/icons/Icons';

const NoSkillPage: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center p-4 animate-fade-in">
            <h1 className="text-4xl font-bold text-brand-primary mb-4">No Journey Started</h1>
            <p className="text-xl text-gray-300 mb-8 max-w-md">
                It looks like you haven't selected a skill to master yet. Your adventure awaits!
            </p>
            <Link
                to="/"
                className="inline-flex items-center gap-2 bg-brand-primary text-white font-semibold px-6 py-3 rounded-full hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-brand-primary transition-colors duration-300"
            >
                <HomeIcon className="w-5 h-5" />
                <span>Start a New Journey</span>
            </Link>
        </div>
    );
};

export default NoSkillPage;