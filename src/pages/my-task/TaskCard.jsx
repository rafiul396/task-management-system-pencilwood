import React, { use } from 'react';
import { Link } from 'react-router';
import StateContext, { StateContexts } from '../../hooks/context/StateContext';

const TaskCard = ({ task }) => {
    const { setPreview } = use(StateContexts)
    const { id, task_title, task_description, assigned, task_priority, task_status, department, createdAt, startedAt, endAt, approvedAt, completedAt } = task

    const startedTime = new Date(startedAt)
    const endTime = new Date(endAt)

   const getDuration = (startTime, endTime) => {
        const start = new Date(startTime);
        const end = new Date(endTime);

        const diffMs = end - start;
        const diffMinutes = Math.floor(diffMs / 1000 / 60);

        const hours = Math.floor(diffMinutes / 60);
        const minutes = diffMinutes % 60;

        return `${hours}h ${minutes}m`;
    }

    return (
        <li className="bg-gray-800 p-3 rounded-md border border-gray-700">
            <Link onClick={() => setPreview(id)}>
                <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                        <div className="flex items-center gap-3">
                            <div className="text-sm font-semibold">{task_title}</div>
                            <div className="text-xs px-2 py-1 rounded bg-gray-900 text-gray-300">{department}</div>
                            <div className={`text-xs px-2 py-1 rounded ${task_priority === 'high' ? 'bg-red-500' : (task_priority === "low" ? 'bg-green-500' : 'bg-yellow-300')} text-black`}>{task_priority}</div>
                        </div>
                        <div className="text-xs text-gray-400 mt-1">{task_description}</div>
                        <div className="text-xs text-gray-400 mt-2">Due: {createdAt} · Est: 2h · Actual: {startedAt && endAt ? (getDuration(startedTime, endTime)) : 'Lol'}</div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                        <div className="flex items-center gap-2">
                            <button className="px-3 py-1 rounded-md bg-gray-900 text-sm cursor-pointer">Start</button>
                            <button className="px-3 py-1 rounded-md bg-emerald-600 text-black text-sm cursor-pointer">Done</button>
                        </div>
                        <div className="text-xs text-gray-400">Status: {task_status}</div>
                        <div title='Hello Comment' className="text-xs text-gray-400">Comments 2</div>
                    </div>
                </div>
            </Link>
        </li>
    );
};

export default TaskCard;