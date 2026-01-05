import React from 'react';

const Kanban = () => {
    return (
        <div className="col-span-6 bg-gray-850 rounded-lg p-4 border border-gray-800 h-[75vh] flex flex-col">
            {/* Header */}
            {/* <header className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div>
                        <div className="text-lg font-semibold">Kanban Board — Task Flow</div>
                        <div className="text-xs text-gray-400">Drag & drop · Real-time workflow tracking</div>
                    </div>
                </div>
            </header> */}


            {/* Main Kanban Area */}
            <main className="grid grid-cols-4 gap-6 h-[78vh]">


                {/* To Do Column */}
                <section className="bg-gray-850 rounded-lg p-4 border border-gray-800 flex flex-col overflow-hidden">
                    <div className="flex items-center justify-between mb-3">
                        <div className="font-semibold">To Do</div>
                        <span className="text-xs bg-gray-700 px-2 py-1 rounded">4</span>
                    </div>


                    <div className="flex-1 space-y-3 overflow-auto pr-1">
                        {[1, 2].map((i) => (
                            <div key={i} className="bg-gray-800 p-3 rounded-md border border-gray-700 hover:bg-gray-800/60 cursor-pointer">
                                <div className="font-medium text-sm">Task Title {i}</div>
                                <div className="text-xs text-gray-400 mt-1">Short description of task flow…</div>
                                <div className="flex items-center gap-2 mt-2">
                                    <span className="text-xs px-2 py-1 rounded bg-blue-700 text-white">Medium</span>
                                    <span className="text-xs px-2 py-1 rounded bg-gray-900 text-gray-300">Rina</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>


                {/* In Progress Column */}
                <section className="bg-gray-850 rounded-lg p-4 border border-gray-800 flex flex-col overflow-hidden">
                    <div className="flex items-center justify-between mb-3">
                        <div className="font-semibold">In Progress</div>
                        <span className="text-xs bg-gray-700 px-2 py-1 rounded">3</span>
                    </div>


                    <div className="flex-1 space-y-3 overflow-auto pr-1">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="bg-gray-800 p-3 rounded-md border border-gray-700 hover:bg-gray-800/60 cursor-pointer">
                                <div className="font-medium text-sm">Running Task #{i}</div>
                                <div className="text-xs text-gray-400 mt-1">Currently being worked on…</div>
                                <div className="flex items-center gap-2 mt-2">
                                    <span className="text-xs px-2 py-1 rounded bg-red-700 text-white">High</span>
                                    <span className="text-xs px-2 py-1 rounded bg-gray-900 text-gray-300">Rakib</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>


                {/* Pending Column */}
                <section className="bg-gray-850 rounded-lg p-4 border border-gray-800 flex flex-col overflow-hidden">
                    <div className="flex items-center justify-between mb-3">
                        <div className="font-semibold">Pending</div>
                        <span className="text-xs bg-gray-700 px-2 py-1 rounded">2</span>
                    </div>


                    <div className="flex-1 space-y-3 overflow-auto pr-1">
                        {[1, 2].map((i) => (
                            <div key={i} className="bg-gray-800 p-3 rounded-md border border-gray-700 hover:bg-gray-800/60 cursor-pointer">
                                <div className="font-medium text-sm">Pending Approval {i}</div>
                                <div className="text-xs text-gray-400 mt-1">Waiting for supervisor approval…</div>
                                <div className="flex items-center gap-2 mt-2">
                                    <span className="text-xs px-2 py-1 rounded bg-yellow-500 text-black">Pending</span>
                                    <span className="text-xs px-2 py-1 rounded bg-gray-900 text-gray-300">Sabbir</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>


                {/* Completed Column */}
                <section className="bg-gray-850 rounded-lg p-4 border border-gray-800 flex flex-col overflow-hidden">
                    <div className="flex items-center justify-between mb-3">
                        <div className="font-semibold">Completed</div>
                        <span className="text-xs bg-gray-700 px-2 py-1 rounded">5</span>
                    </div>


                    <div className="flex-1 space-y-3 overflow-auto pr-1">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="bg-gray-800 p-3 rounded-md border border-gray-700 hover:bg-gray-800/60 cursor-pointer">
                                <div className="font-medium text-sm">Finished Task {i}</div>
                                <div className="text-xs text-gray-400 mt-1">Completed successfully…</div>
                                <div className="flex items-center gap-2 mt-2">
                                    <span className="text-xs px-2 py-1 rounded bg-emerald-600 text-black">Done</span>
                                    <span className="text-xs px-2 py-1 rounded bg-gray-900 text-gray-300">Jamal</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>


            </main>
        </div >
    );
};

export default Kanban;