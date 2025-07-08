import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import NavigationItem from '../widgets/NavigationItem';
import { useState } from 'react';
import Icon from '../widgets/Icon';

export default function DashboardLayout() {

  const navigate = useNavigate();
  const location = useLocation();
  
  const [selectedPath, setSelectedPath] = useState(location.pathname);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const mainNavigationItems = [
    {
      label: 'Welcome',
      icon: <Icon src="/search.svg" alt="Search" />,
      path: '/dashboard',
    },
    {
      label: 'Appointment',
      icon: <Icon src="/calendar.svg" alt="Appointments" />,
      path: '/dashboard/appointments',
    },
    {
      label: 'Document',
      icon: <Icon src="/folder.svg" alt="Documents" />,
      path: '/dashboard/documents',
    },
    {
      label: 'Message',
      icon: <Icon src="/envelope.svg" alt="Messages" />,
      path: '/dashboard/messages',
    },
    {
      label: 'Account',
      icon: <Icon src="/profile.svg" alt="Profile" />,
      path: '/dashboard/account',
    },
  ];

  const footerNavigationItems = [
    {
      label: 'Help',
      icon: <Icon src="/question.svg" alt="Help" />,
      path: '/dashboard/help',
    },
    {
      label: 'Settings',
      icon: <Icon src="/settings.svg" alt="Settings" />,
      path: '/dashboard/settings',
    },
  ];

  const handleNavigation = (path: string) => {
    navigate(path);
    setSelectedPath(path);
  }

  return (
    <div className="flex h-full min-h-screen">
      <Sidebar isCollapsed={isSidebarCollapsed}>
        <div className="flex flex-col w-full h-screen justify-between overlay">
          <div className='flex flex-col gap-4'>
            {/* LOGO */}
            <div className='flex justify-between items-center p-2'>
              <div onClick={() => handleNavigation('/dashboard')} className='flex items-center justify-start cursor-pointer'>
                  <img src="/minLogo.svg" alt="Vitalink Min Logo" />
                  {!isSidebarCollapsed && <span>Hello, Ismael Diallo!</span>}
              </div>
              <img src={isSidebarCollapsed ? '/menuReverse.svg' : '/menu.svg'} alt='Menu' onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)} className='cursor-pointer' />
            </div>

            {/* MAIN NAVIGATION */}
            <div className='flex flex-col gap-2'>
              {mainNavigationItems.map((item) => (
                <div onClick={() => handleNavigation(item.path)} key={item.label}>
                  <NavigationItem isCollapsed={isSidebarCollapsed} isSelected={item.path === selectedPath} icon={item.icon} label={item.label} />
                </div>
              ))}
            </div>
          </div>

          {/* FOOTER */}
          <div className='flex flex-col gap-2'>
            {footerNavigationItems.map((item) => (
              <div onClick={() => handleNavigation(item.path)} key={item.label}>
                <NavigationItem isCollapsed={isSidebarCollapsed} isSelected={item.path === selectedPath} icon={item.icon} label={item.label} />
              </div>
            ))}
          </div>
        </div>
      </Sidebar>
      <div className="flex flex-col flex-1">
        <Navbar />
        <main className="flex-1 p-6 overflow-auto bg-white p-2">
          <div className="flex flex-col gap-4 w-full h-full bg-[#edf8f9] p-2">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
