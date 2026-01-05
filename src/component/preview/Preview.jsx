import React, { use, useEffect, useState } from 'react';
import UpdateTask from '../input-fields/UpdateTask';
import UpdateTaskModal from '../dialog/UpdateTaskModal';
import { StateContexts } from '../../hooks/context/StateContext';

const taskData = [
    {
        "id": "tsk_001",
        "task_title": "Client Packaging Design Finalization",
        "task_description": "জেমস & কো. এর নতুন প্রোডাক্টের জন্য পূর্বে প্রস্তুত করা প্যাকেজিং ডিজাইনে ক্লায়েন্টের দেয়া পরিবর্তনসমূহ যুক্ত করা, কালার টোন ঠিক করা, ফন্ট এডজাস্টমেন্ট করা এবং প্রিন্ট-রেডি ফাইল তৈরি করা। পুরো ডিজাইনটি ব্র্যান্ড গাইডলাইনের সাথে মিল আছে কি না তা নিশ্চিত করতে হবে এবং চূড়ান্ত ভিজ্যুয়াল প্রিভিউ ক্লায়েন্টকে পাঠানোর আগে ইন্টারনাল রিভিউ করা আবশ্যক।",
        "assigned": "Rina Akter",
        "department": "office",
        "task_priority": "high",
        "task_status": "In Progress",
        "createdAt": "2025-12-02 10:12",
        "startedAt": "2025-12-02 10:45",
        "endAt": null,
        "approvedAt": null,
        "completedAt": null
    },
    {
        "id": "tsk_002",
        "task_title": "Laser Cutting for Wooden Key Holder Batch #27",
        "task_description": "কোম্পানির নতুন কর্পোরেট ক্লায়েন্টদের জন্য ২০০ পিস কাঠের কী হোল্ডারের ব্যাচ প্রস্তুত করতে লেজার কাটিং মেশিনে নির্দিষ্ট ডিজাইন লোড করা, কাঠের শীট ঠিকভাবে সেট করা, কাটিং ডেপথ অ্যাডজাস্ট করা এবং প্রতিটি পিস সমানভাবে কাট হয়েছে কি না তা যাচাই করা। কাজ শেষে কাটিং পিসগুলো ভালোভাবে পরিষ্কার করে পরবর্তী স্টেজে পাঠাতে হবে।",
        "assigned": "Rakib Hossain",
        "department": "factory",
        "task_priority": "medium",
        "task_status": "Completed",
        "createdAt": "2025-12-02 09:00",
        "startedAt": "2025-12-02 12:30",
        "endAt": "2025-12-02 16:10",
        "approvedAt": null,
        "completedAt": null
    },
    {
        "id": "tsk_003",
        "task_title": "Order QC Checking (Order #PW-8841)",
        "task_description": "অর্ডার নম্বর PW-8841 এর সব পণ্য ডেলিভারির আগে ফাইনাল কোয়ালিটি কন্ট্রোল করা। প্রতিটি আইটেমে লেজার এংগ্রেভিং সঠিক অবস্থানে আছে কি না, প্রিন্ট শার্প কি না, কাঠে স্ক্র্যাচ আছে কি না, প্রডাক্টের ফিনিশিং ঠিক আছে কি না—এসব ভালোভাবে পরীক্ষা করতে হবে। QC সম্পন্ন হয়ে গেলে পণ্যগুলি সঠিকভাবে প্যাকেটিংয়ের জন্য পাঠাতে হবে।",
        "assigned": "Sabbir Khan",
        "department": "factory",
        "task_priority": "high",
        "task_status": "Pending",
        "createdAt": "2025-12-01 15:42",
        "startedAt": "2025-12-02 09:30",
        "endAt": null,
        "approvedAt": null,
        "completedAt": null
    },
    {
        "id": "tsk_004",
        "task_title": "Facebook Ad Creatives Revision",
        "task_description": "মার্কেটিং টিমের নতুন ক্যাম্পেইনের জন্য প্রস্তুত করা স্ট্যাটিক এবং ভিডিও অ্যাডগুলোর রিভিশন করতে হবে। টিমের পাঠানো পরিবর্তনগুলোর মধ্যে রয়েছে নতুন CTA বোতাম, updated color palette, এবং brand tone অনুযায়ী visual consistency নিশ্চিত করা। ভিডিও অংশের ট্রানজিশন ও টেক্সট অ্যানিমেশন আরও smooth করা প্রয়োজন।",
        "assigned": "Mim Chowdhury",
        "department": "office",
        "task_priority": "low",
        "task_status": "Completed",
        "createdAt": "2025-12-01 13:20",
        "startedAt": "2025-12-01 14:00",
        "endAt": "2025-12-01 17:40",
        "approvedAt": "2025-12-02 09:15",
        "completedAt": "2025-12-02 09:20"
    },
    {
        "id": "tsk_005",
        "task_title": "Bulk Packaging for Corporate Order (120 pcs)",
        "task_description": "কর্পোরেট ক্লায়েন্টের বিশেষ অর্ডারের জন্য প্রস্তুত করা ১২০ পিস কাঠের পেন হোল্ডারগুলো সঠিকভাবে পরিস্কার করা, কুশন র‍্যাপ ব্যবহার করে বাক্সে প্যাক করা এবং প্রতিটি বাক্সে লেবেল লাগানো। প্যাকিংয়ের সময় প্রডাক্টে স্ক্র্যাচ বা ধুলাবালি যেন না থাকে তা নিশ্চিত করতে হবে। সবশেষে সুপারভাইজারের অনুমোদনের জন্য জমা দিতে হবে।",
        "assigned": "Jamal Uddin",
        "department": "factory",
        "task_priority": "medium",
        "task_status": "Completed",
        "createdAt": "2025-12-02 08:10",
        "startedAt": "2025-12-02 10:00",
        "endAt": "2025-12-02 13:50",
        "approvedAt": "2025-12-02 14:20",
        "completedAt": "2025-12-02 14:25"
    }
]



