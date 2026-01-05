import React from 'react';
import OverView from './OverView';
import Filters from './Filters';
import RecentActivites from './RecentActivites';

const RightBar = () => {
    return (
        <aside className="col-span-3 bg-gray-850 rounded-lg p-4 border border-gray-800 h-[75vh] flex flex-col">
            <OverView />
            <Filters />
            <RecentActivites />
        </aside>
    );
};

export default RightBar;