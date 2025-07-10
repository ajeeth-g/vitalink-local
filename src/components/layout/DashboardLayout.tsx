import { Link, Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import NavigationItem from '../widgets/NavigationItem';
import { useState } from 'react';

export default function DashboardLayout() {

  const navigate = useNavigate();
  const [selectedPath, setSelectedPath] = useState('/dashboard');

  const mainNavigationItems = [
    {
      label: 'Welcome',
      icon: <img src="/search.svg" alt="Search" />,
      path: '/dashboard',
    },
    {
      label: 'Appointment',
      icon: <img src="/calendar.svg" alt="Appointments" />,
      path: '/dashboard/appointment',
    },
    {
      label: 'Document',
      icon: <img src="/folder.svg" alt="Documents" />,
      path: '/dashboard/documents',
    },
    {
      label: 'Message',
      icon: <img src="/envelope.svg" alt="Messages" />,
      path: '/dashboard/messages',
    },
    {
      label: 'Account',
      icon: <img src="/profile.svg" alt="Profile" />,
      path: '/dashboard/account',
    },
  ];

  const footerNavigationItems = [
    {
      label: 'Help',
      icon: <img src="/question.svg" alt="Help" />,
      path: '/dashboard/help',
    },
    {
      label: 'Settings',
      icon: <img src="/settings.svg" alt="Settings" />,
      path: '/dashboard/settings',
    },
  ];

  const handleNavigation = (path: string) => {
    navigate(path);
    setSelectedPath(path);
  }

  return (
    <div className="flex h-full min-h-screen">
      <Sidebar>
        <div className="flex flex-col w-full h-screen justify-between overlay">
          <div className='flex flex-col gap-4'>
            {/* LOGO */}
            <div className='flex justify-between items-center p-2'>
              <Link to='/dashboard'>
                <div className='flex items-center justify-start'>
                  <img src="/minLogo.svg" alt="Vitalink Min Logo" />
                  <span>Hello, Ismael Diallo!</span>
                </div>
              </Link>
              <img src='/menu.svg' alt='Menu' />
            </div>

            {/* MAIN NAVIGATION */}
            <div className='flex flex-col gap-2'>
              {mainNavigationItems.map((item) => (
                <div onClick={() => handleNavigation(item.path)} key={item.label}>
                  <NavigationItem isSelected={item.path === selectedPath} icon={item.icon} label={item.label} />
                </div>
              ))}
            </div>
          </div>

          {/* FOOTER */}
          <div className='flex flex-col gap-2'>
            {footerNavigationItems.map((item) => (
              <div onClick={() => handleNavigation(item.path)} key={item.label}>
                <NavigationItem isSelected={item.path === selectedPath} icon={item.icon} label={item.label} />
              </div>
            ))}
          </div>
        </div>
      </Sidebar>
      <div className="flex flex-col flex-1">
        <Navbar />
        <main className="flex-1 p-6 overflow-auto bg-white p-2">
          <div className="flex flex-col gap-4 w-full h-full bg-[#edf8f9] p-2 overflow-y-auto overflow-x-hidden relative">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
