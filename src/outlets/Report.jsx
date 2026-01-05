import React from 'react';

const Report = () => {
    return (
        <div className="col-span-6 bg-gray-850 rounded-lg p-4 border border-gray-800 min-h-[75vh] flex flex-col">
            {/* Header */}
            <header className="mb-8 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div>
                        <div className="text-lg font-semibold">Reports & Analytics</div>
                        <div className="text-xs text-gray-400">Activity Summary · Productivity · Workflow Insights</div>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button className="px-3 py-1 rounded-md bg-gray-800 border border-gray-700 text-sm">Download PDF</button>
                    <button className="px-3 py-1 rounded-md bg-emerald-600 text-black text-sm">Export CSV</button>
                    <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">AD</div>
                </div>
            </header>

            {/* Filters */}
            <section className="mb-6 grid grid-cols-12 gap-4">
                <div className="col-span-3">
                    <label className="text-xs text-gray-400">Date Range</label>
                    <input className="w-full mt-2 bg-gray-900 p-2 rounded-md border border-gray-800 text-sm" placeholder="2025-12-01 — 2025-12-07" />
                </div>
                <div className="col-span-3">
                    <label className="text-xs text-gray-400">Team</label>
                    <select className="w-full mt-2 bg-gray-900 p-2 rounded-md border border-gray-800 text-sm">
                        <option>All Teams</option>
                        <option>Production</option>
                        <option>Design</option>
                        <option>Office</option>
                    </select>
                </div>
                <div className="col-span-3">
                    <label className="text-xs text-gray-400">Task Status</label>
                    <select className="w-full mt-2 bg-gray-900 p-2 rounded-md border border-gray-800 text-sm">
                        <option>All</option>
                        <option>Completed</option>
                        <option>Pending</option>
                        <option>In Progress</option>
                    </select>
                </div>
                <div className="col-span-3">
                    <label className="text-xs text-gray-400">Priority</label>
                    <select className="w-full mt-2 bg-gray-900 p-2 rounded-md border border-gray-800 text-sm">
                        <option>All</option>
                        <option>High</option>
                        <option>Medium</option>
                        <option>Low</option>
                    </select>
                </div>
            </section>

            {/* Analytics Summary Cards */}
            <section className="grid grid-cols-4 gap-6 mb-8">
                {[{ "label": "Total Tasks", "value": "182", "color": "emerald" }, { "label": "Completed", "value": "143", "color": "blue" }, { "label": "Pending", "value": "21", "color": "yellow" }, { "label": "Overdue", "value": "18", "color": "red" }].map((card, idx) => (
                    <div key={idx} className="p-4 rounded-lg bg-gray-850 border border-gray-800 shadow-sm">
                        <div className="text-xs text-gray-400">{card.label}</div>
                        <div className="text-2xl font-semibold mt-1">{card.value}</div>
                        <div className={`mt-2 h-1 rounded bg-${card.color}-500`}></div>
                    </div>
                ))}
            </section>

            {/* Main Analytics Area */}
            <main className="grid grid-cols-12 gap-6">

                {/* Left Chart — Task Completion Trend */}
                <section className="col-span-7 bg-gray-850 rounded-lg p-4 border border-gray-800 h-[50vh]">
                    <div className="flex items-center justify-between mb-3">
                        <div className="font-semibold">Task Completion Trend</div>
                        <div className="text-xs text-gray-500">Weekly Performance</div>
                    </div>

                    {/* Placeholder Chart */}
                    <div className="w-full h-[38vh] bg-gray-800 rounded-md flex items-center justify-center text-gray-500 text-sm">
                        [ Line Graph Placeholder ]
                    </div>
                </section>

                {/* Right Chart — Department Productivity */}
                <section className="col-span-5 bg-gray-850 rounded-lg p-4 border border-gray-800 h-[50vh]">
                    <div className="flex items-center justify-between mb-3">
                        <div className="font-semibold">Department Productivity</div>
                        <div className="text-xs text-gray-500">Comparison</div>
                    </div>

                    {/* Placeholder Chart */}
                    <div className="w-full h-[38vh] bg-gray-800 rounded-md flex items-center justify-center text-gray-500 text-sm">
                        [ Bar Chart Placeholder ]
                    </div>
                </section>
            </main>

            {/* Detailed Table */}
            <section className="mt-8 bg-gray-850 p-4 rounded-lg border border-gray-800">
                <div className="flex items-center justify-between mb-3">
                    <div className="font-semibold">Detailed Task Breakdown</div>
                    <div className="flex items-center gap-2">
                        <button className="px-2 py-1 rounded-md bg-gray-800 text-xs border border-gray-700">Sort</button>
                        <button className="px-2 py-1 rounded-md bg-gray-800 text-xs border border-gray-700">Columns</button>
                    </div>
                </div>

                <div className="overflow-auto max-h-[45vh]">
                    <table className="w-full text-left text-sm border-collapse">
                        <thead className="text-xs text-gray-400 border-b border-gray-700">
                            <tr>
                                <th className="py-2">Task</th>
                                <th>Assigned</th>
                                <th>Priority</th>
                                <th>Status</th>
                                <th>Hours</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                                <tr key={i} className="border-b border-gray-800 hover:bg-gray-800/30">
                                    <td className="py-2">Task Title {i}</td>
                                    <td>Rina</td>
                                    <td><span className="px-2 py-1 text-xs rounded bg-red-700 text-white">High</span></td>
                                    <td><span className="text-xs text-gray-300">Completed</span></td>
                                    <td>2h 40m</td>
                                    <td>2025-12-03</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
};

export default Report;

// Pencilwood Reports Dashboard — Figma-ready Wireframe (Dark Theme)
// Includes analytics summary cards, charts, filters, tables
// TailwindCSS-based visual architecture for premium SaaS reporting

// export default function ReportsWireframe() {
//   return (
//     <div className="min-h-screen bg-gray-900 text-gray-100 p-8 font-sans">

//       {/* Header */}
//       <header className="mb-8 flex items-center justify-between">
//         <div className="flex items-center gap-4">
//           <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-500 flex items-center justify-center text-lg font-bold shadow-[0_0_20px_#6366f160]">
//             PW
//           </div>
//           <div>
//             <div className="text-lg font-semibold">Reports & Analytics</div>
//             <div className="text-xs text-gray-400">Activity Summary · Productivity · Workflow Insights</div>
//           </div>
//         </div>

//         <div className="flex items-center gap-3">
//           <button className="px-3 py-1 rounded-md bg-gray-800 border border-gray-700 text-sm">Download PDF</button>
//           <button className="px-3 py-1 rounded-md bg-emerald-600 text-black text-sm">Export CSV</button>
//           <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">AD</div>
//         </div>
//       </header>

//       {/* Filters */}
//       <section className="mb-6 grid grid-cols-12 gap-4">
//         <div className="col-span-3">
//           <label className="text-xs text-gray-400">Date Range</label>
//           <input className="w-full mt-2 bg-gray-900 p-2 rounded-md border border-gray-800 text-sm" placeholder="2025-12-01 — 2025-12-07" />
//         </div>
//         <div className="col-span-3">
//           <label className="text-xs text-gray-400">Team</label>
//           <select className="w-full mt-2 bg-gray-900 p-2 rounded-md border border-gray-800 text-sm">
//             <option>All Teams</option>
//             <option>Production</option>
//             <option>Design</option>
//             <option>Office</option>
//           </select>
//         </div>
//         <div className="col-span-3">
//           <label className="text-xs text-gray-400">Task Status</label>
//           <select className="w-full mt-2 bg-gray-900 p-2 rounded-md border border-gray-800 text-sm">
//             <option>All</option>
//             <option>Completed</option>
//             <option>Pending</option>
//             <option>In Progress</option>
//           </select>
//         </div>
//         <div className="col-span-3">
//           <label className="text-xs text-gray-400">Priority</label>
//           <select className="w-full mt-2 bg-gray-900 p-2 rounded-md border border-gray-800 text-sm">
//             <option>All</option>
//             <option>High</option>
//             <option>Medium</option>
//             <option>Low</option>
//           </select>
//         </div>
//       </section>

//       {/* Analytics Summary Cards */}
//       <section className="grid grid-cols-4 gap-6 mb-8">
//         {[{"label":"Total Tasks","value":"182","color":"emerald"},{"label":"Completed","value":"143","color":"blue"},{"label":"Pending","value":"21","color":"yellow"},{"label":"Overdue","value":"18","color":"red"}].map((card, idx) => (
//           <div key={idx} className="p-4 rounded-lg bg-gray-850 border border-gray-800 shadow-sm">
//             <div className="text-xs text-gray-400">{card.label}</div>
//             <div className="text-2xl font-semibold mt-1">{card.value}</div>
//             <div className={`mt-2 h-1 rounded bg-${card.color}-500`}></div>
//           </div>
//         ))}
//       </section>

//       {/* Main Analytics Area */}
//       <main className="grid grid-cols-12 gap-6">

//         {/* Left Chart — Task Completion Trend */}
//         <section className="col-span-7 bg-gray-850 rounded-lg p-4 border border-gray-800 h-[50vh]">
//           <div className="flex items-center justify-between mb-3">
//             <div className="font-semibold">Task Completion Trend</div>
//             <div className="text-xs text-gray-500">Weekly Performance</div>
//           </div>

//           {/* Placeholder Chart */}
//           <div className="w-full h-[38vh] bg-gray-800 rounded-md flex items-center justify-center text-gray-500 text-sm">
//             [ Line Graph Placeholder ]
//           </div>
//         </section>

//         {/* Right Chart — Department Productivity */}
//         <section className="col-span-5 bg-gray-850 rounded-lg p-4 border border-gray-800 h-[50vh]">
//           <div className="flex items-center justify-between mb-3">
//             <div className="font-semibold">Department Productivity</div>
//             <div className="text-xs text-gray-500">Comparison</div>
//           </div>

//           {/* Placeholder Chart */}
//           <div className="w-full h-[38vh] bg-gray-800 rounded-md flex items-center justify-center text-gray-500 text-sm">
//             [ Bar Chart Placeholder ]
//           </div>
//         </section>
//       </main>

//       {/* Detailed Table */}
//       <section className="mt-8 bg-gray-850 p-4 rounded-lg border border-gray-800">
//         <div className="flex items-center justify-between mb-3">
//           <div className="font-semibold">Detailed Task Breakdown</div>
//           <div className="flex items-center gap-2">
//             <button className="px-2 py-1 rounded-md bg-gray-800 text-xs border border-gray-700">Sort</button>
//             <button className="px-2 py-1 rounded-md bg-gray-800 text-xs border border-gray-700">Columns</button>
//           </div>
//         </div>

//         <div className="overflow-auto max-h-[45vh]">
//           <table className="w-full text-left text-sm border-collapse">
//             <thead className="text-xs text-gray-400 border-b border-gray-700">
//               <tr>
//                 <th className="py-2">Task</th>
//                 <th>Assigned</th>
//                 <th>Priority</th>
//                 <th>Status</th>
//                 <th>Hours</th>
//                 <th>Date</th>
//               </tr>
//             </thead>
//             <tbody>
//               {[1,2,3,4,5,6,7].map((i)=>(
//                 <tr key={i} className="border-b border-gray-800 hover:bg-gray-800/30">
//                   <td className="py-2">Task Title {i}</td>
//                   <td>Rina</td>
//                   <td><span className="px-2 py-1 text-xs rounded bg-red-700 text-white">High</span></td>
//                   <td><span className="text-xs text-gray-300">Completed</span></td>
//                   <td>2h 40m</td>
//                   <td>2025-12-03</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </section>

//       <footer className="mt-6 text-xs text-gray-500">Reports Wireframe — charts, filters, summary cards, detailed breakdown, export-ready layout.</footer>
//     </div>
//   );
// }
