import React from 'react';
import { Link } from '@tanstack/react-router';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
}

const sidebarItems = [
  { label: 'All Program & Courses', path: '/courses' },
  { label: 'Manage User', path: '/users' },
  { label: 'Student', path: '/students' },
  { label: 'Organization', path: '/organization' },
  { label: 'Manage Program', path: '/programs' },
  { label: 'Manage Courses', path: '/manage-courses' },
  { label: 'Submissions', path: '/submissions' },
  { label: 'Manage Batches', path: '/batches' },
  { label: 'Data Import/Export', path: '/data' },
  { label: 'Raised Tickets', path: '/tickets' },
  { label: 'Help and Settings', path: '/settings' },
];

const BaseEdubotSidebar: React.FC<SidebarProps> = ({ isOpen, toggleSidebar }) => {
    return (
    <aside
      className={`tw-bg-primary tw-text-white tw-transition-all tw-duration-300 tw-h-full ${
        isOpen ? 'tw-w-64' : 'tw-w-16'
      }`}
    >
      <div className="tw-flex tw-items-center tw-justify-between tw-p-4">
        {isOpen && <span className="tw-font-semibold">Menu</span>}
        <Button variant="ghost" size="icon" onClick={() => {
  
  toggleSidebar();
}}>
  <Menu className="tw-h-5 tw-w-5" />
</Button>


      </div>
      {isOpen && (
        <nav>
          <ul className="tw-py-2">
            {sidebarItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="tw-block tw-py-2 tw-px-4 tw-rounded hover:tw-bg-primary-button-pressed tw-transition-colors"
                  activeProps={{ className: 'tw-bg-primary-button-pressed' }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </aside>
  );
};

export default BaseEdubotSidebar;
