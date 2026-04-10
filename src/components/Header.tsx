'use client';

import React from 'react';
import { Menu, X, Shield, LogOut, Settings } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

interface HeaderProps {
  title: string;
  showMenu?: boolean;
  showAdminLink?: boolean;
  onMenuClick?: () => void;
  onLogout?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  showMenu = true,
  showAdminLink = false,
  onMenuClick,
  onLogout
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    onMenuClick?.();
  };

  return (
    <header className="bg-gradient-to-r from-primary to-secondary text-white shadow-lg sticky top-0 z-40">
      <div className="flex justify-between items-center px-6 py-4">
        <div className="flex items-center gap-2">
          <Shield size={28} />
          <h1 className="text-2xl font-bold">Guardiã</h1>
        </div>

        <h2 className="text-lg font-semibold">{title}</h2>

        {showMenu && (
          <button
            onClick={toggleMenu}
            className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition"
            aria-label="Menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        )}
      </div>

      {isMenuOpen && (
        <div className="bg-secondary bg-opacity-95 px-6 py-4 border-t border-white border-opacity-20 space-y-2">
          {showAdminLink && (
            <Link
              href="/admin"
              className="w-full flex items-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition font-semibold"
            >
              <Settings size={20} />
              Painel Admin
            </Link>
          )}
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-2 px-4 py-3 bg-red-500 hover:bg-red-600 rounded-lg transition font-semibold"
          >
            <LogOut size={20} />
            Sair
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
