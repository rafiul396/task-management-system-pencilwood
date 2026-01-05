import React from "react";
import Swal from "sweetalert2";

export default function AddTaskModal({ closeUp }) {
    const handleConfirmationPopUp = () => {
        Swal.fire({
            title: "Are you sure?",
            text: "You want to cancel this task!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes!"
        }).then((result) => {
            if (result.isConfirmed) {
                closeUp()
                // Swal.fire({
                //     title: "Deleted!",
                //     text: "Your file has been deleted.",
                //     icon: "success"
                // });
            }
        });
    }

    return (
        <div className="w-full max-w-3xl bg-[#0f1216] rounded-2xl shadow-2xl border border-white/10 overflow-hidden">

            {/* Header */}
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">Add New Task</h2>
                <button className="text-gray-400 hover:text-white text-2xl">&times;</button>
            </div>

            {/* Body */}
            <div className="max-h-[70vh] overflow-y-auto px-6 py-4 space-y-6">

                {/* Task Title */}
                <div>
                    <label className="text-gray-300 text-sm">Task Title</label>
                    <input
                        className="w-full mt-1 px-4 py-2 rounded-xl bg-[#1b1f24] border border-white/10 text-white outline-none focus:border-emerald-500/50"
                        placeholder="Enter task title..."
                    />
                </div>

                {/* Description */}
                <div>
                    <label className="text-gray-300 text-sm">Description</label>
                    <textarea
                        rows={4}
                        className="w-full mt-1 px-4 py-2 rounded-xl bg-[#1b1f24] border border-white/10 text-white outline-none focus:border-emerald-500/50"
                        placeholder="Write details or notes..."
                    ></textarea>
                </div>

                {/* Assignment */}
                <div>
                    <div className="w-full">
                        <label className="text-gray-300 text-sm">Team</label>
                        <select className="w-full mt-1 px-4 py-2 rounded-xl bg-[#1b1f24] border border-white/10 text-white">
                            <option>Select team</option>
                            <option>Sales</option>
                            <option>Marketing</option>
                            <option>Creative</option>
                            <option>HR</option>
                        </select>
                    </div>
                </div>

                {/* Priority, Status */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-gray-300 text-sm">Priority</label>
                        <select className="w-full mt-1 px-4 py-2 rounded-xl bg-[#1b1f24] border border-white/10 text-white">
                            <option>Select Priority</option>
                            <option>Urgent</option>
                            <option>High</option>
                            <option>Medium</option>
                            <option>Low</option>
                        </select>
                    </div>

                    <div>
                        <label className="text-gray-300 text-sm">Status</label>
                        <select className="w-full mt-1 px-4 py-2 rounded-xl bg-[#1b1f24] border border-white/10 text-white">
                            <option>To-do</option>
                            <option>In Progress</option>
                            <option>Review</option>
                            <option>Completed</option>
                        </select>
                    </div>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-gray-300 text-sm">Start Date</label>
                        <input
                            type="date"
                            className="w-full mt-1 px-4 py-2 rounded-xl bg-[#1b1f24] border border-white/10 text-white"
                        />
                    </div>

                    <div>
                        <label className="text-gray-300 text-sm">Due Date</label>
                        <input
                            type="date"
                            className="w-full mt-1 px-4 py-2 rounded-xl bg-[#1b1f24] border border-white/10 text-white"
                        />
                    </div>
                </div>

                {/* File Upload */}
                <div>
                    <label className="text-gray-300 text-sm">Attachments (Optional)</label>
                    <div className="mt-2 w-full h-28 border border-dashed border-white/20 rounded-xl flex items-center justify-center text-gray-400">
                        Drop files here or click to upload
                    </div>
                </div>

                {/* Checklist */}
                <div>
                    <label className="text-gray-300 text-sm">Checklist</label>
                    <div className="mt-2 space-y-2">
                        <input className="w-full px-4 py-2 rounded-xl bg-[#1b1f24] border border-white/10 text-white" placeholder="Add checklist item..." />
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-white/10 flex justify-end gap-4">
                <button className="px-5 py-2 rounded-xl bg-white/10 text-gray-300 hover:bg-white/20" onClick={handleConfirmationPopUp} >
                    Cancel
                </button>

                <button className="px-5 py-2 rounded-xl bg-emerald-500 text-white hover:bg-emerald-600" >
                    Create Task
                </button>
            </div>
        </div>
    );
}