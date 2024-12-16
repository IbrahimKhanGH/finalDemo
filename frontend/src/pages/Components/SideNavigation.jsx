import * as React from "react";
import { useLocation, Link } from "react-router-dom";

const navigationItems = [
  {
    icon: "/home.png",
    label: "Home",
    path: "/",
    iconClass: "w-[22px] h-[31px]"
  },
  {
    icon: "/shipments.png",
    label: "Shipments",
    path: "/shipments",
    iconClass: "w-[24px] h-[24px]"
  },
  {
    icon: "/sensors.png",
    label: "Sensors",
    path: "/sensors",
    iconClass: "w-[34px] h-[16px]"
  },
  {
    icon: "/lsp.png",
    label: "LSP",
    path: "/lsp",
    iconClass: "w-[26px] h-[29px]"
  },
  {
    icon: "/locations.png",
    label: "Locations",
    path: "/locations",
    iconClass: "w-[27px] h-[26px]"
  },
  {
    icon: "/analytics.png",
    label: "Analytics",
    path: "/analytics",
    iconClass: "w-[27px] h-[31px]"
  },
  {
    icon: "/financials.png",
    label: "Financials",
    path: "/financials",
    iconClass: "w-[31px] h-[28px]"
  },
  {
    icon: "/settings.png",
    label: "Settings",
    path: "/settings",
    iconClass: "w-[25px] h-[25px]"
  }
];

function SideNavigation() {
  const location = useLocation();

  return (
    <nav className="flex flex-col h-[calc(100vh-2rem)] w-20 bg-neutral-100 rounded-xl shadow-lg mt-4 ml-8 overflow-y-auto">
      <div className="flex flex-col items-center py-11 gap-6">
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
                className={`object-contain ${item.iconClass}`}
              />
            </div>
            <span className="mt-2 text-[10px] text-gray-600">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default SideNavigation;