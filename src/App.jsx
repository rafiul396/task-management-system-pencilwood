

function App() {

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-8 font-sans">
      <header className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-500 flex items-center justify-center text-xl font-bold">PW</div>
          <div>
            <div className="text-lg font-semibold">Pencilwood — Daily Task Manager</div>
            <div className="text-sm text-gray-400">Dark theme · Figma-ready wireframe</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="px-4 py-2 bg-gray-800 rounded-md border border-gray-700 text-sm">New Task</button>
          <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">JD</div>
        </div>
      </header>

      <main className="grid grid-cols-12 gap-6">
        {/* Left sidebar */}
        <aside className="col-span-3 bg-gray-850 rounded-lg p-4 border border-gray-800 h-[75vh]">
          <div className="mb-6">
            <input className="w-full bg-gray-900 border border-gray-800 rounded-md p-2 text-sm" placeholder="Search tasks, people..." />
          </div>

          <nav className="space-y-2 text-sm text-gray-300">
            <div className="p-2 rounded-md bg-gray-800 flex items-center justify-between">
              <div>Today</div>
              <div className="text-xs text-gray-400">12</div>
            </div>
            <div className="p-2 rounded-md hover:bg-gray-850">My Tasks</div>
            <div className="p-2 rounded-md hover:bg-gray-850">Team Tasks</div>
            <div className="p-2 rounded-md hover:bg-gray-850">Kanban</div>
            <div className="p-2 rounded-md hover:bg-gray-850">Reports</div>
            <div className="p-2 rounded-md hover:bg-gray-850">Timesheets</div>
            <div className="p-2 rounded-md hover:bg-gray-850">Settings</div>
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

        {/* Middle — main content */}
        <section className="col-span-6 bg-gray-850 rounded-lg p-4 border border-gray-800 h-[75vh] flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold">My Tasks — Today</h2>
              <div className="text-xs text-gray-400">Overview · 8 tasks · 3 overdue</div>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 rounded-md bg-gray-800 border border-gray-700 text-sm">List</button>
              <button className="px-3 py-1 rounded-md bg-gray-800 border border-gray-700 text-sm">Kanban</button>
              <button className="px-3 py-1 rounded-md bg-emerald-600 text-black text-sm">Print Day Sheet</button>
            </div>
          </div>

          {/* Progress + quick stats */}
          <div className="flex gap-4 mb-4">
            <div className="flex-1 bg-gray-800 rounded-md p-3">
              <div className="text-xs text-gray-400">Progress</div>
              <div className="mt-2 h-3 bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600" style={{ width: '62%' }}></div>
              </div>
              <div className="text-sm mt-2">62% completed</div>
            </div>
            <div className="w-48 bg-gray-800 rounded-md p-3">
              <div className="text-xs text-gray-400">Time Spent</div>
              <div className="text-lg font-semibold mt-2">4h 20m</div>
            </div>
          </div>

          {/* Task list */}
          <div className="flex-1 overflow-auto">
            <ul className="space-y-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <li key={i} className="bg-gray-800 p-3 rounded-md border border-gray-700">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <div className="text-sm font-semibold">Task title example #{i + 1}</div>
                        <div className="text-xs px-2 py-1 rounded bg-gray-900 text-gray-300">Design</div>
                        <div className="text-xs px-2 py-1 rounded bg-red-700 text-white">High</div>
                      </div>
                      <div className="text-xs text-gray-400 mt-1">Short task description goes here. Attachments: 2</div>
                      <div className="text-xs text-gray-400 mt-2">Due: 2025-12-04 · Est: 2h · Actual: 1h 30m</div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-2">
                        <button className="px-3 py-1 rounded-md bg-gray-900 text-sm">Start</button>
                        <button className="px-3 py-1 rounded-md bg-emerald-600 text-black text-sm">Done</button>
                      </div>
                      <div className="text-xs text-gray-400">Status: In Progress</div>
                      <div className="text-xs text-gray-400">Comments 2</div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Right — manager panel */}
        <aside className="col-span-3 bg-gray-850 rounded-lg p-4 border border-gray-800 h-[75vh] flex flex-col">
          <div className="mb-4">
            <div className="text-xs text-gray-400">Team Overview</div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <div className="p-2 bg-gray-800 rounded-md">Total: <div className="font-semibold">23</div></div>
              <div className="p-2 bg-gray-800 rounded-md">Completed: <div className="font-semibold">15</div></div>
              <div className="p-2 bg-gray-800 rounded-md">Overdue: <div className="font-semibold text-red-400">3</div></div>
              <div className="p-2 bg-gray-800 rounded-md">Avg time: <div className="font-semibold">5h</div></div>
            </div>
          </div>

          <div className="mb-4">
            <div className="text-xs text-gray-400">Quick Filters</div>
            <div className="mt-2 flex flex-col gap-2">
              <select className="bg-gray-900 p-2 rounded-md text-sm border border-gray-800">
                <option>All Departments</option>
                <option>Design</option>
                <option>Production</option>
              </select>
              <select className="bg-gray-900 p-2 rounded-md text-sm border border-gray-800">
                <option>All Priorities</option>
                <option>High</option>
                <option>Medium</option>
              </select>
            </div>
          </div>

          <div className="flex-1 overflow-auto">
            <div className="text-xs text-gray-400 mb-2">Recent Activity</div>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="p-2 bg-gray-800 rounded-md">Jamal completed Task #12 <div className="text-xs text-gray-400">1h ago</div></li>
              <li className="p-2 bg-gray-800 rounded-md">New Task assigned to Rina <div className="text-xs text-gray-400">2h ago</div></li>
              <li className="p-2 bg-gray-800 rounded-md">Overdue: Order packaging <div className="text-xs text-gray-400">5h ago</div></li>
            </ul>
          </div>
        </aside>
      </main>

      {/* Bottom — Kanban + Task Detail modal examples */}
      <section className="mt-8 grid grid-cols-3 gap-6">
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

        <div className="bg-gray-850 rounded-lg p-4 border border-gray-800">
          <div className="text-lg font-semibold mb-3">Task Detail (preview)</div>
          <div className="bg-gray-900 rounded-md p-3">
            <div className="text-sm font-semibold">Task title example</div>
            <div className="text-xs text-gray-400 mt-1">Design mockup for packaging. Client: XYZ</div>
            <div className="mt-3 text-xs text-gray-400">Assigned: Rina · Dept: Design</div>
            <div className="mt-3">
              <div className="text-xs text-gray-400">Attachments</div>
              <div className="mt-2 grid grid-cols-3 gap-2">
                <div className="h-12 bg-gray-800 rounded"></div>
                <div className="h-12 bg-gray-800 rounded"></div>
                <div className="h-12 bg-gray-800 rounded"></div>
              </div>
            </div>

            <div className="mt-3">
              <div className="text-xs text-gray-400">Activity Log</div>
              <div className="mt-2 text-xs text-gray-300">• Rina started task — 09:02</div>
              <div className="text-xs text-gray-300">• Comment added by Lead — 10:15</div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <button className="px-3 py-1 rounded-md bg-emerald-600 text-black">Mark Complete</button>
              <button className="px-3 py-1 rounded-md bg-gray-800">Add Comment</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer — print layout quick spec */}
      <footer className="mt-8 text-sm text-gray-400">
        <div className="mb-2">Print Layout (Daily Work Sheet) spec:</div>
        <ul className="list-disc ml-6">
          <li>Letter-size / A4 friendly — simple 1-column table</li>
          <li>Margins: 20mm, monochrome friendly (use gray-scale)</li>
          <li>Include: Employee name, date, tasks table (Title, Desc, Est, Actual, Status), signature rows</li>
        </ul>
      </footer>
    </div>
  )
}

export default App
