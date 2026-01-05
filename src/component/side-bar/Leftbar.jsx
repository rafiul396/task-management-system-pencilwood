import React from 'react';
import { NavLink } from 'react-router';

const LeftBar = () => {
    return (
        <aside className="col-span-3 bg-gray-850 rounded-lg p-4 border border-gray-800 h-[75vh]">
            <div className="mb-6">
                <input className="w-full bg-gray-900 border border-gray-800 rounded-md p-2 text-sm" placeholder="Search tasks, people..." />
            </div>

            <nav className="space-y-2 text-sm text-gray-300">
                <ul className='space-y-2'>
                    <li className='w-full'>
                        <NavLink className="p-2 rounded-md hover:bg-[#8080805c] w-full block" to="today">
                            <div className="rounded-md flex items-center justify-between">
                                <div>Today</div>
                                <div className="text-xs text-gray-400">12</div>
                            </div>
                        </NavLink>
                    </li>
                    <li><NavLink className="p-2 rounded-md hover:bg-gray-850 w-full block" to="/">My Tasks</NavLink></li>
                    <li><NavLink className="p-2 rounded-md hover:bg-[#8080805c] w-full block" to="/team-task">Team Tasks</NavLink></li>
                    <li><NavLink className="p-2 rounded-md hover:bg-[#8080805c] w-full block" to="/kanban">Kanban</NavLink></li>
                    <li><NavLink className="p-2 rounded-md hover:bg-[#8080805c] w-full block" to="/report">Reports</NavLink></li>
                    <li><NavLink className="p-2 rounded-md hover:bg-[#8080805c] w-full block" to="/timesheets">Timesheets</NavLink></li>
                    <li><NavLink className="p-2 rounded-md hover:bg-[#8080805c] w-full block" to="/settings">Settings</NavLink></li>
                </ul>
            </nav>
            <div className="mt-6">
                <div className="text-xs text-gray-400 mb-2">Teams</div>
                <ul className="space-y-2">
                    <li className="flex items-center justify-between p-2 rounded-md hover:bg-gray-850">Production <span className="text-xs text-gray-400">8</span></li>
                    <li className="flex items-center justify-between p-2 rounded-md hover:bg-gray-850">Design <span className="text-xs text-gray-400">5</span></li>
                    <li className="flex items-center justify-between p-2 rounded-md hover:bg-gray-850">Delivery <span className="text-xs text-gray-400">3</span></li>
                </ul>
            </div>
        </aside>
    );
};

export default LeftBar;