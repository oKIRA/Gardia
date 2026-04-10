'use client';

import React from 'react';
import { useRouter } from 'next/router';
import { Home, AlertCircle, Phone, Users, BookOpen, Settings } from 'lucide-react';

interface NavItemType {
  label: string;
  path: string;
  icon: React.ReactNode;
  shortLabel?: string;
}

const navItems: NavItemType[] = [
  { label: 'Home', path: '/', icon: <Home size={24} />, shortLabel: 'Início' },
  {
    label: 'Emergency',
    path: '/emergency',
    icon: <AlertCircle size={24} />,
    shortLabel: 'SOS'
  },
  {
    label: 'Resources',
    path: '/resources',
    icon: <Phone size={24} />,
    shortLabel: 'Tel.'
  },
  {
    label: 'Contacts',
    path: '/contacts',
    icon: <Users size={24} />,
    shortLabel: 'Conts.'
  },
  {
    label: 'Content',
    path: '/content',
    icon: <BookOpen size={24} />,
    shortLabel: 'Artigos'
  },
  {
    label: 'Settings',
    path: '/settings',
    icon: <Settings size={24} />,
    shortLabel: 'Config'
  }
];

export const BottomNav: React.FC = () => {
  const router = useRouter();
  const currentPath = router.pathname;

  // Don't show on login page
  if (currentPath === '/login') {
    return null;
  }

  const handleNavClick = (path: string) => {
    router.push(path);
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-xl z-30 safe-area-inset-bottom"
      role="navigation"
      aria-label="Navegação principal"
    >
      <div className="flex justify-around items-center h-20 px-2">
        {navItems.map((item) => {
          const isActive = currentPath === item.path;

          return (
            <button
              key={item.path}
              onClick={() => handleNavClick(item.path)}
              className={`flex flex-col items-center justify-center w-full h-full gap-1 px-2 py-2 transition-all duration-200 relative group ${
                isActive ? 'text-primary' : 'text-gray-600 hover:text-gray-800'
              }`}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
              title={item.label}
            >
              {/* Icon */}
              <div className={`flex items-center justify-center ${isActive ? 'scale-110' : ''}`}>
                {item.icon}
              </div>

              {/* Label - visible on tablets and above, hidden on mobile */}
              <span className="text-xs hidden sm:flex font-medium whitespace-nowrap">
                {item.shortLabel || item.label}
              </span>

              {/* Active indicator */}
              {isActive && (
                <div className="absolute bottom-0 w-full h-1 bg-primary rounded-t-lg" />
              )}

              {/* Tooltip for mobile */}
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden sm:block">
                {item.label}
              </div>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
