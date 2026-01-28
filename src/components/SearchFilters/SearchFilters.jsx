import { useState } from 'react';
import { Search } from 'lucide-react';
import './SearchFilters.css';

const SearchFilters = () => {
  // Local state for toggling options
  const [addLunch, setAddLunch] = useState(true);
  const [addDinner, setAddDinner] = useState(false);

  return (
    <div className="search-filters-container">
      
      {/* --- TOP ROW: Inputs --- */}
      <div className="search-top-row">
        
        <div className="filter-input-group">
          <label className="filter-label">Destination</label>
          <input 
            type="text" 
            className="filter-input" 
            placeholder="City" 
            defaultValue="City" 
          />
        </div>

        <div className="filter-input-group">
          <label className="filter-label">Trip start date</label>
          <input 
            type="text" 
            className="filter-input" 
            defaultValue="Tue, Mar 12" 
          />
        </div>

        <div className="filter-input-group">
          <label className="filter-label">No.of Passengers</label>
          <input 
            type="text" 
            className="filter-input" 
            defaultValue="2 Adults, 2 Children" 
          />
        </div>

        <button className="search-btn">
          <Search size={20} />
        </button>
      </div>

      {/* --- BOTTOM ROW: Options --- */}
      <div className="search-bottom-row">
        
        {/* Hotel Standard */}
        <div className="hotel-standard-group">
           <span className="filter-label-inline">Hotel Standard</span>
           <div className="star-buttons">
              <button className="star-btn">3★</button>
              <button className="star-btn">4★</button>
              <button className="star-btn active">5★</button>
           </div>
        </div>

        {/* Add-ons (Clickable) */}
        <div className="addons-group">
           {/* Lunch Toggle */}
           <label className="checkbox-label" onClick={() => setAddLunch(!addLunch)}>
              <input 
                type="checkbox" 
                checked={addLunch} 
                onChange={() => {}} // Controlled by parent onClick
              /> 
              <span>Add Lunch</span>
           </label>
           
           {/* Dinner Toggle */}
           <label className="checkbox-label" onClick={() => setAddDinner(!addDinner)}>
              <input 
                type="checkbox" 
                checked={addDinner} 
                onChange={() => {}} 
              /> 
              <span>Add Dinner</span>
           </label>
           
           <span className="info-icon">ⓘ</span>
        </div>

      </div>
    </div>
  );
};

export default SearchFilters;