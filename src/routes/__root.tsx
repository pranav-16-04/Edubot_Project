import { Outlet, createRootRouteWithContext } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/router-devtools';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { QueryClient } from '@tanstack/react-query';
import BaseEdubotHeader from '@/components/custom/base/BaseEdubotHeader';
import BaseEdubotSidebar from '@/components/custom/base/BaseEdubotSidebar';
import React from 'react';
 
export const Route = createRootRouteWithContext<{
  queryClient: QueryClient;
}>()({
  component: RootComponent,
});

// function RootComponent() {
//   return (
//     <>
//       <div className="tw-p-2 tw-flex tw-gap-2">
//         <Link to="/" className="[&.active]:tw-font-bold">
//           Home
//         </Link>{' '}
//         <Link to="/about" className="[&.active]:tw-font-bold">
//           About
//         </Link>
//       </div>
//       <hr />
//       <Outlet />
//       <ReactQueryDevtools buttonPosition="top-right" />
//       <TanStackRouterDevtools position="bottom-right" />
//     </>
//   );
// } 
function RootComponent() {
  const [isSidebarOpen, setSidebarOpen] = React.useState(true);

  React.useEffect(() => {
    const handleResize = () => {
      setSidebarOpen(window.innerWidth >= 768);
    };
    handleResize(); // Initial check on mount
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => setSidebarOpen(prev => !prev);

  return (
    <div className="tw-font-montserrat tw-flex tw-flex-col tw-h-screen">
      <BaseEdubotHeader />
      <div className="tw-flex tw-flex-1 tw-overflow-hidden">
        <BaseEdubotSidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
        <main className="tw-flex-1 tw-overflow-auto">
          <Outlet />
        </main>
      </div>
      <ReactQueryDevtools buttonPosition="bottom-left" />
      <TanStackRouterDevtools position="bottom-right" />
    </div>
  );
}
