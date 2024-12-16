// src/components/Components/Recommendations.jsx

import React from 'react';

// Helper function to determine shipment status
const determineShipmentStatus = (shipment) => {
  if (shipment.isCompleted) return 'Completed';
  if (shipment.isDeparted) return 'Departed';
  if (shipment.isStarted) return 'Started';
  return 'Not Started';
};

const getRecommendations = (shipment) => {
  if (!shipment) return [];

  const recommendations = [];
  const status = determineShipmentStatus(shipment);

  // Example Recommendations Based on Status
  if (status === 'Started') {
    recommendations.push({
      priority: 'high',
      message: 'Immediate attention required - Shipment has started.'
    });
  }

  if (status === 'Departed') {
    recommendations.push({
      priority: 'medium',
      message: 'Monitor closely - Shipment has departed.'
    });
  }

  if (status === 'Not Started') {
    recommendations.push({
      priority: 'medium',
      message: 'Shipment is not started - Consider initiating.'
    });
  }

  // Hardcoded Recommendation for Demonstration
  recommendations.push({
    priority: 'low',
    message: 'All shipments are on time.'
  });

  return recommendations;
};

const Recommendations = ({ shipment }) => {
  const recommendations = getRecommendations(shipment);

  return (
    <div className="flex z-0 flex-col w-full max-w-[685px] space-y-6">
      {/* Header */}
      <div className="text-lg font-bold text-blue-400">
        Recommendations
      </div>

      {/* Content */}
      <div className="flex flex-col space-y-4">
        {!recommendations.length ? (
          <div className="text-xs text-neutral-600">
            No active recommendations
          </div>
        ) : (
          recommendations.map((rec, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-4 rounded-lg bg-neutral-100"
            >
              <div className={`flex-shrink-0 ${rec.priority === 'high' ? 'text-red-600' : rec.priority === 'medium' ? 'text-yellow-600' : 'text-green-600'}`}>
                {rec.priority === 'high' && '🔥'}
                {rec.priority === 'medium' && '⚠️'}
                {rec.priority === 'low' && '✅'}
              </div>
              <div className="flex-1">
                <p className="text-xs text-neutral-600">
                  {rec.message}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Bottom Border */}
      <div className="h-px bg-neutral-600/50 w-full" />
    </div>
  );
};

export default Recommendations;
