import { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar/Sidebar';
import TopHeader from './components/TopHeader/TopHeader'; // <--- Import New Component
import HeaderTabs from './components/HeaderTabs/HeaderTabs';
import PackageTabs from './components/PackageTabs/PackageTabs';
import SearchFilters from './components/SearchFilters/SearchFilters';
import RouteInfo from './components/RouteInfo/RouteInfo';
import FareSummary from './components/FareSummary/FareSummary';
import FlightList from './components/FlightList';

// --- Loader Component ---
const DevelopmentLoader = () => (
  <div style={{ 
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', 
    height: '400px', backgroundColor: '#fff', borderRadius: '12px', border: '1px dashed #ccc', 
    marginTop: '20px', color: '#888'
  }}>
    <div className="spinner" style={{
      width: '40px', height: '40px', border: '4px solid #f3f3f3', borderTop: '4px solid #000', 
      borderRadius: '50%', animation: 'spin 1s linear infinite', marginBottom: '15px'
    }}></div>
    <h3>Development in Progress</h3>
    <p style={{ fontSize: '14px' }}>This section is coming soon.</p>
    <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
  </div>
);

function App() {
  const [holidayType, setHolidayType] = useState('indian');
  const [packageType, setPackageType] = useState('withFlights');

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">

        {/* 1. TOP HEADER (Profile & Icons) */}
        <TopHeader />

        {/* 2. Navigation Tabs */}
        <HeaderTabs 
          activeTab={holidayType} 
          onTabChange={setHolidayType} 
        />

        {holidayType === 'international' ? (
          <DevelopmentLoader />
        ) : (
          <>
            <PackageTabs 
              activeTab={packageType} 
              onTabChange={setPackageType} 
            />

            {packageType === 'withoutFlights' ? (
              <DevelopmentLoader />
            ) : (
              <>
                <SearchFilters />
                <RouteInfo />
                <FareSummary />
                <FlightList />
              </>
            )}
          </>
        )}

      </main>
    </div>
  );
}

export default App;