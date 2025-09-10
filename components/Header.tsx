
import React from 'react';
import { UserCircleIcon, BellIcon, ChevronDownIcon } from './icons/Icons';

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 flex-shrink-0">
      <h1 className="text-xl font-semibold text-gray-800">{title}</h1>
      <div className="flex items-center space-x-4">
        <button className="relative text-gray-500 hover:text-gray-700 focus:outline-none">
          <BellIcon className="w-6 h-6" />
          <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="flex items-center space-x-2">
          <UserCircleIcon className="w-8 h-8 text-gray-400" />
          <div className="text-sm">
            <div className="font-semibold text-gray-700">Admin User</div>
            <div className="text-xs text-gray-500">Administrator</div>
          </div>
          <ChevronDownIcon className="w-4 h-4 text-gray-500" />
        </div>
      </div>
    </header>
  );
};

export default Header;
