// src/components/Sidebar.js
import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FaHome, 
  FaUserMd, 
  FaUserInjured, 
  FaCalendarAlt, 
  FaPrescription,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
  FaUsers,
  FaFileMedical
} from 'react-icons/fa';

const Sidebar = ({ role, onLogout }) => {
  const getMenuItems = () => {
    switch(role) {
      case 'admin':
        return [
          { path: '/admin', icon: <FaHome />, label: 'Dashboard' },
          { path: '/admin/doctors', icon: <FaUserMd />, label: 'Doctors' },
          { path: '/admin/receptionists', icon: <FaUsers />, label: 'Receptionists' },
          { path: '/admin/analytics', icon: <FaChartBar />, label: 'Analytics' },
          { path: '/admin/subscriptions', icon: <FaCog />, label: 'Subscriptions' },
        ];
      case 'doctor':
        return [
          { path: '/doctor', icon: <FaHome />, label: 'Dashboard' },
          { path: '/doctor/appointments', icon: <FaCalendarAlt />, label: 'Appointments' },
          { path: '/doctor/patients', icon: <FaUserInjured />, label: 'Patients' },
          { path: '/doctor/prescriptions', icon: <FaPrescription />, label: 'Prescriptions' },
          { path: '/doctor/ai-assistant', icon: <FaFileMedical />, label: 'AI Assistant' },
          { path: '/doctor/analytics', icon: <FaChartBar />, label: 'My Stats' },
        ];
      case 'receptionist':
        return [
          { path: '/receptionist', icon: <FaHome />, label: 'Dashboard' },
          { path: '/receptionist/patients', icon: <FaUserInjured />, label: 'Patients' },
          { path: '/receptionist/appointments', icon: <FaCalendarAlt />, label: 'Appointments' },
          { path: '/receptionist/schedule', icon: <FaCog />, label: 'Schedule' },
        ];
      case 'patient':
        return [
          { path: '/patient', icon: <FaHome />, label: 'Dashboard' },
          { path: '/patient/appointments', icon: <FaCalendarAlt />, label: 'My Appointments' },
          { path: '/patient/prescriptions', icon: <FaPrescription />, label: 'Prescriptions' },
          { path: '/patient/history', icon: <FaFileMedical />, label: 'Medical History' },
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  return (
    <div className="fixed left-0 top-0 h-screen w-20 bg-white shadow-lg flex flex-col items-center py-8">
      <div className="mb-8">
        <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
          AI
        </div>
      </div>
      
      <div className="flex-1 space-y-4">
        {menuItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-icon group ${isActive ? 'bg-blue-600 text-white' : ''}`
            }
          >
            {item.icon}
            <span className="sidebar-tooltip group-hover:scale-100">
              {item.label}
            </span>
          </NavLink>
        ))}
      </div>
      
      <button
        onClick={onLogout}
        className="sidebar-icon group mt-auto"
      >
        <FaSignOutAlt />
        <span className="sidebar-tooltip group-hover:scale-100">Logout</span>
      </button>
    </div>
  );
};

export default Sidebar;