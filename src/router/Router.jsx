import { createBrowserRouter } from "react-router";
import Root from "../pages/roots/Root";
import App from "../App";
import MyTask from "../pages/my-task/MyTask";
import TeamTask from "../outlets/TeamTask";
import Kanban from "../outlets/Kanban";
import Report from "../outlets/Report";
import Timesheets from "../outlets/Timesheets";
import Settings from "../outlets/Settings";
import Today from "../outlets/Today";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Root />,
        children: [
            {
                path: "/today",
                element: <Today />
            },
            {
                path: "/",
                element: <MyTask />
            },
            {
                path: "/team-task",
                element: <TeamTask />
            },
            {
                path: "/kanban",
                element: <Kanban />

            },
            {
                path: "/report",
                element: <Report />
            },
            {
                path: "/timesheets",
                element: <Timesheets />
            },
            {
                path: "/settings",
                element: <Settings />
            }
        ]
    }
]);