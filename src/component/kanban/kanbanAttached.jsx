import React from 'react';

const kanbanAttached = () => {
    return (
        <div className="col-span-2 bg-gray-850 rounded-lg p-4 border border-gray-800">
            <div className="text-lg font-semibold mb-3">Kanban — Team Board</div>
            <div className="flex gap-4">
                {['To Do', 'In Progress', 'Waiting', 'Completed'].map((col, idx) => (
                    <div key={idx} className="flex-1 bg-gray-900 rounded-md p-3">
                        <div className="text-sm font-semibold mb-3">{col}</div>
                        <div className="space-y-3">
                            <div className="p-3 bg-gray-800 rounded-md">Task A <div className="text-xs text-gray-400">Est 1h</div></div>
                            <div className="p-3 bg-gray-800 rounded-md">Task B <div className="text-xs text-gray-400">Est 2h</div></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default kanbanAttached;