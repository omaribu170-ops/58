import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Coffee, Gamepad2, ClipboardList, BarChart3, Settings } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { icon: <LayoutDashboard size={20} />, label: "الرئيسية / الجلسات", path: "/" },
    { icon: <Users size={20} />, label: "الأعضاء", path: "/members" },
    { icon: <Coffee size={20} />, label: "الترابيزات", path: "/tables" },
    { icon: <Gamepad2 size={20} />, label: "Entertainment Hub", path: "/games" },
    { icon: <BarChart3 size={20} />, label: "الإحصائيات", path: "/stats" },
    { icon: <ClipboardList size={20} />, label: "المهام والنظافة", path: "/tasks" },
    { icon: <Settings size={20} />, label: "الإعدادات", path: "/settings" },
  ];

  return (
    <div className="w-64 glass-dark h-screen fixed right-0 top-0 flex flex-col p-4">
      <div className="text-2xl font-bold mb-8 text-center text-brand-yellow">
        Coworking Space
      </div>
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive ? 'bg-brand-orange text-white' : 'text-gray-200 hover:bg-white/10'
              }`
            }
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto text-sm text-center text-gray-400">
        v1.0.0
      </div>
    </div>
  );
};

export default Sidebar;
