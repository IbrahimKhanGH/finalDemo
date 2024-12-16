// src/components/Components/Recommendations.jsx

import React from 'react';

const getRecommendations = (shipment) => {
  if (!shipment) return [];

  const recommendations = [];
  
  // For now, since all shipments are low risk/no excursion
  if (shipment.status?.onTime) {
    recommendations.push({
      priority: 'low',
      message: 'All shipments are on time.'
    });
  } else {
    recommendations.push({
      priority: 'medium',
      message: 'Shipment may be delayed - Check delivery schedule.'
    });
  }

  return recommendations;
};

const Recommendations = ({ shipment }) => {
  const recommendations = getRecommendations(shipment);

  return (
    <div className="flex z-0 flex-col w-full max-w-[685px] space-y-2">
      {/* Header */}
      <div className="text-lg font-bold text-[#6391FF]">
        AI Recommendations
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
              className="flex items-center gap-4 p-2 rounded-lg bg-neutral-100"
            >
              <div className={`flex-shrink-0 ${rec.priority === 'high' ? 'text-red-600' : rec.priority === 'medium' ? 'text-yellow-600' : 'text-green-600'}`}>
                {rec.priority === 'high' && (
                  <img 
                    src="/icons/exclamation-triangle.svg" 
                    alt="High Priority" 
                    className="w-5 h-5"
                  />
                )}
                {rec.priority === 'medium' && (
                  <img 
                    src="/icons/exclamation-circle.svg" 
                    alt="Medium Priority" 
                    className="w-5 h-5"
                  />
                )}
                {rec.priority === 'low' && (
                  <img 
                    src="/check.png" 
                    alt="Low Priority" 
                    className="w-5 h-5"
                  />
                )}
              </div>
              <div className="flex-1 flex items-center">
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
