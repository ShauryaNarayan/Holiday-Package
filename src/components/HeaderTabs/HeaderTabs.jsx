
import './HeaderTabs.css';

// Now accepts props from App.jsx
const HeaderTabs = ({ activeTab, onTabChange }) => {
  return (
    <div className="header-tabs">
      <button 
        className={`tab-pill ${activeTab === 'indian' ? 'active' : ''}`}
        onClick={() => onTabChange('indian')}
      >
        Indian Holidays
      </button>
      
      <button 
        className={`tab-pill ${activeTab === 'international' ? 'active' : ''}`}
        onClick={() => onTabChange('international')}
      >
        International Holidays
      </button>
    </div>
  );
};

export default HeaderTabs;