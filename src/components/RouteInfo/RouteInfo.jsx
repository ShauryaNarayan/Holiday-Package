import './RouteInfo.css';

const RouteInfo = () => {
  return (
    <div className="route-info">
      {/* From */}
      <div className="route-group">
        <p className="route-label">From</p>
        <p className="route-value">Rajiv Gandhi International Airport (HYD), Hyderabad, India</p>
      </div>

      {/* Date */}
      <div className="route-group">
        <p className="route-label">Departure Date</p>
        <p className="route-value">Tue, Mar 12, 2025</p>
      </div>

      <div className="route-arrow">→</div>

      {/* To */}
      <div className="route-group">
        <p className="route-label">To</p>
        <p className="route-value">Mopa Airport India (GOX), Goa, India</p>
      </div>

      {/* Return Date */}
      <div className="route-group text-right">
        <p className="route-label">Return Date</p>
        <p className="route-value">Sun, Mar 17, 2025</p>
      </div>
    </div>
  );
};

export default RouteInfo;