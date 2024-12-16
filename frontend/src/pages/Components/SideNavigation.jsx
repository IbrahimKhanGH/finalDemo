import * as React from "react";
import { useLocation, Link } from "react-router-dom";

const navigationItems = [
  {
    icon: "/home.png",
    label: "Home",
    path: "/",
    iconClass: "w-[24px] h-[34px]"
  },
  {
    icon: "/shipments2.png",
    label: "Shipments",
    path: "/shipments",
    iconClass: "w-[24px] h-[24px]"
  },
  {
    icon: "/sensors2.png",
    label: "Sensors",
    path: "/sensors",
    iconClass: "w-[41px] h-[19px]"
  },
  {
    icon: "/lsp2.png",
    label: "LSP",
    path: "/lsp",
    iconClass: "w-[31px] h-[35px]"
  },
  {
    icon: "/locations2.png",
    label: "Locations",
    path: "/locations",
    iconClass: "w-[32px] h-[31px]"
  },
  {
    icon: "/analytics2.png",
    label: "Analytics",
    path: "/analytics",
    iconClass: "w-[32px] h-[37px]"
  },
  {
    icon: "/financials2.png",
    label: "Financials",
    path: "/financials",
    iconClass: "w-[37px] h-[34px]"
  },
  {
    icon: "/settings2.png",
    label: "Settings",
    path: "/settings",
    iconClass: "w-[30px] h-[30px]"
  }
];

function SideNavigation() {
  const location = useLocation();

  return (
    <nav className="flex flex-col h-[calc(100vh-2rem)] w-20 bg-neutral-100 rounded-xl shadow-lg mt-4 ml-8">
      <div className="flex flex-col items-center pt-8 gap-6 overflow-y-auto">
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
            <span className="mt-2 text-xs text-gray-600">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default SideNavigation;