import React from 'react';

const Settings = () => {
    return (
        <div className="col-span-6 bg-gray-850 rounded-lg p-4 border border-gray-800 min-h-[75vh] flex flex-col">
            {/* Header */}
      <header className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-lg font-bold shadow-[0_0_18px_#7c3aed60]">PW</div>
          <div>
            <div className="text-lg font-semibold">Settings & Configuration</div>
            <div className="text-xs text-gray-400">System preferences · User roles · Access control</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="px-3 py-1 rounded-md bg-emerald-600 text-black text-sm">Save Changes</button>
          <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">AD</div>
        </div>
      </header>

      <main className="grid grid-cols-12 gap-6">

        {/* Sidebar Navigation */}
        <aside className="col-span-3 bg-gray-850 rounded-lg p-4 border border-gray-800 h-[78vh]">
          <nav className="space-y-2 text-sm text-gray-300">
            <div className="p-2 rounded-md bg-gray-800">General</div>
            <div className="p-2 rounded-md hover:bg-gray-800/50 cursor-pointer">Users & Roles</div>
            <div className="p-2 rounded-md hover:bg-gray-800/50 cursor-pointer">Permissions</div>
            <div className="p-2 rounded-md hover:bg-gray-800/50 cursor-pointer">Notifications</div>
            <div className="p-2 rounded-md hover:bg-gray-800/50 cursor-pointer">Integrations</div>
            <div className="p-2 rounded-md hover:bg-gray-800/50 cursor-pointer">Security</div>
            <div className="p-2 rounded-md hover:bg-gray-800/50 cursor-pointer">Account</div>
          </nav>
        </aside>

        {/* Main Settings Panel */}
        <section className="col-span-9 bg-gray-850 rounded-lg p-6 border border-gray-800 h-[78vh] overflow-auto">

          {/* General Settings */}
          <div className="mb-8">
            <div className="text-lg font-semibold mb-4">General Settings</div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-400">Company Name</label>
                <input className="w-full mt-1 p-2 bg-gray-900 border border-gray-800 rounded-md text-sm" placeholder="PencilwoodBD" />
              </div>

              <div>
                <label className="text-xs text-gray-400">Timezone</label>
                <select className="w-full mt-1 p-2 bg-gray-900 border border-gray-800 rounded-md text-sm">
                  <option>Asia/Dhaka (GMT+6)</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-400">Week Start</label>
                <select className="w-full mt-1 p-2 bg-gray-900 border border-gray-800 rounded-md text-sm">
                  <option>Monday</option>
                  <option>Sunday</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-400">Default Task Priority</label>
                <select className="w-full mt-1 p-2 bg-gray-900 border border-gray-800 rounded-md text-sm">
                  <option>Medium</option>
                  <option>High</option>
                  <option>Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Users & Roles */}
          <div className="mb-10">
            <div className="text-lg font-semibold mb-4">Users & Roles</div>

            <table className="w-full text-left text-sm border-collapse">
              <thead className="text-xs text-gray-400 border-b border-gray-700">
                <tr>
                  <th className="py-2">User</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {[1,2,3].map((i)=>(
                  <tr key={i} className="border-b border-gray-800 hover:bg-gray-800/30">
                    <td className="py-2">User {i}</td>
                    <td>Manager</td>
                    <td><span className="text-xs bg-emerald-600 px-2 py-1 rounded text-black">Active</span></td>
                    <td>
                      <button className="px-2 py-1 text-xs bg-gray-800 rounded border border-gray-700">Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Permissions */}
          <div className="mb-10">
            <div className="text-lg font-semibold mb-3">Permissions</div>
            <div className="text-xs text-gray-400 mb-3">Assign module-based access control for each role</div>

            <div className="grid grid-cols-4 gap-4 text-sm">
              {["View Tasks","Edit Tasks","Approve Timesheet","View Reports","Manage Users","Access Settings","Create Tasks","Delete Tasks"].map((p,i)=>(
                <div key={i} className="flex items-center gap-2 bg-gray-800 px-3 py-2 rounded-md border border-gray-700">
                  <input type="checkbox" className="accent-emerald-500" />
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="mb-10">
            <div className="text-lg font-semibold mb-3">Notifications</div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <label className="flex items-center gap-2 bg-gray-800 p-3 rounded-md border border-gray-700">
                <input type="checkbox" className="accent-emerald-500" />
                Task Completed Alerts
              </label>
              <label className="flex items-center gap-2 bg-gray-800 p-3 rounded-md border border-gray-700">
                <input type="checkbox" className="accent-emerald-500" />
                Pending Approval Notifications
              </label>
              <label className="flex items-center gap-2 bg-gray-800 p-3 rounded-md border border-gray-700">
                <input type="checkbox" className="accent-emerald-500" />
                Timesheet Reminder
              </label>
              <label className="flex items-center gap-2 bg-gray-800 p-3 rounded-md border border-gray-700">
                <input type="checkbox" className="accent-emerald-500" />
                New Task Assigned
              </label>
            </div>
          </div>

          {/* Integrations */}
          <div className="mb-10">
            <div className="text-lg font-semibold mb-3">Integrations</div>
            <div className="text-xs text-gray-400 mb-3">Connect external tools or automate workflows</div>

            <div className="space-y-3 text-sm">
              <div className="bg-gray-800 p-3 rounded-md border border-gray-700 flex items-center justify-between">
                <div>Email Provider</div>
                <button className="px-2 py-1 bg-emerald-600 text-black rounded text-xs">Configure</button>
              </div>

              <div className="bg-gray-800 p-3 rounded-md border border-gray-700 flex items-center justify-between">
                <div>Webhook Automation</div>
                <button className="px-2 py-1 bg-emerald-600 text-black rounded text-xs">Setup</button>
              </div>
            </div>
          </div>

          {/* Security */}
          <div className="mb-10">
            <div className="text-lg font-semibold mb-3">Security</div>
            <div className="text-xs text-gray-400 mb-3">Control authentication & system protection</div>

            <div className="space-y-3 text-sm">
              <div className="bg-gray-800 p-3 rounded-md border border-gray-700 flex items-center justify-between">
                <div>Two-Factor Authentication (2FA)</div>
                <button className="px-2 py-1 bg-emerald-600 text-black rounded text-xs">Enable</button>
              </div>

              <div className="bg-gray-800 p-3 rounded-md border border-gray-700 flex items-center justify-between">
                <div>Allowed Login Devices</div>
                <button className="px-2 py-1 bg-gray-800 border border-gray-700 rounded text-xs">Manage</button>
              </div>

              <div className="bg-gray-800 p-3 rounded-md border border-gray-700 flex items-center justify-between">
                <div>Activity Logs</div>
                <button className="px-2 py-1 bg-gray-800 border border-gray-700 rounded text-xs">View</button>
              </div>
            </div>
          </div>

          {/* Account Settings */}
          <div className="mb-8">
            <div className="text-lg font-semibold mb-3">Account Settings</div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <label className="text-xs text-gray-400">Full Name</label>
                <input className="w-full mt-1 p-2 bg-gray-900 border border-gray-800 rounded-md" placeholder="Admin User" />
              </div>

              <div>
                <label className="text-xs text-gray-400">Email</label>
                <input className="w-full mt-1 p-2 bg-gray-900 border border-gray-800 rounded-md" placeholder="admin@pencilwoodbd.org" />
              </div>

              <div>
                <label className="text-xs text-gray-400">Password</label>
                <button className="w-full mt-1 p-2 bg-gray-800 border border-gray-700 rounded-md text-left">Change Password</button>
              </div>

              <div>
                <label className="text-xs text-gray-400">Profile Photo</label>
                <button className="w-full mt-1 p-2 bg-gray-800 border border-gray-700 rounded-md text-left">Upload Image</button>
              </div>
            </div>
          </div>
        </section>
      </main>
        </div>
    );
};

export default Settings;