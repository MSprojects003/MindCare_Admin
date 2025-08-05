import React from 'react';
import { NavLink } from 'react-router-dom';
import { LogOut, User, Stethoscope, Calendar, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

const Sidebar = () => {
  const navItems = [
    { name: 'Therapist', path: '/therapist', icon: User },
    { name: 'Treatments', path: '/treatments', icon: Stethoscope },
    { name: 'Appointments', path: '/appointments', icon: Calendar },
    { name: 'Customers', path: '/customers', icon: Users },
  ];

  return (
    <div className="flex h-screen w-64 flex-col bg-white border-r border-gray-200">
      {/* Logo Section */}
      <div className="flex items-center justify-center h-20 border-b border-gray-200">
        <img
          src="/logo.png"
          alt="Admin Logo"
          className="h-12 w-auto"
        />
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 py-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-6 py-3 text-base font-medium transition-colors',
                  isActive
                    ? 'text-gray-800 bg-blue-50'
                    : 'text-gray-950 hover:text-gray-900 hover:bg-gray-50'
                )
              }
            >
              <Icon className="h-5 w-5" />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      {/* Signout Button */}
      <div className="p-4 border-t border-gray-200">
        <button
          className="flex w-full items-center gap-3 px-6 py-3 text-base font-medium text-gray-600 hover:text-red-600 hover:bg-red-50 transition-colors"
          onClick={() => {
            console.log('Sign out clicked');
          }}
        >
          <LogOut className="h-5 w-5" />
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;