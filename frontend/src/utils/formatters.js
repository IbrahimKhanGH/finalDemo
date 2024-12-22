export const formatters = {
    temperature: {
        format: (value) => value ? `${Number(value).toFixed(1)}°C` : 'N/A',
        range: {
            min: 10,
            max: 30,
            getStatus: (value) => {
                if (!value) return 'Unknown';
                value = Number(value);
                if (value < 10) return 'Low temperature alert';
                if (value > 30) return 'High temperature alert';
                return 'Normal';
            }
        }
    },
    humidity: {
        format: (value) => value ? `${Math.round(value)}%` : 'N/A',
        range: {
            min: 30,
            max: 70,
            getStatus: (value) => {
                if (!value) return 'Unknown';
                value = Number(value);
                if (value < 30) return 'Low humidity alert';
                if (value > 70) return 'High humidity alert';
                return 'Normal';
            }
        }
    }
}; 