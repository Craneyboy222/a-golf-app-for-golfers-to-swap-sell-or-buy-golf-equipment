import React from 'react';

const Sidebar: React.FC = () => {
  return (
    <aside className="bg-gray-200 w-64 p-4 hidden md:block">
      <nav aria-label="Sidebar Navigation">
        <ul>
          <li className="mb-2"><a href="#" className="hover:underline">Dashboard</a></li>
          <li className="mb-2"><a href="#" className="hover:underline">My Listings</a></li>
          <li className="mb-2"><a href="#" className="hover:underline">Wishlist</a></li>
          <li className="mb-2"><a href="#" className="hover:underline">Settings</a></li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;