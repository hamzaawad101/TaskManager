import Navbar from '../components/navbar';
import React, { useState } from 'react';
import axios from 'axios';
import { useOutletContext } from 'react-router-dom';

const Dashboard = () => {
  const { tasks, refreshTasks } = useOutletContext();
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem('token');

  const handleChange = (e) => setTitle(e.target.value);

  const addTask = async () => {
    if (!title.trim()) return;

    setLoading(true);
    try {
      await axios.post(
        'http://localhost:4000/api/tasks/gp',
        { title },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setTitle('');
      await refreshTasks();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  const deleteTask = async (taskId) => {
    if (!taskId) return;

    setLoading(true);
    try {
      await axios.delete(`http://localhost:4000/api/tasks/${taskId}/gp`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      await refreshTasks();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  const markComplete = async (taskId) => {
    if (!taskId) return;

    setLoading(true);
    try {
      await axios.put(
        `http://localhost:4000/api/tasks/${taskId}/gp`,
        { completed: true },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      await refreshTasks();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="p-6 max-w-xl mx-auto">
      {/* Add Task Card */}
      <div className="bg-white p-5 rounded-xl shadow border border-purple-100 mb-6">
        <div className="flex gap-3">
          <input
            type="text"
            value={title}
            onChange={handleChange}
            disabled={loading}
            placeholder="Enter a task..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-md
                     focus:outline-none focus:ring-2 focus:ring-purple-500
                     disabled:bg-gray-100"
          />

          <button
            onClick={addTask}
            disabled={loading}
            className="px-5 py-2 rounded-md bg-purple-600 text-white
                     hover:bg-purple-700 transition disabled:opacity-50"
          >
            {loading ? 'Adding...' : 'Add Task'}
          </button>
        </div>
      </div>

      {/* Task List */}
      <ul className="space-y-4">
        {tasks.map((task) => (
          <li
            key={task._id}
            className="flex flex-col sm:flex-row sm:items-center justify-between
                     p-4 rounded-xl shadow border border-purple-100 bg-white
                     transition hover:shadow-md"
          >
            {/* Task Info */}
            <div className="flex-1 mb-2 sm:mb-0">
              <p className="text-gray-800 font-semibold text-md">
                {task.title}
              </p>
              <p
                className={`text-sm font-medium mt-1 ${
                  task.completed ? 'text-green-600' : 'text-gray-500'
                }`}
              >
                {task.completed ? 'Completed' : 'Not completed'}
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => deleteTask(task._id)}
                disabled={loading}
                className="px-4 py-2 text-sm rounded-md
                         bg-red-500 text-white hover:bg-red-600 transition
                         disabled:opacity-50"
              >
                {loading ? 'Deleting...' : 'Delete'}
              </button>
              <button
                onClick={() => markComplete(task._id)}
                disabled={loading || task.completed}
                className={`px-4 py-2 text-sm rounded-md text-white transition
                         ${
                           task.completed
                             ? 'bg-gray-400 cursor-not-allowed'
                             : 'bg-green-500 hover:bg-green-600'
                         }`}
              >
                {task.completed
                  ? 'Completed'
                  : loading
                  ? 'Completing...'
                  : 'Complete'}
              </button>
            </div>
          </li>
        ))}
        {tasks.length === 0 && (
          <li className="text-center py-6 bg-white rounded-xl shadow border border-purple-100">
            <p className="text-gray-500">
              No tasks yet. Add a task to get started!
            </p>
          </li>
        )}
      </ul>
    </div>
  );
};

export default Dashboard;
