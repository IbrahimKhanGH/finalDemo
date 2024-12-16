// src/components/Components/ChainOfCustody.jsx

import React from 'react';
import { PlusIcon } from '@heroicons/react/24/outline';

// TimelineEvent Component
const TimelineEvent = ({ event, isFirst }) => {
  const formattedDate = new Date(event.timestamp).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZoneName: 'short'
  });
  
  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const eventTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - eventTime) / (1000 * 60));
    
    const hours = Math.floor(diffInMinutes / 60);
    const minutes = diffInMinutes % 60;
    
    return `${hours.toString().padStart(2, '0')}hr ${minutes.toString().padStart(2, '0')}m ago`;
  };

  const cleanDescription = event.description.replace(/^(Location update: |Departed from |Arrived at )/, '');

  const timeAgo = getTimeAgo(event.timestamp);

  return (
    <div className="w-full">
      <div className={`flex items-center ${isFirst ? 'mt-2' : ''}`}>
        <div className="w-[140px] flex-shrink-0">
          <span className="block text-xs font-semibold text-neutral-800 whitespace-nowrap">{formattedDate}</span>
          <span className="block text-xs text-neutral-600">{timeAgo}</span>
        </div>

        <div className="w-[100px] flex-shrink-0 mx-7">
          <div className="px-6 py-1.5 text-xs text-center text-white bg-neutral-600 rounded-xl">
            {event.type}
          </div>
        </div>

        <div className="flex-1 text-xs self-center">
          {cleanDescription}
        </div>
      </div>
      
      <div className="h-px bg-neutral-600/50 my-2 w-full" />
    </div>
  );
};

// ChainOfCustody Component
const ChainOfCustody = ({ timeline = [] }) => {
  if (!timeline || !Array.isArray(timeline) || timeline.length === 0) {
    return (
      <div className="flex flex-col w-full max-w-[685px] space-y-4">
        <div className="text-lg font-bold text-[#6391FF]">Live Chain of Custody</div>
        <div className="flex items-center justify-center h-32">
          <p className="text-sm text-neutral-600">No timeline data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full max-w-[685px] space-y-1">
      {/* Header */}
      <div className="text-lg font-bold text-[#6391FF]">
        Live Chain of Custody
      </div>
      
      {/* Add Update Button */}
      <div className="w-28">
        <button className="flex items-center gap-2 px-2.5 py-2 text-xs bg-neutral-100 rounded-xl w-full mb-3">
          <PlusIcon className="w-3.5 h-3.5" />
          <span>Add update</span>
        </button>
      </div>

      {/* Main Divider with consistent spacing */}
      <div className="h-px bg-neutral-600/50 w-full my-2" />
      
      {/* Timeline Events */}
      <div className="flex flex-col w-full">
        {timeline.map((event, index) => (
          <TimelineEvent 
            key={`${event.timestamp}-${index}`}
            event={event}
            isFirst={index === 0}
          />
        ))}
      </div>
    </div>
  );
};

export default ChainOfCustody;
