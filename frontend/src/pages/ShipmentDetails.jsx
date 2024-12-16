// frontend/src/pages/ShipmentDetails.jsx
import { useQuery } from '@tanstack/react-query';
import { useParams, Link } from 'react-router-dom';
import { tiveApi } from '../api/tiveApi';

function ShipmentDetails() {
    const { id } = useParams();
    
    const { data: shipment, isLoading, error } = useQuery({
        queryKey: ['shipment', id],
        queryFn: () => tiveApi.getShipmentDetails(id)
    });

    if (isLoading) return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
    if (error) return <div className="text-red-600 p-4">Error: {error.message}</div>;

    return (
        <div className="container mx-auto px-4 py-8">
            <Link to="/" className="text-blue-600 hover:text-blue-800 mb-4 inline-block">
                ← Back to Shipments
            </Link>
            
            <h1 className="text-3xl font-bold mb-6">Shipment Details: {shipment.publicShipmentId}</h1>
            
            {/* Associated Devices Section */}
            <section className="bg-white p-6 rounded-lg shadow mb-6">
                <h2 className="text-xl font-semibold mb-4">Associated Devices</h2>
                <div className="grid gap-4">
                    {shipment.deviceIds && shipment.deviceIds.length > 0 ? (
                        shipment.deviceIds.map(deviceId => (
                            <div key={deviceId} className="flex items-center justify-between p-4 border rounded-lg">
                                <span className="font-medium">Device ID: {deviceId}</span>
                                <Link 
                                    to={`/devices/${deviceId}`}
                                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
                                >
                                    View Live Status
                                </Link>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-500">No devices associated with this shipment</p>
                    )}
                </div>
            </section>

            {/* Integrate Additional Sections as Needed */}
            <ShipmentOverview shipment={shipment} />
            <ShipmentMap shipment={shipment} />
            <Recommendations shipment={shipment} />
            <ChainOfCustody timeline={shipment.timeline} />
        </div>
    );
}

export default ShipmentDetails;