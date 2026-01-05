import React, { useState } from 'react';
import AddNewTask from '../dialog/AddNewTask';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false)
    const closeUp = () => {
        setIsOpen(false)
    }
    return (
        <header className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-500 flex items-center justify-center text-xl font-bold">PW</div>
                <div>
                    <div className="text-lg font-semibold">Pencilwood — Daily Task Manager</div>
                    <div className="text-sm text-gray-400">Dark theme · Figma-ready wireframe</div>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <button className="btn shadow-none px-4 py-2 bg-gray-800 rounded-md border border-gray-700 text-sm" onClick={() => setIsOpen(true)}>New Task</button>
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">JD</div>
            </div>
            <AddNewTask isOpen={isOpen} closeUp={closeUp} />
        </header>
    );
};

export default Header;