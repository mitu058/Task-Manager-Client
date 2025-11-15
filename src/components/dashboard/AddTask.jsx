import React from "react";
import Cookies from "js-cookie";
import axios from "axios";
import Swal from "sweetalert2";

const AddTask = () => {
  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const title = form.taskTitle.value;
    const description = form.description.value;
    const status = form.status.value;
    const userEmail = Cookies.get("email");

    const taskData = {
      title,
      description,
      status,
      userEmail,
      createdAt: new Date(),
    };

    try {
      // Show loading alert
      Swal.fire({
        title: "Adding Task...",
        text: "Please wait",
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading(),
      });

      // Axios POST request
      const res = await axios.post("http://localhost:5000/tasks", taskData);

      // Success alert
      Swal.fire({
        title: "Task added successfully!",
        // text: "Task added successfully",
        icon: "success",
        confirmButtonText: "Ok",
      }).then(() => {
        form.reset();
        console.log("Task added:", res.data);
      });
    } catch (err) {
      console.error("Error adding task:", err);
      Swal.fire({
        title: "Error!",
        text: err.response?.data?.message || "Something went wrong",
        icon: "error",
        confirmButtonText: "Ok",
      });
    }
  };

  return (
    <div className=" pt-0 p-6">
      <div className="max-w-2xl bg-slate-500 rounded-lg shadow-lg p-6">
        <h2 className="text-3xl text-white font-semibold text-center mb-6">
          Add New Task
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-white mb-1">Task Name</label>
            <input
              type="text"
              name="taskTitle"
              placeholder="Enter task name"
              className="w-full px-4 py-2 placeholder-white bg-transparent border border-gray-400 rounded-md"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-white mb-1">Description</label>
            <textarea
              name="description"
              placeholder="Enter task description"
              className="w-full px-4 py-2 placeholder-white bg-transparent border border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-white mb-1">Status</label>
            <select
              name="status"
              className="w-full px-4 py-2 placeholder-white bg-transparent border border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option className="text-white" value="pending">Pending</option>
              <option value="complete">Complete</option>
              <option value="incomplete">Incomplete</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full mt-4 px-4 py-2  bg-purple-600 text-white rounded-md hover:bg-blue-600"
          >
            Add Task
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTask;
