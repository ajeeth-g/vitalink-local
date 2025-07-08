import { Link, Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import Logo from '../Logo';
import NavigationItem from '../widgets/NavigationItem';

export default function DashboardLayout() {

  const mainNavigationItems = [
    {
      label: 'Welcome',
      icon: <img src="/search.svg" alt="Search" />,
      path: '/dashboard',
    },
    {
      label: 'Appointment',
      icon: <img src="/calendar.svg" alt="Appointments" />,
      path: '/dashboard/appointments',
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

  return (
    <div className="flex min-h-screen">
      <Sidebar>
        <div className="flex flex-col w-full h-full justify-between">
          <div className='flex flex-col gap-4'>
            {/* LOGO */}
            <div className='h-16'></div>

            {/* MAIN NAVIGATION */}
            <div className='flex flex-col gap-2'>
              {mainNavigationItems.map((item) => (
                <Link to={item.path} key={item.label}>
                  <NavigationItem icon={item.icon} label={item.label} />
                </Link>
              ))}
            </div>
          </div>

          {/* FOOTER */}
          <div className='flex flex-col gap-2'>
            {footerNavigationItems.map((item) => (
              <Link to={item.path} key={item.label}>
                <NavigationItem icon={item.icon} label={item.label} />
              </Link>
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
