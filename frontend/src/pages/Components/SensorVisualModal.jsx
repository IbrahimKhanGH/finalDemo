import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const SensorVisualModal = ({ isOpen, onClose, sensorData, onRefresh }) => {
  if (!isOpen || !sensorData) return null;

  const formatDateTime = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  // Helper function to determine status colors
  const getStatusColor = (value, type) => {
    switch (type) {
      case 'temperature':
        return value > 30 ? 'text-red-600' : value < 10 ? 'text-blue-600' : 'text-green-600';
      case 'humidity':
        return value > 70 ? 'text-red-600' : value < 30 ? 'text-yellow-600' : 'text-green-600';
      case 'battery':
        return value > 70 ? 'text-green-600' : value > 30 ? 'text-yellow-600' : 'text-red-600';
      default:
        return 'text-neutral-600';
    }
  };

  // Sample data for charts (replace with real historical data when available)
  const chartData = {
    labels: ['6h ago', '5h ago', '4h ago', '3h ago', '2h ago', '1h ago', 'Now'],
    datasets: [
      {
        label: 'Temperature (°C)',
        data: [sensorData.temperature - 1, sensorData.temperature - 0.5, sensorData.temperature + 0.2, 
               sensorData.temperature - 0.3, sensorData.temperature + 0.1, sensorData.temperature - 0.2, 
               sensorData.temperature],
        borderColor: '#6391FF',
        tension: 0.4
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: false
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999]">
      <div className="bg-white p-8 rounded-lg max-w-5xl w-[90%] shadow-xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h3 className="text-xl font-bold text-[#6391FF] mb-2">Detailed Sensor Report</h3>
            <div className="bg-neutral-50 px-4 py-2 rounded-lg">
              <span className="text-sm text-neutral-600">Device ID:</span>
              <span className="text-base font-mono font-medium ml-2">{sensorData.deviceId}</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-neutral-50 px-6 py-3 rounded-lg flex items-center gap-4">
              <div>
                <span className="text-sm text-neutral-600 block">Last Updated:</span>
                <span className="text-sm font-medium">{formatDateTime(sensorData.lastUpdatedAt)}</span>
              </div>
              <button 
                onClick={onRefresh}
                className="px-4 py-2 rounded-lg bg-[#6391FF] hover:bg-[#5070DD] text-white transition-colors duration-200 flex items-center gap-2"
              >
                <img src="/refresh.png" alt="Refresh" className="w-4 h-4" />
                <span>Refresh Data</span>
              </button>
            </div>
            <button 
              onClick={onClose}
              className="text-neutral-600 hover:text-neutral-800"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="max-h-[75vh] overflow-y-auto">
          {/* Current Metrics Cards */}
          <div className="grid grid-cols-3 gap-6 mb-8">
            {/* Temperature Card */}
            <div className="bg-neutral-50 p-6 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <img src="/temp.png" alt="Temperature" className="w-5 h-5" />
                  <span className="text-sm font-medium">Temperature</span>
                </div>
              </div>
              <div className={`text-3xl font-bold ${getStatusColor(sensorData.temperature, 'temperature')}`}>
                {sensorData.temperature || 'N/A'}°C
              </div>
              <div className="text-xs text-neutral-500 mt-2">
                Normal range: 10°C - 30°C
              </div>
              <div className={`text-sm mt-2 ${getStatusColor(sensorData.temperature, 'temperature')}`}>
                {sensorData.temperature > 30 ? 'High temperature alert' : 
                 sensorData.temperature < 10 ? 'Low temperature alert' : 
                 'Temperature normal'}
              </div>
            </div>

            {/* Humidity Card */}
            <div className="bg-neutral-50 p-6 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <img src="/humidity.png" alt="Humidity" className="w-5 h-5" />
                  <span className="text-sm font-medium">Humidity</span>
                </div>
              </div>
              <div className={`text-3xl font-bold ${getStatusColor(sensorData.humidity, 'humidity')}`}>
                {sensorData.humidity || 'N/A'}%
              </div>
              <div className="text-xs text-neutral-500 mt-2">
                Normal range: 30% - 70%
              </div>
              <div className={`text-sm mt-2 ${getStatusColor(sensorData.humidity, 'humidity')}`}>
                {sensorData.humidity > 70 ? 'High humidity alert' : 
                 sensorData.humidity < 30 ? 'Low humidity alert' : 
                 'Humidity normal'}
              </div>
            </div>

            {/* Battery Card */}
            <div className="bg-neutral-50 p-6 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <img src="/battery.png" alt="Battery" className="w-5 h-5" />
                  <span className="text-sm font-medium">Battery</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-12 h-6 border-2 border-neutral-400 rounded-sm relative">
                  <div 
                    className={`absolute left-0 top-0 bottom-0 ${
                      sensorData.batteryLevel > 60 ? 'bg-green-500' :
                      sensorData.batteryLevel > 20 ? 'bg-yellow-500' :
                      'bg-red-500'
                    }`}
                    style={{ width: `${sensorData.batteryLevel}%` }}
                  />
                </div>
                <span className={`text-3xl font-bold ${getStatusColor(sensorData.batteryLevel, 'battery')}`}>
                  {sensorData.batteryLevel || 'N/A'}%
                </span>
              </div>
              <div className="text-xs text-neutral-500 mt-2">
                {sensorData.batteryLevel > 70 ? 'Good battery level' : 
                 sensorData.batteryLevel > 30 ? 'Moderate battery level' : 
                 'Low battery alert'}
              </div>
              <div className="text-sm text-neutral-600 mt-2">
                {sensorData.estimatedBatteryLife ? (
                  <>
                    Estimated life: {Math.round(sensorData.estimatedBatteryLife / 60)} hours
                    <span className="text-xs text-neutral-500 ml-1">
                      ({sensorData.estimatedBatteryLife} minutes)
                    </span>
                  </>
                ) : (
                  <span className="text-neutral-500">Battery life estimate unavailable</span>
                )}
              </div>
            </div>
          </div>

          {/* Chart */}
          <div className="bg-neutral-50 p-6 rounded-lg">
            <h4 className="text-sm font-bold mb-4">Temperature Trend</h4>
            <div className="h-80">
              <Line data={chartData} options={chartOptions} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SensorVisualModal; 