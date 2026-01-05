import React from 'react';
import Header from '../../component/header/Header';
import SdieBar from '../../component/side-bar/Leftbar';
import { Outlet } from 'react-router';
import RightBar from '../../component/right-side/RightBar';
import Loader from '../../component/loader/Loader';
import AddTaskModal from '../../component/input-fields/AddTaskModal';
import Preview from '../../component/preview/Preview';
import KanbanAttached from '../../component/kanban/kanbanAttached';

const Root = () => {
    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 p-8 font-sans">
            <Header />
            <main className="grid grid-cols-12 gap-6">
                <SdieBar />
                <Outlet />
                <RightBar />
            </main>
            <section className="mt-8 grid grid-cols-3 gap-6">
                <KanbanAttached />
                <Preview />
            </section>
        </div>
    );
};

export default Root;