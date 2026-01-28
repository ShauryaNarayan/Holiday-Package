
import './PackageTabs.css';

const PackageTabs = ({ activeTab, onTabChange }) => {
  return (
    <div className="package-tabs-container">
      <div className="package-tabs">
        <button 
          className={`pkg-tab ${activeTab === 'withFlights' ? 'active' : ''}`}
          onClick={() => onTabChange('withFlights')}
        >
          Package with Flights
        </button>
        
        <button 
          className={`pkg-tab ${activeTab === 'withoutFlights' ? 'active' : ''}`}
          onClick={() => onTabChange('withoutFlights')}
        >
          Package without Flights
        </button>
      </div>
    </div>
  );
};

export default PackageTabs;