import React from 'react';

const RecentActivites = () => {
    return (
        <div className="flex-1 overflow-auto">
            <div className="text-xs text-gray-400 mb-2">Recent Activity</div>
            <ul className="space-y-2 text-sm text-gray-300">
                <li className="p-2 bg-gray-800 rounded-md">Jamal completed Task #12 <div className="text-xs text-gray-400">1h ago</div></li>
                <li className="p-2 bg-gray-800 rounded-md">New Task assigned to Rina <div className="text-xs text-gray-400">2h ago</div></li>
                <li className="p-2 bg-gray-800 rounded-md">Overdue: Order packaging <div className="text-xs text-gray-400">5h ago</div></li>
            </ul>
        </div>
    );
};

export default RecentActivites;