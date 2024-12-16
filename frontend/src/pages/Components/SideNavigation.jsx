import * as React from "react";
import { useLocation, Link } from "react-router-dom";

const navigationItems = [
  {
    icon: "/dashboard.png",
    label: "Dashboard",
    path: "/"
  },
  {
    icon: "/shipments.png",
    label: "Shipments",
    path: "/Dashboard"
  }
];

function SideNavigation() {
  const location = useLocation();

  return (
    <nav className="flex flex-col h-[calc(100vh-2rem)] w-20 bg-neutral-100 rounded-xl shadow-lg mt-4 ml-8">
      <div className="flex flex-col items-center pt-8 gap-8">
        {navigationItems.map((item) => (
          <Link 
            to={item.path} 
            key={item.label} 
            className="flex flex-col items-center"
          >
            <div 
              className={`p-2 rounded-lg transition-colors duration-200 
                ${location.pathname === item.path ? 'bg-neutral-200' : 'hover:bg-neutral-200/50'}`}
            >
              <img
                src={item.icon}
                alt={item.label}
                className={`${item.label === 'Shipments' ? 'w-15 h-15' : 'w-12 h-12'}`}
              />
            </div>
            <span className="mt-2 text-xs text-gray-600">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default SideNavigation; 