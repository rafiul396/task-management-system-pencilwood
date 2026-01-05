import React from 'react';

const Timesheets = () => {
    return (
        <div className="col-span-6 bg-gray-850 rounded-lg p-4 border border-gray-800 flex flex-col">
            <header className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-lg font-bold">PW</div>
                    <div>
                        <div className="text-lg font-semibold">Timesheet — Team Time Tracking</div>
                        <div className="text-xs text-gray-400">Weekly & Daily views · Approvals · Export · Print</div>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <button className="px-3 py-1 rounded-md bg-emerald-600 text-black text-sm">Export CSV</button>
                    <button className="px-3 py-1 rounded-md bg-gray-800 border border-gray-700 text-sm">Print</button>
                    <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">MG</div>
                </div>
            </header>

            <main className="grid grid-cols-12 gap-6">
                {/* Left filters */}
                <aside className="col-span-3 bg-gray-850 rounded-lg p-4 border border-gray-800 h-[75vh] sticky top-8">
                    <div className="mb-4">
                        <label className="text-xs text-gray-400">View</label>
                        <div className="mt-2 flex gap-2">
                            <button className="px-3 py-1 rounded-md bg-gray-800 text-sm">Weekly</button>
                            <button className="px-3 py-1 rounded-md bg-gray-800 text-sm">Daily</button>
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className="text-xs text-gray-400">Date Range</label>
                        <input className="w-full bg-gray-900 p-2 rounded-md mt-2 text-sm border border-gray-800" placeholder="2025-12-01 — 2025-12-07" />
                    </div>

                    <div className="mb-4">
                        <label className="text-xs text-gray-400">Team</label>
                        <select className="w-full bg-gray-900 p-2 rounded-md mt-2 text-sm border border-gray-800">
                            <option>All Teams</option>
                            <option>Production</option>
                            <option>Design</option>
                        </select>
                    </div>

                    <div className="mb-4">
                        <label className="text-xs text-gray-400">Employee</label>
                        <select className="w-full bg-gray-900 p-2 rounded-md mt-2 text-sm border border-gray-800">
                            <option>All</option>
                            <option>Rina Akter</option>
                            <option>Rakib Hossain</option>
                            <option>Sabbir Khan</option>
                        </select>
                    </div>

                    <div className="mb-4">
                        <label className="text-xs text-gray-400">Status</label>
                        <select className="w-full bg-gray-900 p-2 rounded-md mt-2 text-sm border border-gray-800">
                            <option>All</option>
                            <option>Pending Approval</option>
                            <option>Approved</option>
                        </select>
                    </div>

                    <div className="mt-6">
                        <button className="w-full px-3 py-2 rounded-md bg-emerald-600 text-black">Apply Filters</button>
                    </div>
                </aside>

                {/* Timesheet table */}
                <section className="col-span-9 bg-gray-850 rounded-lg p-4 border border-gray-800 h-[75vh] flex flex-col">
                    <div className="mb-4 flex items-center justify-between">
                        <div className="text-sm text-gray-300">Showing: <span className="text-white font-semibold">Production · 01 Dec 2025 — 07 Dec 2025</span></div>
                        <div className="flex items-center gap-2">
                            <button className="px-3 py-1 rounded-md bg-gray-800 text-sm">Approve Selected</button>
                            <button className="px-3 py-1 rounded-md bg-gray-800 text-sm">Export</button>
                        </div>
                    </div>

                    <div className="flex-1 overflow-auto">
                        <table className="w-full text-left text-sm border-collapse">
                            <thead className="text-xs text-gray-400 border-b border-gray-800">
                                <tr>
                                    <th className="py-2 w-10">#</th>
                                    <th>Employee</th>
                                    <th>Mon</th>
                                    <th>Tue</th>
                                    <th>Wed</th>
                                    <th>Thu</th>
                                    <th>Fri</th>
                                    <th>Sat</th>
                                    <th>Sun</th>
                                    <th>Total</th>
                                    <th className="w-36">Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {['Rina Akter', 'Rakib Hossain', 'Sabbir Khan'].map((name, idx) => (
                                    <tr key={idx} className="border-b border-gray-800 hover:bg-gray-800/30">
                                        <td className="py-3">{idx + 1}</td>
                                        <td className="font-medium">{name}<div className="text-xs text-gray-500">Designer</div></td>
                                        <td className="py-3">4h 20m</td>
                                        <td className="py-3">3h 15m</td>
                                        <td className="py-3">5h 00m</td>
                                        <td className="py-3">4h 45m</td>
                                        <td className="py-3">4h 30m</td>
                                        <td className="py-3">0h 00m</td>
                                        <td className="py-3">0h 00m</td>
                                        <td className="py-3 font-semibold">21h 50m</td>
                                        <td className="py-3">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs px-2 py-1 rounded bg-yellow-600 text-black">Pending</span>
                                                <button className="px-2 py-1 rounded bg-gray-800 text-xs">View</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                        <div className="text-xs text-gray-400">Legend: Approved / Pending / Rejected</div>
                        <div className="flex items-center gap-3">
                            <button className="px-3 py-1 rounded-md bg-emerald-600 text-black">Approve All</button>
                            <button className="px-3 py-1 rounded-md bg-red-600 text-black">Reject Selected</button>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="mt-6 text-xs text-gray-500">Timesheet Wireframe — mobile friendly, supports export, approval workflow, per-employee detail drilldown.</footer>
        </div>
    );
};

export default Timesheets;
