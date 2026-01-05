import React from 'react';

const OverView = () => {
    return (
        <div className="mb-4">
            <div className="text-xs text-gray-400">Team Overview</div>
            <div className="mt-2 grid grid-cols-2 gap-2">
                <div className="p-2 bg-gray-800 rounded-md">Total: <div className="font-semibold">23</div></div>
                <div className="p-2 bg-gray-800 rounded-md">Completed: <div className="font-semibold">15</div></div>
                <div className="p-2 bg-gray-800 rounded-md">Overdue: <div className="font-semibold text-red-400">3</div></div>
                <div className="p-2 bg-gray-800 rounded-md">Avg time: <div className="font-semibold">5h</div></div>
            </div>
        </div>
    );
};

export default OverView;