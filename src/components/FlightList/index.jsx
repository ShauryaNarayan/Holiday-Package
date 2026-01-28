import { useState } from 'react';
import FlightCard from './FlightCard'; // Import Child from the same folder
import { DEPARTURE_FLIGHTS, RETURN_FLIGHTS } from '../../constants';

const FlightList = () => {
  // State to track which flight ID is currently selected in each column
  const [selectedDepId, setSelectedDepId] = useState('dep-2'); // Default selection
  const [selectedRetId, setSelectedRetId] = useState('ret-2'); // Default selection

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
      
      {/* Column 1: Outbound */}
      <div>
        <h3 style={{ fontSize: '12px', color: '#666', marginBottom: '10px', textTransform: 'uppercase', fontWeight: 'bold' }}>
           Outbound: Hyderabad(HYD)
        </h3>
        {DEPARTURE_FLIGHTS.map((flight) => (
          <FlightCard 
            key={flight.id} 
            data={flight} 
            // Check if this card matches the selected ID
            isSelected={selectedDepId === flight.id} 
            // Function to run when clicked
            onSelect={() => setSelectedDepId(flight.id)}
          />
        ))}
      </div>

      {/* Column 2: Return */}
      <div>
        <h3 style={{ fontSize: '12px', color: '#666', marginBottom: '10px', textTransform: 'uppercase', fontWeight: 'bold' }}>
           Return: Goa(GOX)
        </h3>
        {RETURN_FLIGHTS.map((flight) => (
          <FlightCard 
            key={flight.id} 
            data={flight} 
            isSelected={selectedRetId === flight.id}
            onSelect={() => setSelectedRetId(flight.id)}
          />
        ))}
      </div>

    </div>
  );
};

export default FlightList;