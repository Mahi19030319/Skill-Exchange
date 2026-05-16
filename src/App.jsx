import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import AddSkill from "./pages/AddSkill.jsx";
import Search from "./pages/Search.jsx";
import RequestTaskModal from "./pages/RequestTaskModal.jsx";
import TaskDashboard from "./pages/TaskDashboard.jsx";
import Registration from "./pages/Registration.jsx";
import { ToastContainer } from "react-toastify";

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("currentUser"));
    if (storedUser) {
      setCurrentUser(storedUser);
    }
  }, []);

  return (
    <Router>
      {currentUser && <Navbar />}

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        draggable
        theme="dark"
      />

      <Routes>
        <Route
          path="/"
          element={
            currentUser ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Registration setCurrentUser={setCurrentUser} />
            )
          }
        />

        <Route
          path="/dashboard"
          element={currentUser ? <Dashboard /> : <Navigate to="/" />}
        />

        <Route
          path="/add-skill"
          element={currentUser ? <AddSkill /> : <Navigate to="/" />}
        />

        <Route
          path="/search"
          element={currentUser ? <Search /> : <Navigate to="/" />}
        />

        <Route
          path="/request-task"
          element={currentUser ? <RequestTaskModal /> : <Navigate to="/" />}
        />

        <Route
          path="/tasks"
          element={currentUser ? <TaskDashboard /> : <Navigate to="/" />}
        />
      </Routes>
    </Router>
  );
}