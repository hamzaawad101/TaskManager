import React from 'react';
import { useOutletContext } from 'react-router-dom';

const Profile = () => {
  const { user } = useOutletContext(); // destructure user from outlet context

  const username = user?.name || 'User';
  const email = user?.email || 'Not provided';

  return (
    <div className="bg-white rounded-xl p-4 sm:p-5 shadow border border-purple-100 space-y-4 w-full max-w-md absolute top-32 left-1/2 transform -translate-x-1/2">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">
        Profile Settings
      </h3>

      {/* Row for updating username */}

      <div className="flex items-center justify-between bg-white shadow-md text-purple-500 rounded-lg p-4">
        Update User Name
        <button className="bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white px-3 py-1 rounded-lg hover:shadow-md transition-all duration-200">
          Update
        </button>
      </div>

      <div className="flex items-center justify-between bg-white shadow-md text-purple-500 rounded-lg p-4">
        <span>Update Email</span>
        <button className="bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white px-3 py-1 rounded-lg hover:shadow-md transition-all duration-200">
          Update
        </button>
      </div>

      <div className="flex items-center justify-between bg-white shadow-md text-purple-500 rounded-lg p-4">
        <span>Update Password</span>
        <button className="bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white px-3 py-1 rounded-lg hover:shadow-md transition-all duration-200">
          Update
        </button>
      </div>
    </div>
  );
};

export default Profile;
