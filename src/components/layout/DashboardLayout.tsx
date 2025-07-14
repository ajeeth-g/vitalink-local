import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Icon, NavigationItem } from '@/components/widgets';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

export default function DashboardLayout() {

  const navigate = useNavigate();
  const location = useLocation();

  const mainNavigationItems = [
    {
      label: 'Welcome',
      icon: <Icon className='w-8 h-8' src="/search.svg" alt="Search" />,
      path: '/dashboard',
    },
    {
      label: 'Appointment',
      icon: <Icon className='w-8 h-8' src="/calendar.svg" alt="Appointments" />,
      path: '/dashboard/appointments',
    },
    {
      label: 'Document',
      icon: <Icon className='w-8 h-8' src="/folder.svg" alt="Documents" />,
      path: '/dashboard/documents',
    },
    {
      label: 'Message',
      icon: <Icon className='w-8 h-8' src="/envelope.svg" alt="Messages" />,
      path: '/dashboard/messages',
    },
    {
      label: 'Account',
      icon: <Icon className='w-8 h-8' src="/profile.svg" alt="Profile" />,
      path: '/dashboard/account',
    },
  ];

  const footerNavigationItems = [
    {
      label: 'Help',
      icon: <Icon className='w-8 h-8' src="/question.svg" alt="Help" />,
      path: '/dashboard/help',
    },
    {
      label: 'Settings',
      icon: <Icon className='w-8 h-8' src="/settings.svg" alt="Settings" />,
      path: '/dashboard/settings',
    },
  ];
  
  const [selectedPath, setSelectedPath] = useState(location.pathname);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [selectedNavigationItem, setSelectedNavigationItem] = useState(mainNavigationItems[0]);

  const handleNavigation = (navigationItem: any) => {
    console.log(navigationItem);
    navigate(navigationItem.path);
    setSelectedPath(navigationItem.path);
    setSelectedNavigationItem(navigationItem);
  }

  // Collapse sidebar on mobile and expand on desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth < 768) {
      setIsSidebarCollapsed(true);
    } else {
      setIsSidebarCollapsed(false);
    }
  });

  return (
    <div className="flex h-full min-h-screen">
      <Sidebar isCollapsed={isSidebarCollapsed}>
        <div className="flex flex-col w-full h-screen justify-between overlay">
          <div className='flex flex-col gap-4'>
            {/* LOGO */}
            <div className='flex justify-between items-center p-2'>
              <div onClick={() => handleNavigation(mainNavigationItems[0])} className='flex items-center justify-start cursor-pointer'>
                  <img src="/minLogo.svg" alt="Vitalink Min Logo" />
                  {!isSidebarCollapsed && <span>Hello, Ismael Diallo!</span>}
              </div>
              <img src={isSidebarCollapsed ? '/menuReverse.svg' : '/menu.svg'} alt='Menu' onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)} className='cursor-pointer' />
            </div>

            {/* MAIN NAVIGATION */}
            <div className='flex flex-col gap-2'>
              {mainNavigationItems.map((item) => (
                <div onClick={() => handleNavigation(item)} key={item.label}>
                  <NavigationItem isCollapsed={isSidebarCollapsed} isSelected={item.path === selectedPath} icon={item.icon} label={item.label} />
                </div>
              ))}
            </div>
          </div>

          {/* FOOTER */}
          <div className='flex flex-col gap-2'>
            {footerNavigationItems.map((item) => (
              <div onClick={() => handleNavigation(item)} key={item.label}>
                <NavigationItem isCollapsed={isSidebarCollapsed} isSelected={item.path === selectedPath} icon={item.icon} label={item.label} />
              </div>
            ))}
          </div>
        </div>
      </Sidebar>
      <div className="flex flex-col flex-1">
        <Navbar label={selectedNavigationItem.label} />
        <main className="flex-1 p-3 overflow-auto bg-white">
          <div className="flex flex-col gap-4 w-full h-full bg-[#edf8f9] p-4 overflow-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
