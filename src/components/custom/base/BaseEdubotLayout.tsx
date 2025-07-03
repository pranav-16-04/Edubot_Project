import React, { useState, useEffect } from 'react';
import { Outlet } from '@tanstack/react-router';
import BaseEdubotHeader from './BaseEdubotHeader';
import BaseEdubotSidebar from './BaseEdubotSidebar';

const BaseEdubotLayout: React.FC = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  
  useEffect(() => {
    const handleResize = () => {
      setSidebarOpen(window.innerWidth >= 768); // Collapse if width < 768px
    };
    handleResize(); // Initial check on mount
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => setSidebarOpen(prev => !prev);

  return (
    <div className="tw-flex tw-flex-col tw-h-screen">
      <BaseEdubotHeader />
      <div className="tw-flex tw-flex-1 tw-overflow-hidden">
        <BaseEdubotSidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
        <main className="tw-flex-1 tw-overflow-auto tw-p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default BaseEdubotLayout;
