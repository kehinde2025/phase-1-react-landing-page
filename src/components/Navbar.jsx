import React from 'react';

function Navbar() {
  return (
    <nav className="flex justify-between items-center p-6 bg-gray-900 text-white">
      <h1 className="text-2xl font-bold">My Landing Page</h1>
      <ul className="flex space-x-6">
        <li className="hover:text-gray-400 cursor-pointer">Home</li>
        <li className="hover:text-gray-400 cursor-pointer">Features</li>
        <li className="hover:text-gray-400 cursor-pointer">Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;
