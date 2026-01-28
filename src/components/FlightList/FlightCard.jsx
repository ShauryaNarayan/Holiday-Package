import { Briefcase, Info } from 'lucide-react';
import './FlightCard.css';

// Component receives props: data, isSelected (boolean), onSelect (function)
const FlightCard = ({ data, isSelected, onSelect }) => {
  return (
    <div
      className={`flight-card ${isSelected ? 'selected' : ''}`}
      onClick={onSelect} // Triggers selection when user clicks anywhere on the card
    >

      {/* Header */}
      <div className="fc-header">
        <div className="airline-logo"></div> 
        <div>
          <p className="airline-name">{data.airline}</p>
          <p className="flight-num">{data.flightNum}</p>
        </div>
      </div>

      {/* Route Time */}
      <div className="fc-route">
        <div className="time-group">
          <p className="time-big">{data.depTime}</p>
          <p className="city-code">HYD</p>
        </div>

        <div className="duration-group">
          <p className="duration-text">{data.duration}</p>
          <div className="duration-line"></div>
          {data.stopInfo && <p className="stop-info">{data.stopInfo}</p>}
        </div>

        <div className="time-group">
          <p className="time-big">{data.arrTime}</p>
          <p className="city-code">GOI</p>
        </div>
      </div>

      {/* Pricing & Checkbox Selection */}
      <div className="fc-pricing">
         <div style={{ display: 'flex', alignItems: 'center', gap: '8px'}}>
            {/* Checkbox is 'readOnly' because the parent div handles the click */}
            <input 
              type="checkbox" 
              checked={isSelected} 
              readOnly 
              style={{ width: '16px', height: '16px', accentColor: '#0052cc', cursor: 'pointer' }}
            />
            <span className="price-tag">₹ {data.price}</span>
         </div>
         {/* Badge */}
         <span className="fc-badge">{data.tags[0]}</span>
      </div>

      {/* Footer */}
      <div className="fc-footer">
        <span className="footer-link"><Briefcase size={12}/> Hand Baggage</span>
        <span className="footer-link"><Info size={12}/> Refundable</span>
      </div>

    </div>
  );
};

export default FlightCard;