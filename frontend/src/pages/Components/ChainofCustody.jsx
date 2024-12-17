// src/components/Components/ChainOfCustody.jsx

import React, { useState } from 'react';
import { PlusIcon, ChevronDownIcon } from '@heroicons/react/24/outline';

// Move getTimeAgo outside of components so it can be used by both
const getTimeAgo = (timestamp) => {
  const now = new Date();
  const eventTime = new Date(timestamp);
  const diffInMinutes = Math.floor((now - eventTime) / (1000 * 60));
  
  const hours = Math.floor(diffInMinutes / 60);
  const minutes = diffInMinutes % 60;
  
  return `${hours.toString().padStart(2, '0')}hr ${minutes.toString().padStart(2, '0')}m ago`;
};

// TimelineEvent Component
const TimelineEvent = ({ event, isFirst }) => {
  const formattedDate = new Date(event.timestamp).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZoneName: 'short'
  });
  
  const timeAgo = getTimeAgo(event.timestamp);

  const cleanDescription = event.description.replace(/^(Location update: |Departed from |Arrived at )/, '');

  const getEventColor = (type) => {
    switch (type) {
      case 'AI Rec':
        return 'bg-[#6391FF]';
      case 'Alert':
        return 'bg-[#E01C1C]';
      default:
        return 'bg-neutral-600';
    }
  };

  return (
    <div className="w-full">
      <div className={`flex items-center ${isFirst ? 'mt-2' : ''}`}>
        <div className="w-[140px] flex-shrink-0">
          <span className="block text-xs font-semibold text-neutral-800 whitespace-nowrap">{formattedDate}</span>
          <span className="block text-xs text-neutral-600">{timeAgo}</span>
        </div>

        <div className="w-[100px] flex-shrink-0 mx-7">
          <div className={`px-6 py-1.5 text-xs text-center text-white rounded-xl ${getEventColor(event.type)}`}>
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

// Activity type options
const ACTIVITY_TYPES = [
  'All Activities',
  'Location Updates',
  'Temperature Alerts',
  'Battery Updates',
  'System Notifications'
];

// ChainOfCustody Component
const ChainOfCustody = ({ shipment, timeline = [] }) => {
  const [selectedType, setSelectedType] = useState('All Activities');
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);
  const [customNotes, setCustomNotes] = useState([]);
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [showAiSummary, setShowAiSummary] = useState(false);

  // Helper function to calculate distance - define this first
  const calculateDistance = (point1, point2) => {
    if (!point1 || !point2) return 0;
    // Simple distance calculation - replace with more accurate method if needed
    const R = 3959; // Earth's radius in miles
    const lat1 = point1.latitude * Math.PI / 180;
    const lat2 = point2.latitude * Math.PI / 180;
    const lon1 = point1.longitude * Math.PI / 180;
    const lon2 = point2.longitude * Math.PI / 180;
    
    const dLat = lat2 - lat1;
    const dLon = lon2 - lon1;
    
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1) * Math.cos(lat2) * 
              Math.sin(dLon/2) * Math.sin(dLon/2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  // Then use it in generateDynamicEvents
  const generateDynamicEvents = () => {
    const events = [];

    // Origin event
    if (shipment?.origin) {
      events.push({
        timestamp: shipment.shippedDateTime,
        type: 'Origin',
        description: `Departed from ${shipment.origin.address.locality}, ${shipment.origin.address.state}`,
        id: 'origin'
      });
    }

    // Current location event - using current time
    if (shipment?.currentLocation && shipment?.destination) {
      const distanceToDestination = calculateDistance(
        shipment.currentLocation.coordinates,
        shipment.destination.coordinates
      );
      
      events.push({
        timestamp: new Date().toISOString(), // Use current time
        type: 'Location',
        description: `Currently ${Math.round(distanceToDestination)} miles from destination`,
        id: 'location'
      });
    }

    // AI Recommendation based on status
    if (shipment?.status) {
      events.push({
        timestamp: new Date().toISOString(),
        type: 'AI Rec',
        description: shipment.status.onTime 
          ? 'Shipment on schedule - ETA matches prediction'
          : 'Shipment may be delayed - monitoring conditions',
        id: 'ai-rec'
      });
    }

    return events;
  };

  const handleAddNote = () => {
    if (!noteText.trim()) return;
    
    const newNote = {
      timestamp: new Date().toISOString(),
      type: 'Note',
      description: noteText,
      id: `temp-${Date.now()}`
    };
    setCustomNotes(prev => [newNote, ...prev]);
    setNoteText('');
    setShowNoteModal(false);
  };

  // Filter events based on selected type
  const filteredEvents = [...customNotes, ...generateDynamicEvents(), ...timeline]
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)) // Sort newest to oldest
    .filter(event => {
      if (selectedType === 'All Activities') return true;
      return event.type === selectedType.replace(' Updates', '').replace(' Alerts', '');
    });

  const generateAiSummary = () => {
    const events = filteredEvents;
    const totalEvents = events.length;
    const lastLocation = events.find(e => e.type === 'Location')?.description;
    const hasAlerts = events.some(e => e.type === 'Alert');
    const isOnTime = events.some(e => e.type === 'AI Rec' && e.description.includes('on schedule'));
    
    return {
      eventCount: totalEvents,
      timeframe: events.length > 0 ? getTimeAgo(events[events.length - 1].timestamp) : 'N/A',
      currentStatus: lastLocation || 'Location unknown',
      riskLevel: hasAlerts ? 'High' : isOnTime ? 'Low' : 'Medium',
      recommendation: isOnTime 
        ? 'Shipment is progressing as expected. Continue monitoring.'
        : hasAlerts 
        ? 'Immediate attention required. Check alerts for details.'
        : 'Regular monitoring recommended.',
    };
  };

  return (
    <div className="flex flex-col rounded-none max-w-[685px]">
      {/* Header Section */}
      <div className="flex flex-wrap gap-5 justify-between w-full max-md:max-w-full">
        <div className="flex flex-col">
          <div className="text-lg font-bold text-blue-400 max-md:mr-1.5 mb-3">
            Activity feed
          </div>
          
          {/* Activity Type Selector */}
          <div className="relative">
            <button
              onClick={() => setShowTypeDropdown(!showTypeDropdown)}
              className="flex items-center justify-between px-3 w-full text-xs text-white rounded-xl bg-neutral-600 h-[29px]"
            >
              <span>{selectedType}</span>
              <img
                src="/down.png"
                alt=""
                className="w-[13px] h-[13px] object-contain"
              />
            </button>

            {showTypeDropdown && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-neutral-200 rounded-xl shadow-lg">
                {[
                  'All Activities',
                  'Location Updates',
                  'Origin',
                  'AI Rec',
                  'Alert',
                  'Note'
                ].map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      setSelectedType(type);
                      setShowTypeDropdown(false);
                    }}
                    className="w-full px-3 py-2 text-xs text-left hover:bg-neutral-100"
                  >
                    {type}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 self-end mt-7 text-xs text-black">
          <button 
            onClick={() => setShowAiSummary(true)}
            className="px-3.5 py-2.5 rounded-xl bg-neutral-100 flex items-center justify-center"
            tabIndex="0"
          >
            <span className="leading-none">AI summary</span>
          </button>
          <button 
            onClick={() => setShowNoteModal(true)}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-neutral-100"
            tabIndex="0"
          >
            <span className="leading-none">Add note</span>
            <img
              src="/plus.png"
              alt=""
              className="w-3.5 h-3.5 object-contain"
            />
          </button>
        </div>
      </div>

      {/* Note Modal */}
      {showNoteModal && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[1000]">
            <div className="bg-white rounded-xl p-4 w-[300px] relative z-[1001]">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-sm font-bold">Add Note</h3>
                <button
                  onClick={() => {
                    setShowNoteModal(false);
                    setNoteText('');
                  }}
                  className="text-neutral-400 hover:text-neutral-600"
                >
                  ✕
                </button>
              </div>

              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                className="w-full h-20 p-2 text-sm border border-neutral-300 rounded-lg mb-3"
                placeholder="Enter your note here..."
              />
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => {
                    setShowNoteModal(false);
                    setNoteText('');
                  }}
                  className="px-3 py-1.5 text-xs rounded-lg bg-neutral-100"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddNote}
                  className="px-3 py-1.5 text-xs text-white rounded-lg bg-blue-500"
                >
                  Add Note
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* AI Summary Modal */}
      {showAiSummary && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[1000]">
          <div className="bg-white rounded-xl p-6 w-[400px] relative z-[1001]">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <img
                  src="/brain.png"
                  alt=""
                  className="w-5 h-5 object-contain"
                />
                <h3 className="text-lg font-bold text-[#6391FF]">AI Summary</h3>
              </div>
              <button
                onClick={() => setShowAiSummary(false)}
                className="text-neutral-400 hover:text-neutral-600"
              >
                ✕
              </button>
            </div>

            {/* Summary Content */}
            {(() => {
              const summary = generateAiSummary();
              return (
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-sm font-medium mb-2">Quick Overview</div>
                    <div className="text-xs text-neutral-600">
                      Analyzed {summary.eventCount} events over the past {summary.timeframe}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-neutral-600">Current Status:</span>
                      <span className="text-sm font-medium">{summary.currentStatus}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-neutral-600">Risk Level:</span>
                      <span className={`text-sm font-medium ${
                        summary.riskLevel === 'High' ? 'text-red-500' :
                        summary.riskLevel === 'Medium' ? 'text-yellow-500' :
                        'text-green-500'
                      }`}>
                        {summary.riskLevel}
                      </span>
                    </div>
                  </div>

                  <div className="bg-neutral-50 p-4 rounded-lg">
                    <div className="text-sm font-medium mb-2">AI Recommendation</div>
                    <div className="text-sm text-neutral-600">
                      {summary.recommendation}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      <div className="mt-3 w-full border border-solid border-neutral-600 border-opacity-50 min-h-[1px] max-md:max-w-full" />

      {/* Timeline Events */}
      <div className="flex flex-col w-full mt-4">
        {filteredEvents.map((event, index) => (
          <TimelineEvent 
            key={event.id || `${event.timestamp}-${index}`}
            event={event}
            isFirst={index === 0}
          />
        ))}
      </div>
    </div>
  );
};

export default ChainOfCustody;
