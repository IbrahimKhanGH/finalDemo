import React from 'react';

const TopBar = ({ 
  searchTerm, 
  setSearchTerm, 
  filterType, 
  setFilterType, 
  showFilterMenu, 
  setShowFilterMenu 
}) => {
  return (
    <div className="flex justify-between px-6 py-4">
      <div className="flex gap-5 self-start text-xs">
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
        <div className="relative w-[200px]">
          <button
            onClick={() => setShowFilterMenu(!showFilterMenu)}
            className="flex items-center justify-between w-full px-2.5 py-2 rounded-xl bg-neutral-100 shadow-sm hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-center gap-3.5">
              <img
                loading="lazy"
                src="https://cdn.builder.io/api/v1/image/assets/TEMP/41f2240993e5ef18e77932675aa5af14af6e2b985dec2163045b55b45981104a"
                alt=""
                className="object-contain shrink-0 w-[17px] h-[17px]"
              />
              <span className="truncate">
                {filterType === "all"
                  ? "All filters"
                  : filterType === "onTime"
                  ? "On Time"
                  : filterType === "delayed"
                  ? "Delayed"
                  : filterType === "highRisk"
                  ? "High Risk"
                  : filterType === "mediumRisk"
                  ? "Medium Risk"
                  : filterType === "lowRisk"
                  ? "Low Risk"
                  : filterType === "detected"
                  ? "Detected"
                  : "All filters"}
              </span>
            </div>
            <img
              src="/down.png"
              alt=""
              className="w-[13px] h-[13px] object-contain flex-shrink-0"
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
                      filterType === option.value ? "bg-neutral-200" : ""
                    }`}
                    onClick={() => {
                      setFilterType(option.value);
                      setShowFilterMenu(false);
                    }}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="flex gap-4">{/* Right side components */}</div>
    </div>
  );
};

export default TopBar; 