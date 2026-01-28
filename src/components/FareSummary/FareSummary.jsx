import './FareSummary.css';

const FareSummary = () => {
  return (
    <div className="fare-summary">
      {/* Left: Departure & Return Prices */}
      <div className="fare-section">
        <div>
          <p className="fare-label">Departure - Air India</p>
          <div className="flex items-center gap-4">
             <span className="fare-time">11:30 → 18:55</span>
             <span className="fare-price">₹105,300.00</span>
          </div>
        </div>

        <div style={{ width: '1px', height: '30px', background: '#ffffff30', margin: '0 20px' }}></div>

        <div>
          <p className="fare-label">Return - Air India</p>
          <div className="flex items-center gap-4">
             <span className="fare-time">00:50 → 01:55</span>
             <span className="fare-price">₹105,300.00</span>
          </div>
        </div>
      </div>

      {/* Right: Total */}
      <div>
        <p className="total-label">for 2 adult, 2 children</p>
        <div className="flex items-center gap-2">
            <span style={{ fontSize: '14px', opacity: 0.8 }}>Total Round fare</span>
            <span className="total-price">₹210,600.00</span>
        </div>
      </div>
    </div>
  );
};

export default FareSummary;