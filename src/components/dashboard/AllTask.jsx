import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";
import axios from "axios";
import Swal from "sweetalert2";
import Lottie from "lottie-react";
import LottieData from "../../assets/lottie/nodataGirl.json";

const AllTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentTask, setCurrentTask] = useState(null);
  const [filter, setFilter] = useState("all"); // all | pending | completed
  const [loading, setLoading] = useState(true); // Loading state

  // Fetch tasks
  useEffect(() => {
    const fetchTasks = async () => {
      const userEmail = Cookies.get("email");
      if (!userEmail) {
        setError("User not logged in");
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get(`https://server-82.vercel.app/tasks/${userEmail}`);
        setTasks(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load tasks");
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  const filteredTasks = tasks.filter((task) => {
    if (filter === "all") return true;
    if (filter === "pending") return task.status.toLowerCase() === "pending";
    if (filter === "completed") return task.status.toLowerCase() === "completed";
    return false;
  });

  // Delete Task
  const handleDelete = async (taskId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await axios.delete(`https://server-82.vercel.app/tasks/${taskId}`);
          if (res.data.deletedCount > 0) {
            Swal.fire("Deleted!", "Task has been deleted.", "success");
            setTasks((prev) => prev.filter((t) => t._id !== taskId));
          } else {
            Swal.fire("Error!", "Task not found or already deleted.", "error");
          }
        } catch (err) {
          Swal.fire(
            "Error!",
            err.response?.data?.message || "Error during deletion.",
            "error"
          );
        }
      }
    });
  };

  // Edit modal
  const handleEditClick = (task) => {
    setCurrentTask(task);
    setIsModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCurrentTask({ ...currentTask, [name]: value });
  };

  // Update Task
  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    const { title, description, status } = currentTask;
    try {
      const res = await axios.put(
        `https://server-82.vercel.app/update-task/${currentTask._id}`,
        { title, description, status }
      );
      if (res.data.modifiedCount > 0) {
        Swal.fire("Updated!", "Task updated successfully.", "success");
        setIsModalOpen(false);
        setTasks((prev) =>
          prev.map((t) => (t._id === currentTask._id ? currentTask : t))
        );
      } else {
        Swal.fire("Info", "No changes made.", "info");
      }
    } catch (err) {
      Swal.fire(
        "Error!",
        err.response?.data?.message || "Error during update.",
        "error"
      );
    }
  };

  return (
    <div className="mt-8 pl-0 pr-5">
      {/* Loading */}
      {loading && (
        <div className="text-center mt-10 text-white text-xl">Loading...</div>
      )}

      {/* Filter Buttons */}
      {!loading && tasks.length > 0 && (
        <>
          <h1 className="text-2xl font-semibold mb-5 text-white">All Tasks</h1>
          <div className="flex gap-3 mb-5">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded border ${
                filter === "all" ? "bg-purple-600 text-white" : "bg-gray-100"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter("pending")}
              className={`px-4 py-2 rounded border ${
                filter === "pending" ? "bg-purple-600 text-white" : "bg-gray-100"
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => setFilter("completed")}
              className={`px-4 py-2 rounded border ${
                filter === "completed" ? "bg-purple-600 text-white" : "bg-gray-100"
              }`}
            >
              Completed
            </button>
          </div>
        </>
      )}

      {/* Tasks Grid */}
      {!loading && filteredTasks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {filteredTasks.map((task) => (
            <div
              key={task._id}
              className="bg-slate-500 p-6 border rounded-lg shadow-md hover:shadow-xl transition duration-300"
            >
              <h2 className="text-base font-semibold text-white">
                Task Name: {task.title}
              </h2>
              <p className="text-white mt-2">Task Details: {task.description}</p>
              <p className="mt-2 text-base text-white">
                Status: <span className="font-semibold capitalize">{task.status}</span>
              </p>
              <div className="flex space-x-4 mt-4">
                <button
                  onClick={() => handleEditClick(task)}
                  className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(task._id)}
                  className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {/* No Tasks */}
      {!loading && filteredTasks.length === 0 && (
        <div className="w-80 mx-auto text-center">
          <Lottie animationData={LottieData} />
        </div>
      )}

      {/* Update Modal */}
      {isModalOpen && currentTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">Update Task</h2>
            <form onSubmit={handleUpdateSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Title</label>
                <input
                  type="text"
                  name="title"
                  value={currentTask.title}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-md"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  name="description"
                  value={currentTask.description}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-md"
                  rows="4"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Status</label>
                <select
                  name="status"
                  value={currentTask.status}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-md"
                  required
                >
                  <option value="Pending">Pending</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-500 text-white rounded-md"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllTasks;
