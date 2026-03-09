import React from 'react';

const SkillBadge = ({ skill, level, icon: Icon }) => {
    const getLevelColor = (level) => {
        switch (level) {
            case 'expert': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
            case 'advanced': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
            case 'intermediate': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
            default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
        }
    };

    return (
        <div className={`inline-flex items-center px-4 py-2 rounded-full ${getLevelColor(level)} hover-scale cursor-default`}>
            {Icon && <Icon className="mr-2 text-lg" />}
            <span className="font-medium">{skill}</span>
            {level && (
                <span className="ml-2 text-xs opacity-75">
                    {level === 'expert' && '★★★'}
                    {level === 'advanced' && '★★☆'}
                    {level === 'intermediate' && '★☆☆'}
                </span>
            )}
        </div>
    );
};

export default SkillBadge;