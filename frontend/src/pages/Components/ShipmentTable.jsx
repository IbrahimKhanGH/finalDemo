// src/components/ShipmentTable.js
import React from 'react';
import ShipmentRow from './ShipmentRow';

const ShipmentTable = ({ shipments }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white table-fixed">
        <thead>
          <tr className="w-full border-b border-gray-300">
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-600 w-10">
              <div className="w-3.5 h-3.5 border border-neutral-600 rounded-full"></div>
            </th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-600 w-24">Shipment ID</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-600 w-28">Shipment Type</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-600 w-40">Details</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-600 w-20">Device</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-600 w-16">Mode</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-600 w-20">Carrier</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-600 w-28">Tracking #</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-600 w-32">Pick-up</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-600 w-32">Drop-off</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-600 w-20">Status</th>
          </tr>
        </thead>
        <tbody>
          {shipments.map((shipment, index) => (
            <ShipmentRow key={index} shipment={shipment} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ShipmentTable;
