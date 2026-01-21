import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import axios from 'axios';

const Profile = () => {
  const navigate = useNavigate();
  const { user } = useOutletContext();
  const [showNameInput, setShowNameInput] = useState(false);
  const [showEmailInput, setShowEmailInput] = useState(false);
  const [showPasswordInput, setShowPasswordInput] = useState(false);
  const [name, setUserName] = useState(user.name);
  const [email, setUserEmail] = useState(user.email);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [userNameDisplay, setUserNameDisplay] = useState(user.name);
  const [userEmailDisplay, setUserEmailDisplay] = useState(user.email);
  const token = localStorage.getItem('token');
  const fetchUser = async () => {
    try {
      const res = await axios.get('http://localhost:4000/api/user/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUserNameDisplay(res.data.user.name);
      setUserName(res.data.user.name);
      setUserEmail(res.data.user.email);
      setUserEmailDisplay(res.data.user.email);
    } catch (err) {
      console.error('Fetch user failed:', err.response?.data || err);
    }
  };
  useEffect(() => {
    fetchUser();
  }, []);
  const updateName = async () => {
    if (!name) return;
    setLoading(true);
    try {
      await axios.put(
        'http://localhost:4000/api/user/profile',
        { name, email },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      setShowNameInput(false);
      await fetchUser();
    } catch (err) {
      console.error(err.response?.data || err);
    } finally {
      setLoading(false);
    }
  };
  const updateEmail = async () => {
    if (!email) return;
    setLoading(true);

    try {
      await axios.put(
        'http://localhost:4000/api/user/profile',
        { name, email },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      setShowEmailInput(false);
      await fetchUser();
    } catch (err) {
      console.error(err.response?.data || err);
    } finally {
      setLoading(false);
    }
  };
  const updatePassword = async () => {
    if (!currentPassword || !newPassword) return;
    setError();
    if (newPassword.length < 8) {
      setError('New Password Must be at least 8 characters long');
      return;
    }
    setLoading(true);
    try {
      await axios.put(
        'http://localhost:4000/api/user/password',
        {
          currentPassword,
          newPassword,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      localStorage.removeItem('token');
      navigate('/login', { replace: true });
      setCurrentPassword('');
      setNewPassword('');
      setShowPasswordInput(false);
    } catch (err) {
      console.error(err.response?.data || err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl p-4 sm:p-5 shadow border border-purple-100 space-y-4 w-full max-w-md absolute top-32 left-1/2 transform -translate-x-1/2">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">
        Profile Settings
      </h3>

      <div className="flex flex-col bg-white shadow-md text-purple-500 rounded-lg p-4 gap-3">
        <div className="flex items-center justify-between">
          <span>Update User Name</span>
          <span>{userNameDisplay}</span>
          <button
            className="  bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white px-3 py-1 rounded-lg hover:shadow-md transition-all duration-200"
            onClick={() => setShowNameInput(true)}
          >
            Update
          </button>
        </div>

        {showNameInput && (
          <div className="flex items-center justify-between">
            <input
              type="text"
              placeholder="Enter New Name"
              className="border rounded px-4 py-2 w-64"
              onChange={(e) => setUserName(e.target.value)}
            />
            <button
              onClick={updateName}
              disabled={loading}
              className={`bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white px-3 py-1 rounded-lg hover:shadow-md transition-all duration-200 ${
                loading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              Save
            </button>
          </div>
        )}
      </div>
      <div className="flex flex-col bg-white shadow-md text-purple-500 rounded-lg p-4 gap-3">
        <div className="flex items-center justify-between">
          <span>Update Email</span>
          <span>{userEmailDisplay}</span>
          <button
            className="  bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white px-3 py-1 rounded-lg hover:shadow-md transition-all duration-200"
            onClick={() => setShowEmailInput(true)}
          >
            Update
          </button>
        </div>

        {showEmailInput && (
          <div className="flex items-center justify-between">
            <input
              type="text"
              placeholder="Enter New email"
              className="border rounded px-4 py-2 w-64"
              onChange={(e) => setUserEmail(e.target.value)}
            />
            <button
              onClick={updateEmail}
              disabled={loading}
              className={`bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white px-3 py-1 rounded-lg hover:shadow-md transition-all duration-200 ${
                loading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              Save
            </button>
          </div>
        )}
      </div>
      <div className="flex flex-col bg-white shadow-md text-purple-500 rounded-lg p-4 gap-3">
        <div className="flex items-center justify-between">
          <span>Update Password</span>

          <button
            className="  bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white px-3 py-1 rounded-lg hover:shadow-md transition-all duration-200"
            onClick={() => setShowPasswordInput(true)}
          >
            Update
          </button>
        </div>

        {showPasswordInput && (
          <div className="flex flex-col gap-2">
            <input
              type="password"
              placeholder="Current Password"
              className="border rounded px-4 py-2 w-64"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />

            <input
              type="password"
              placeholder="New Password"
              className="border rounded px-4 py-2 w-64"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              onClick={updatePassword}
              disabled={loading}
              className={`bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white px-3 py-1 rounded-lg hover:shadow-md transition-all duration-200 ${
                loading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              Save
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
