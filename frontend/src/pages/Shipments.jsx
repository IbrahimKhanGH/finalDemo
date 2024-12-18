// src/components/Shipments.js
import React, { useState } from 'react';
import { useShipmentsContext } from '../contexts/ShipmentsContext';
import ShipmentTable from './Components/ShipmentTable';
import SideNavigation from './Components/SideNavigation';
import TopBar from './Components/TopBar';
import { useNavigate } from 'react-router-dom';

const tabItems = [
  { label: "Orders / Shipments", count: 30, key: "orders" },
  { label: "Missing details", count: 5, key: "missing" },
  { label: "Past", count: 40, key: "past" },
  { label: "Deleted", count: 40, key: "deleted" }
];

const Shipments = () => {
  const { shipments, loading, error } = useShipmentsContext();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [activeTab, setActiveTab] = useState('orders');
  const navigate = useNavigate();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  const filteredShipments = shipments.filter(shipment => {
    return shipment.shipmentId.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleCreateShipment = () => {
    navigate('/create-shipment');
  };

  return (
    <div className="flex">
      {/* Sidebar */}
      <div className="flex-shrink-0">
        <SideNavigation />
      </div>

      {/* Main Content Area */}
      <div className="flex-1">
        {/* Top Search and Filter Bar */}
        <TopBar 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filterType={filterType}
          setFilterType={setFilterType}
          showFilterMenu={showFilterMenu}
          setShowFilterMenu={setShowFilterMenu}
          fromDate={fromDate}
          setFromDate={setFromDate}
          toDate={toDate}
          setToDate={setToDate}
        />

        {/* Shipments List */}
        <div className="px-12 py-4">
          <div className="flex flex-col items-start rounded-none">
            <div className="flex flex-wrap gap-10 justify-between items-start self-stretch w-full max-md:max-w-full">
              <div className="text-2xl font-bold text-neutral-600 w-[274px]">
                Orders / Shipments
              </div>
              <div className="flex flex-col text-base text-center text-white w-[237px]">
                <button
                  onClick={handleCreateShipment}
                  className="flex items-center justify-center px-3 py-2 w-full rounded-xl bg-neutral-600 min-h-[31px] hover:bg-neutral-700 transition-colors"
                >
                  <img
                    loading="lazy"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/8578b06e38c49c97c2a9527e2e87ae5474f94eed0c4296113821681890017b15?placeholderIfAbsent=true&apiKey=6cf06c738efb476486852836bcd8cb79"
                    alt="Create Shipment"
                    className="object-contain w-[15px] h-[15px] mr-2"
                  />
                  <span>Create shipment</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3.5 items-center mt-14 text-lg text-center text-neutral-600 max-md:mt-10 mb-12">
              <div
                className={`self-stretch my-auto w-[198px] cursor-pointer ${activeTab === 'orders' ? 'font-bold border-b-4 border-neutral-600' : ''}`}
                onClick={() => setActiveTab('orders')}
              >
                Orders / Shipments ({shipments.length})
              </div>
              <div
                className={`self-stretch my-auto w-[169px] cursor-pointer ${activeTab === 'missing' ? 'font-bold border-b-4 border-neutral-600' : ''}`}
                onClick={() => setActiveTab('missing')}
              >
                Missing details (5)
              </div>
              <div
                className={`self-stretch my-auto w-[109px] cursor-pointer ${activeTab === 'past' ? 'font-bold border-b-4 border-neutral-600' : ''}`}
                onClick={() => setActiveTab('past')}
              >
                Past (40)
              </div>
              <div
                className={`self-stretch my-auto w-[122px] cursor-pointer ${activeTab === 'deleted' ? 'font-bold border-b-4 border-neutral-600' : ''}`}
                onClick={() => setActiveTab('deleted')}
              >
                Deleted (40)
              </div>
            </div>

          </div>

          {/* Shipment Table */}
          <ShipmentTable shipments={filteredShipments} />
        </div>
      </div>
    </div>
  );
};

export default Shipments;
