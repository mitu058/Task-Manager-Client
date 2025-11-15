import { createBrowserRouter } from "react-router-dom";
import Login from "../components/Login";
import Registration from "../components/Registration";
import Dashboard from "../components/Dashboard";
import AddTask from "../components/dashboard/AddTask";
import AllTask from "../components/dashboard/AllTask";
import ProtectedRoute from "../components/ProtectedRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Registration />,
  },
  {
path:"/login",
element:<Login></Login>
  },

  // ---- Dashboard Parent Route ----
  {
    path: "/dashboard",
    element: (
        <Dashboard />
    ),
    children: [
    
      // Add Task
      {
        path: "add-task",
        element: (
          <ProtectedRoute>
            <AddTask />
          </ProtectedRoute>
        ),
      },

      // All Tasks
      {
        path: "all-tasks",
        element: (
          <ProtectedRoute>
            <AllTask />
          </ProtectedRoute>
        ),
      },
    ],
  },

  // 404 Page
  {
    path: "*",
    element: <div>Page Not Found</div>,
  },
]);

export default router;
