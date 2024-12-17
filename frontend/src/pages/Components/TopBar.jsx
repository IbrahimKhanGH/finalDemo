import React, { useState, useEffect } from 'react';


const TopBar = ({ 
  searchTerm, 
  setSearchTerm, 
  filterType, 
  setFilterType, 
  showFilterMenu, 
  setShowFilterMenu,
  fromDate,
  setFromDate,
  toDate,
  setToDate 
}) => {
  const [showDateFilters, setShowDateFilters] = useState(false);
  const [tempFromDate, setTempFromDate] = useState(fromDate);
  const [tempToDate, setTempToDate] = useState(toDate);
  const [activeFilters, setActiveFilters] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Format date for display
  const formatDateForButton = () => {
    if (!fromDate && !toDate) return 'Date Range';
    if (fromDate && !toDate) return `From ${fromDate.slice(5)}`; // Show MM-DD
    if (!fromDate && toDate) return `Until ${toDate.slice(5)}`;
    return `${fromDate.slice(5)} - ${toDate.slice(5)}`; // Show MM-DD - MM-DD
  };

  const handleDateApply = () => {
    // Validate dates
    if (tempFromDate && tempToDate && new Date(tempFromDate) > new Date(tempToDate)) {
      alert('From date cannot be after To date');
      return;
    }
    
    setFromDate(tempFromDate);
    setToDate(tempToDate);
    setShowDateFilters(false);
  };

  const handleFilterClick = (value) => {
    if (value === 'all' || value === filterType) {
      // If clicking 'all' or the current filter, clear the filter
      setFilterType('all');
    } else {
      // Set the new filter
      setFilterType(value);
    }
    setShowFilterMenu(false);
  };

  const removeFilter = (filterToRemove) => {
    const newFilters = activeFilters.filter(f => f !== filterToRemove);
    setActiveFilters(newFilters);
    setFilterType(newFilters.length ? newFilters[newFilters.length - 1] : 'all');
  };

  // Update temp dates when main dates change
  useEffect(() => {
    setTempFromDate(fromDate);
    setTempToDate(toDate);
  }, [fromDate, toDate]);

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  // Format time and date
  const formattedTime = currentTime.toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit',
    hour12: true 
  });
  const formattedDate = currentTime.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric' 
  });

  // Add this helper function at the component level
  const truncateFilters = (filters, maxVisible) => {
    if (filters.length <= maxVisible) return filters;
    return filters.slice(0, maxVisible);
  };

  return (
    <div className="flex justify-between items-center px-6 py-4">
      <div className="flex gap-5 items-center text-xs flex-1">
        <div className="flex gap-1.5 p-2 w-[200px] rounded-xl bg-neutral-100 shadow-sm hover:shadow-md transition-shadow duration-200">
          <img
            loading="lazy"
            src="https://cdn.builder.io/api/v1/image/assets/TEMP/9b30f8f0686b544f78eb034d71066c584d5ec02773c263bb50fc1140aa950ac9"
            alt=""
            className="object-contain shrink-0 aspect-[1.27] w-[19px]"
          />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search shipments"
            className="outline-none bg-transparent text-xs w-full"
          />
        </div>
        <div className="relative w-[145px]">
          <button
            onClick={() => setShowFilterMenu(!showFilterMenu)}
            className="flex items-center justify-between w-full px-2.5 py-1.5 rounded-xl bg-neutral-100 shadow-sm hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-center gap-3">
              <img
                loading="lazy"
                src="https://cdn.builder.io/api/v1/image/assets/TEMP/41f2240993e5ef18e77932675aa5af14af6e2b985dec2163045b55b45981104a"
                alt=""
                className="object-contain shrink-0 w-[15px] h-[15px]"
              />
              <span className="truncate">All filters</span>
            </div>
            <img
              src="/down.png"
              alt=""
              className="w-[11px] h-[11px] object-contain flex-shrink-0"
            />
          </button>

          {/* Filter Dropdown Menu */}
          {showFilterMenu && (
            <div className="absolute top-full mt-2 right-0 w-full bg-white rounded-xl shadow-lg z-10">
              <div className="py-1">
                {[
                  { label: "All Shipments", value: "all" },
                  { label: "On Time", value: "onTime" },
                  { label: "Delayed", value: "delayed" },
                  { label: "High Risk", value: "highRisk" },
                  { label: "Medium Risk", value: "mediumRisk" },
                  { label: "Low Risk", value: "lowRisk" },
                  { label: "Detected", value: "detected" },
                ].map((option) => (
                  <button
                    key={option.value}
                    className={`block w-full text-left px-4 py-2 text-sm hover:bg-neutral-100 transition-colors ${
                      activeFilters.includes(option.value) ? "bg-neutral-200" : ""
                    }`}
                    onClick={() => handleFilterClick(option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="relative w-[145px]">
          <button
            onClick={() => setShowDateFilters(!showDateFilters)}
            className="flex items-center justify-between w-full px-2.5 py-1.5 rounded-xl bg-neutral-100 shadow-sm hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-center gap-3">
              <img
                src="/calendar.png"
                alt=""
                className="object-contain shrink-0 w-[15px] h-[15px]"
              />
              <span className="truncate text-xs">
                {formatDateForButton()}
              </span>
            </div>
            <img
              src="/down.png"
              alt=""
              className="w-[11px] h-[11px] object-contain flex-shrink-0"
            />
          </button>

          {/* Date Filter Dropdown */}
          {showDateFilters && (
            <div className="absolute top-full mt-2 right-0 w-full bg-white rounded-xl shadow-lg z-10 p-4">
              <div className="space-y-4">
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-neutral-600">From Date</label>
                  <input
                    type="date"
                    value={tempFromDate || ''}
                    onChange={(e) => setTempFromDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs border rounded-lg outline-none focus:border-blue-500"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-neutral-600">To Date</label>
                  <input
                    type="date"
                    value={tempToDate || ''}
                    onChange={(e) => setTempToDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs border rounded-lg outline-none focus:border-blue-500"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => {
                      setTempFromDate('');
                      setTempToDate('');
                      setFromDate('');
                      setToDate('');
                      setShowDateFilters(false);
                    }}
                    className="px-3 py-1.5 text-xs rounded-lg bg-neutral-100"
                  >
                    Clear
                  </button>
                  <button
                    onClick={handleDateApply}
                    className="px-3 py-1.5 text-xs text-white rounded-lg bg-blue-500"
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {(filterType !== 'all' || fromDate || toDate) && (
          <div className="flex items-center gap-2 overflow-hidden">
            <button
              className="flex-shrink-0 flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-[#514D4D] text-white shadow-sm hover:shadow-md transition-shadow duration-200 text-xs w-[145px]"
              onClick={() => {
                setFilterType('all');
                setFromDate('');
                setToDate('');
              }}
            >
              <span>Active Filters</span>
              <span className="hover:text-neutral-300">×</span>
            </button>
            
            <div className="flex items-center gap-2">
              {filterType !== 'all' && (
                <button
                  className="flex-shrink-0 flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-[#514D4D] text-white shadow-sm hover:shadow-md transition-shadow duration-200 text-xs w-[145px]"
                >
                  <span className="truncate max-w-[100px]">
                    {filterType === "onTime" ? "On Time" :
                     filterType === "delayed" ? "Delayed" :
                     filterType === "highRisk" ? "High Risk" :
                     filterType === "mediumRisk" ? "Medium Risk" :
                     filterType === "lowRisk" ? "Low Risk" :
                     filterType === "detected" ? "Detected" : ""}
                  </span>
                  <span 
                    onClick={() => setFilterType('all')}
                    className="hover:text-neutral-300 cursor-pointer"
                  >
                    ×
                  </span>
                </button>
              )}
              
              {(fromDate || toDate) && (
                <button
                  className="flex-shrink-0 flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-[#514D4D] text-white shadow-sm hover:shadow-md transition-shadow duration-200 text-xs w-[145px]"
                >
                  <span className="truncate max-w-[100px]">
                    {fromDate && !toDate ? `From ${fromDate.slice(5)}` :
                     !fromDate && toDate ? `Until ${toDate.slice(5)}` :
                     `${fromDate.slice(5)} - ${toDate.slice(5)}`}
                  </span>
                  <span 
                    onClick={() => {
                      setFromDate('');
                      setToDate('');
                    }}
                    className="hover:text-neutral-300 cursor-pointer"
                  >
                    ×
                  </span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Right side - Updated notifications and profile */}
      <div className="flex items-center gap-8 ml-4">
        <div className="relative">
          <div className="absolute top-1 -right-5 bg-red-500 text-white text-[6px] rounded-full px-1.5 py-0.5 min-w-[20px] flex items-center justify-center">
            25
          </div>
          <img
            src="/bell.png"
            alt="Notifications"
            className="w-6 h-6"
          />
        </div>

        <div className="text-[8px] text-neutral-600 flex flex-col items-start">
          <div>{formattedDate} {formattedTime}</div>
          <div className="italic">(GMT-7)</div>
        </div>

        <div className="relative ml-4">
          <button 
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-3"
          >
            <img
              src="/pfp.png"
              alt="Profile"
              className="w-10 h-10 rounded-full"
            />
            <svg 
              className={`w-4 h-4 text-gray-700 transition-transform duration-200 ${
                showProfileMenu ? 'rotate-180' : ''
              }`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M19 9l-7 7-7-7" 
              />
            </svg>
          </button>

          {/* Profile Dropdown Menu */}
          {showProfileMenu && (
            <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-lg z-[9999]">
              <div className="py-1">
                <button
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-neutral-100 transition-colors"
                  onClick={() => console.log('Profile clicked')}
                >
                  Profile
                </button>
                <button
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-neutral-100 transition-colors"
                  onClick={() => console.log('Settings clicked')}
                >
                  Settings
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TopBar; 