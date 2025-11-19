import React from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { MdLogout } from "react-icons/md";
import { IoAdd } from "react-icons/io5";
import { CiCircleList, CiHome } from "react-icons/ci";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogOut = () => {
    Cookies.remove("email");
    Cookies.remove("user");
    navigate("/");
  };

  return (
    <div className="bg-[#050b25] min-h-screen lg:p-10 p-4 ">
      {/* Title */}
      <h1 className="text-center text-white text-3xl font-bold">
        Welcome to Dashboard
      </h1>

      {/* Sidebar + Main Content */}
      <div className="w-11/12 sm:w-full mx-auto mt-12 h-72 lg:flex gap-6">
        {/* Sidebar */}
        <div className="w-72  bg-slate-500 shadow-md rounded-md p-6">
          <div className="mb-6 text-end">
            <h2 className="text-lg text-left font-bold text-white">
              Manage Your Tasks
            </h2>
          </div>

          <ul className="menu space-y-2">
            <li>
              <Link
                to="add-task"
                className="flex items-center gap-2 px-2 py-2 rounded-md hover:bg-purple-500 transition"
              >
                <IoAdd className="text-xl text-white" />
                <span className="text-base text-white">Add Task</span>
              </Link>
            </li>

            <li>
              <Link
                to="all-tasks"
                className="flex items-center gap-2 px-2 py-2 rounded-md hover:bg-purple-500 transition"
              >
                <CiCircleList className="text-xl text-white" />
                <span className="text-base text-white">All Tasks</span>
              </Link>
            </li>

            <div className="divider"></div>

            <li>
              <Link
                to="/"
                className="flex items-center gap-2 px-2 py-2 rounded-md hover:bg-purple-500 transition"
              >
                <CiHome className="text-xl text-white" />
                <span className="text-base  text-white">Home</span>
              </Link>
            </li>

            <li>
              <button
                onClick={handleLogOut}
                className="flex items-center gap-2 px-2 py-2 rounded-md hover:bg-purple-500 transition w-full text-left"
              >
                <MdLogout className="text-xl text-white" />
                <span className="text-base text-white">Log Out</span>
              </button>
            </li>
          </ul>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {/* Outlet will render child routes here */}
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