const Preview = () => {
    const { preview } = use(StateContexts)
    const [isOpen, setIsOpen] = useState(false)
    const closeUp = () => {
        setIsOpen(false)
    }

    console.log(preview);

    const previewTask = taskData.find(task => task.id === preview);

    if (preview) {
        console.log(preview);

        // useEffect(() => {
        console.log(previewTask);
        const { id, task_title, task_description, assigned, task_priority, task_status, department, createdAt, startedAt, endAt, approvedAt, completedAt } = previewTask;
        // }, [preview])
        // console.log(id);
        // console.log(previewTask);
        return (

            <div className="bg-gray-850 rounded-lg p-4 border border-gray-800">
                <div className="text-lg font-semibold mb-3">Task Detail (preview)</div>
                <div className="bg-gray-900 rounded-md p-3">
                    <div className="text-sm font-semibold">{task_title}</div>
                    <div className="text-xs text-gray-400 mt-1">{task_description}</div>
                    <div className="mt-3 text-xs text-gray-400">Assigned: {assigned} · Dept: {department}</div>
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
                        <div className="mt-2 text-xs text-gray-300">• {assigned} started task — 09:02</div>
                        <div className="text-xs text-gray-300">• Comment added by Lead — 10:15</div>
                    </div>

                    <form className="space-x-1 mt-1">
                        <input
                            className="w-[60%] mt-1 px-4 py-2 rounded-xl bg-[#1b1f24] border border-white/10 text-white outline-none focus:border-emerald-500/50"
                            placeholder="Enter task title..."
                        />
                        <button className="w-[38%] px-4 py-2 rounded-md bg-gray-800 cursor-pointer">Add Comment</button>
                    </form>

                    <div className='w-full h-[1px] bg-gray-800 my-4'></div>

                    <div className=" flex items-center gap-2 justify-between">
                        <button className="px-4 py-2 rounded-md bg-emerald-600 text-black cursor-pointer">Mark Complete</button>
                        <button className="px-14 py-2 rounded-md bg-yellow-400 cursor-pointer text-black" onClick={() => setIsOpen(true)} >Update</button>
                        <button className="px-14 py-2 rounded-md bg-red-400 cursor-pointer text-black" >Delete</button>
                    </div>

                </div>
                <UpdateTaskModal isOpen={isOpen} closeUp={closeUp} />
            </div>

        );
    }

    return (
        <div className="bg-gray-850 rounded-lg p-4 border border-gray-800 grid place-items-center">
            <h2>No preview data is available</h2>
        </div>
    )




};

export default Preview;