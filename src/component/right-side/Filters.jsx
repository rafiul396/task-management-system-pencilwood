import React from 'react';

const Filters = () => {
    return (
        <div className="mb-4">
            <div className="text-xs text-gray-400">Quick Filters</div>
            <div className="mt-2 flex flex-col gap-2">
                <select className="bg-gray-900 p-2 rounded-md text-sm border border-gray-800">
                    <option>All Departments</option>
                    <option>Office</option>
                    <option>Production</option>
                </select>
                <select className="bg-gray-900 p-2 rounded-md text-sm border border-gray-800">
                    <option>Members</option>
                    <option>Office</option>
                    <option>Production</option>
                </select>
                <select className="bg-gray-900 p-2 rounded-md text-sm border border-gray-800">
                    <option>All Priorities</option>
                    <option>Urgent</option>
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                </select>
            </div>
        </div>
    );
};

export default Filters;