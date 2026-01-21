import Navbar from '../components/navbar';
import React, { useState } from 'react';
import axios from 'axios';
import { useOutletContext } from 'react-router-dom';

const Dashboard = () => {
  const { tasks, refreshTasks } = useOutletContext();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem('token');

  const addTask = async () => {
    if (!title.trim() || !description.trim()) return;

    setLoading(true);
    try {
      await axios.post(
        'http://localhost:4000/api/tasks/gp',
        {
          title,
          description,
          priority,
          dueDate: dueDate || null,
        },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      setTitle('');
      setDescription('');
      setPriority('Medium');
      setDueDate('');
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
        { headers: { Authorization: `Bearer ${token}` } },
      );
      await refreshTasks();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    return Number(a.completed) - Number(b.completed);
  });

  return (
    <div className="p-6 max-w-2xl mx-auto">
      {/* Add Task Card */}
      <div className="bg-white p-6 rounded-xl shadow border border-purple-100 mb-8">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Add New Task
        </h2>

        <div className="space-y-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={loading}
            placeholder="Task title"
            className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-purple-500 border border-purple-100"
          />

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={loading}
            placeholder="Task description"
            rows={3}
            className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-purple-500 border border-purple-100"
          />

          <div className="flex gap-3 flex-wrap">
            <div className="flex gap-2">
              {['Low', 'Medium', 'High'].map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setPriority(level)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium border transition border border-purple-100
        ${
          priority === level
            ? level === 'High'
              ? 'bg-red-500 text-white border-red-500'
              : level === 'Medium'
                ? 'bg-yellow-400 text-white border-yellow-400'
                : 'bg-green-500 text-white border-green-500'
            : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-100'
        }`}
                >
                  {level}
                </button>
              ))}
            </div>

            <button
              onClick={addTask}
              disabled={loading}
              className="ml-auto px-6 py-2 rounded-md bg-purple-600 text-white
                         hover:bg-purple-700 transition disabled:opacity-50"
            >
              {loading ? 'Adding...' : 'Add Task'}
            </button>
          </div>
        </div>
      </div>

      <ul className="space-y-4">
        {sortedTasks.map((task) => (
          <li
            key={task._id}
            className={`p-4 rounded-xl shadow border flex justify-between items-start border border-purple-100
              ${task.completed ? 'bg-gray-50 opacity-80' : 'bg-white'}`}
          >
            <div className="flex-1">
              <h3 className="font-semibold text-gray-800">{task.title}</h3>
              <p className="text-gray-600 text-sm mt-1">{task.description}</p>

              <div className="flex gap-3 mt-2 text-sm">
                <span
                  className={`font-medium ${
                    task.priority === 'High'
                      ? 'text-red-600'
                      : task.priority === 'Medium'
                        ? 'text-yellow-600'
                        : 'text-green-600'
                  }`}
                >
                  {task.priority || 'Medium'}
                </span>

                {task.dueDate && (
                  <span className="text-gray-500">
                    Due: {new Date(task.dueDate).toLocaleDateString()}
                  </span>
                )}

                <span
                  className={`${
                    task.completed ? 'text-green-600' : 'text-gray-500'
                  }`}
                >
                  {task.completed ? 'Completed' : 'Active'}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => deleteTask(task._id)}
                disabled={loading}
                className="px-3 py-1 text-sm bg-red-500 text-white rounded-md hover:bg-red-600"
              >
                Delete
              </button>

              <button
                onClick={() => markComplete(task._id)}
                disabled={loading || task.completed}
                className={`px-3 py-1 text-sm rounded-md text-white
                  ${
                    task.completed
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-green-500 hover:bg-green-600'
                  }`}
              >
                Complete
              </button>
            </div>
          </li>
        ))}

        {tasks.length === 0 && (
          <li className="text-center py-6 bg-white rounded-xl shadow border border border-purple-100">
            <p className="text-gray-500">No tasks yet. Add your first task</p>
          </li>
        )}
      </ul>
    </div>
  );
};

export default Dashboard;
