import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Sparkles, Home, Clock, CheckCircle } from 'lucide-react';

const SIDEBAR_DESKTOP =
  'hidden lg:fixed lg:top-16 lg:bottom-0 lg:left-0 lg:z-40 lg:flex lg:w-64 lg:flex-col bg-white border-r border-gray-200';

const PRODUCTIVITY_CARD =
  'rounded-xl bg-gradient-to-br from-purple-50 to-fuchsia-50 border border-purple-100 p-4 shadow-sm';

const PRODUCTIVITY_HEADER = 'flex items-center justify-between mb-2';

const PRODUCTIVITY_LABLE =
  'text-xs font-semibold tracking-wide text-purple-600';

const PRODUCTIVITY_BAGDE =
  'text-sm font-bold text-white bg-gradient-to-r from-fuchsia-500 to-purple-600 px-2.5 py-1 rounded-full shadow';
const LINK_CLASSES = {
  base: 'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200',
  active:
    'bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white shadow-md hover:shadow-lg',
  inactive: 'text-gray-600 hover:bg-purple-50 hover:text-purple-600',
  icon: 'w-4 h-4 text-purple-500 flex-shrink-0',
};
const menuItems = [
  {
    text: 'Dashboard',
    path: '/dashboard',
    icon: Home,
    end: true,
  },
  {
    text: 'Pending Tasks',
    path: '/tasks/pending',
    icon: Clock,
  },
  {
    text: 'Completed Tasks',
    path: '/tasks/completed',
    icon: CheckCircle,
  },
];

const Sidebar = ({ user, tasks }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const totalTasks = tasks?.length || 0;
  const completedTasks = tasks?.filter((t) => t.completed).length || 0;
  const productivity =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const username = user?.name || 'User';
  const initial = username.charAt(0).toUpperCase();
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [mobileOpen]);
  const renderMenuItems = (isMobile = false) => (
    <ul className="space-y-2">
      {menuItems.map(({ text, path, icon: Icon, end }) => (
        <li key={text}>
          <NavLink
            to={path}
            end={end}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              [
                LINK_CLASSES.base,
                isActive ? LINK_CLASSES.active : LINK_CLASSES.inactive,
                'justify-start',
              ].join(' ')
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={`w-4 h-4 flex-shrink-0 ${
                    isActive ? 'text-white' : 'text-purple-500'
                  }`}
                />
                <span className={isMobile ? 'block' : 'hidden lg:block'}>
                  {text}
                </span>
              </>
            )}
          </NavLink>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <div className={SIDEBAR_DESKTOP}>
        <div className="p-5 border-b border-purple-100 lg:block hidden">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-md">
              {initial}
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-800">
                Hey,{username}
              </h2>
              <p className="text-sm text-purple-500 font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Lets Complete Some Tasks!
              </p>
            </div>
          </div>
        </div>
        <div className="p-4 space-y-6 overflow-y-auto flex-1 ">
          <div className={PRODUCTIVITY_CARD}>
            <div className={PRODUCTIVITY_HEADER}>
              <h3 className={PRODUCTIVITY_LABLE}>PRODUCTIVITY</h3>
              <span className={PRODUCTIVITY_BAGDE}>{productivity}%</span>
            </div>

            <div className="mt-3">
              <div className="w-full h-2 bg-purple-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-fuchsia-500 to-purple-600 transition-all duration-500"
                  style={{ width: `${productivity}%` }}
                />
              </div>
            </div>
          </div>

          {renderMenuItems()}
        </div>
      </div>
    </>
  );
};

export default Sidebar;
