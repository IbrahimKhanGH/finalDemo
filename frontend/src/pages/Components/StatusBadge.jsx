import React from 'react';

const StatusBadge = ({ text, color, type, size = 'normal' }) => {
  // Handle battery type specifically
  if (type === 'battery') {
    const batteryLevel = parseInt(text) || 0;
    let batteryColor;
    if (batteryLevel >= 70) batteryColor = 'green';
    else if (batteryLevel >= 30) batteryColor = 'yellow';
    else batteryColor = 'red';
    
    const colorClasses = {
      green: 'bg-green-100 border-green-600 text-green-600',
      yellow: 'bg-yellow-100 border-yellow-600 text-yellow-600',
      red: 'bg-red-100 border-red-600 text-red-600'
    };

    return (
      <div className={`flex items-center justify-center ${size === 'small' ? 'w-[45px] h-[20px]' : 'w-[65px] h-[25px]'} px-2 rounded-xl border border-solid ${colorClasses[batteryColor]}`}>
        <span className={`${size === 'small' ? 'text-[8px]' : 'text-[9px]'}`}>
          {`${batteryLevel}%`}
        </span>
      </div>
    );
  }

  // For other types (risk levels, delivery status)
  const colorClasses = {
    red: 'bg-red-100 border-red-600 text-red-600',
    yellow: 'bg-yellow-100 border-yellow-600 text-yellow-600',
    green: 'bg-green-100 border-green-600 text-green-600',
    default: 'bg-neutral-100 border-neutral-600 text-neutral-600'
  };

  return (
    <div className={`flex items-center justify-center ${size === 'small' ? 'w-[45px] h-[20px]' : 'w-[65px] h-[25px]'} px-2 rounded-xl border border-solid ${colorClasses[color] || colorClasses.default}`}>
      <span className={`${size === 'small' ? 'text-[8px]' : 'text-[9px]'} whitespace-nowrap`}>
        {text}
      </span>
    </div>
  );
};

export default StatusBadge; 