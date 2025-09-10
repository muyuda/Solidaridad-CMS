import React from 'react';

const IndonesiaMap: React.FC = () => {
    // Bounding box for Indonesia to set the initial view of the OpenStreetMap embed.
    const bbox = '95.0,-11.0,141.0,6.0';

    return (
        <div className="relative w-full h-full">
             <iframe
                width="100%"
                height="100%"
                frameBorder="0"
                scrolling="no"
                marginHeight={0}
                marginWidth={0}
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik`}
                style={{
                  border: 'none',
                  // This filter creates a sleek "silver map mode" effect as requested.
                  filter: 'grayscale(100%) contrast(1.2) brightness(1.1)'
                }}
                title="Interactive map of Indonesia"
             />
        </div>
    );
};

export default IndonesiaMap;
