import React from 'react';

const Today = () => {
    return (
        <div className="col-span-6 bg-gray-850 rounded-lg p-4 border border-gray-800 min-h-[75vh] flex flex-col">

                {/* Header */}
                <header className="mb-8 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div>
                            <div className="text-xl font-semibold">Today Overview</div>
                            <div className="text-xs text-gray-400">Daily tasks · Live progress · Activity timeline</div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="px-3 py-1 rounded-md bg-emerald-600 text-black text-sm">+ New Task</button>
                        <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">ME</div>
                    </div>
                </header>

                {/* Summary Cards */}
                <section className="grid grid-cols-4 gap-6 mb-8">
                    {[{ "label": "Tasks Today", "value": "12", "color": "emerald" }, { "label": "In Progress", "value": "4", "color": "blue" }, { "label": "Completed Today", "value": "6", "color": "yellow" }, { "label": "Overdue", "value": "2", "color": "red" }].map((card, idx) => (
                        <div key={idx} className="p-4 rounded-lg bg-gray-850 border border-gray-800 shadow-sm">
                            <div className="text-xs text-gray-400">{card.label}</div>
                            <div className="text-2xl font-semibold mt-1">{card.value}</div>
                            <div className={`mt-2 h-1 rounded bg-${card.color}-500`}></div>
                        </div>
                    ))}
                </section>

                <main className="grid grid-cols-12 gap-6">

                    {/* Left Section — Today's Tasks */}
                    <section className="col-span-7 bg-gray-850 rounded-lg p-5 border border-gray-800 h-[78vh] overflow-auto">
                        <div className="text-lg font-semibold mb-4">Tasks for Today</div>

                        {/* Task Blocks */}
                        <div className="space-y-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="p-4 bg-gray-800 border border-gray-700 rounded-md hover:bg-gray-800/50 cursor-pointer">
                                    <div className="flex justify-between items-center mb-1">
                                        <div className="font-medium">Task Title {i}</div>
                                        <span className="text-xs px-2 py-1 rounded bg-blue-700">In Progress</span>
                                    </div>
                                    <div className="text-xs text-gray-400 mb-2">Short description of work to be done today…</div>
                                    <div className="flex items-center gap-3 text-xs text-gray-400">
                                        <span>⏳ Started: 10:30 AM</span>
                                        <span>•</span>
                                        <span>Assigned: Rina</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Right Section — Timeline & Quick Actions */}
                    <section className="col-span-5 flex flex-col gap-6">

                        {/* Live Timeline */}
                        <div className="bg-gray-850 rounded-lg p-5 border border-gray-800 h-[46vh] overflow-auto">
                            <div className="text-lg font-semibold mb-3">Activity Timeline</div>

                            <div className="space-y-4 text-sm">
                                {["Task Completed", "Started Task", "Approved Timesheet", "Comment Added", "Task Assigned"].map((text, i) => (
                                    <div key={i} className="flex gap-3 items-start">
                                        <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2"></div>
                                        <div>
                                            <div className="font-medium">{text}</div>
                                            <div className="text-gray-400 text-xs">Today · {9 + i}:35 AM</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="bg-gray-850 rounded-lg p-5 border border-gray-800 h-[30vh]">
                            <div className="text-lg font-semibold mb-4">Quick Actions</div>

                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <button className="p-3 bg-gray-800 border border-gray-700 rounded-md hover:bg-gray-800/50 text-left">Start New Task</button>
                                <button className="p-3 bg-gray-800 border border-gray-700 rounded-md hover:bg-gray-800/50 text-left">Mark as Completed</button>
                                <button className="p-3 bg-gray-800 border border-gray-700 rounded-md hover:bg-gray-800/50 text-left">Log Time</button>
                                <button className="p-3 bg-gray-800 border border-gray-700 rounded-md hover:bg-gray-800/50 text-left">Add Note</button>
                            </div>
                        </div>

                    </section>
                </main>

                {/* Footer */}
                <footer className="mt-6 text-xs text-gray-500 text-center">Today Screen Wireframe — Daily Snapshot · Tasks · Timeline · Quick Actions</footer>
        </div>
    );
};

export default Today;