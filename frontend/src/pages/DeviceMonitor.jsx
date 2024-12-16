// frontend/src/pages/DeviceMonitor.jsx
import { useQuery } from '@tanstack/react-query';
import { useParams, Link } from 'react-router-dom';
import { tiveApi } from '../api/tiveApi';

function DeviceMonitor() {
    const { id } = useParams();
    
    const { data: deviceStatus, isLoading, error } = useQuery({
        queryKey: ['deviceStatus', id],
        queryFn: () => tiveApi.getDeviceStatus(id),
        refetchInterval: 30000, // Polls every 30 seconds
    });

    if (isLoading) return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
    if (error) return <div className="text-red-600 p-4">Error: {error.message}</div>;

    return (
        <div className="container mx-auto px-4 py-8">
            <Link to="/" className="text-blue-600 hover:text-blue-800 mb-4 inline-block">
                ← Back to Shipments
            </Link>
            
            <h1 className="text-3xl font-bold mb-6">Device Status: {id}</h1>

            {deviceStatus && (
                <div className="grid gap-6">
                    {/* Basic Status Information */}
                    <section className="bg-white p-6 rounded-lg shadow">
                        <h2 className="text-xl font-semibold mb-4">Current Status</h2>
                        <div className="grid gap-4">
                            {/* Temperature */}
                            {deviceStatus.temperature && (
                                <div className="p-4 bg-blue-50 rounded-lg">
                                    <p className="text-lg font-medium">Temperature</p>
                                    <p className="text-2xl">{deviceStatus.temperature}°C</p>
                                </div>
                            )}

                            {/* Battery */}
                            {deviceStatus.batteryLevel && (
                                <div className="p-4 bg-green-50 rounded-lg">
                                    <p className="text-lg font-medium">Battery Level</p>
                                    <p className="text-2xl">{deviceStatus.batteryLevel}%</p>
                                </div>
                            )}

                            {/* Location */}
                            {deviceStatus.location && (
                                <div className="p-4 bg-purple-50 rounded-lg">
                                    <p className="text-lg font-medium">Last Location</p>
                                    <p>Lat: {deviceStatus.location.latitude}</p>
                                    <p>Long: {deviceStatus.location.longitude}</p>
                                    <p className="text-sm text-gray-600">
                                        Updated: {new Date(deviceStatus.location.timestamp).toLocaleString()}
                                    </p>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Raw Data (Expandable) */}
                    <details className="bg-gray-50 p-4 rounded-lg">
                        <summary className="cursor-pointer text-gray-700 font-medium">
                            View Raw Data
                        </summary>
                        <pre className="mt-2 p-4 bg-gray-100 rounded overflow-auto text-sm">
                            {JSON.stringify(deviceStatus, null, 2)}
                        </pre>
                    </details>
                </div>
            )}
        </div>
    );
}

export default DeviceMonitor;