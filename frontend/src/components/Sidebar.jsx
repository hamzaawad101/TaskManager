import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = ({ user, tasks }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const totalTasks = tasks?.length || 0;
  const completedTasks = tasks?.filter((t) => t.completed).length || 0;
  const productivity=totalTasks>0?Math.round((completedTasks/totalTasks)=100):0
  const username=user?.name||"User"
  const initial=username.charAt(0).toUpperCase()
  return (
    //desktop
    <>
      <div className={SIDEBAR_DESKTOP}>
        <div className="p-5 border-b border-purple-100 lg:block hidden">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-fuchsia-500 to purple-600 flex items-center justify-center text-white font-bold shadow-md">
              {initial}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
