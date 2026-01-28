
import { 
  LayoutDashboard, 
  Filter, 
  FileText, 
  Star, 
  Ticket, 
  Calculator, 
  Briefcase, 
  Headphones, 
  Settings, 
  Database, 
  Users, 
  Box, 
  UserCheck, 
  Handshake, 
  Truck, 
  ChevronDown, 
  ChevronRight 
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      {/* Brand Logo */}
      <div className="brand-section">
        <h1 className="brand-text">gogaga</h1>
      </div>

      <div className="sidebar-scroll-content">
        
        {/* --- SECTION 1: MENU --- */}
        <div className="menu-group">
          <p className="menu-label">MENU</p>
          <ul className="menu-list">
            <li className="menu-item">
              <div className="menu-link">
                <LayoutDashboard size={18} />
                <span>Dashboard</span>
              </div>
            </li>
            
            {/* Active Item: Leads */}
            <li className="menu-item active">
              <div className="menu-link">
                <Filter size={18} />
                <span>Leads</span>
              </div>
              <div className="menu-extras">
                 <span className="badge">30434</span>
                 <ChevronDown size={14} />
              </div>
            </li>

            <li className="menu-item">
              <div className="menu-link">
                <FileText size={18} />
                <span>Itineraries</span>
              </div>
              <ChevronRight size={14} className="arrow-icon" />
            </li>

            <li className="menu-item">
              <div className="menu-link">
                <Star size={18} />
                <span>Google Reviews</span>
              </div>
            </li>

            <li className="menu-item">
              <div className="menu-link">
                <Ticket size={18} />
                <span>Vouchers</span>
              </div>
              <ChevronRight size={14} className="arrow-icon" />
            </li>

            <li className="menu-item">
              <div className="menu-link">
                <Calculator size={18} />
                <span>Accounts</span>
              </div>
              <ChevronRight size={14} className="arrow-icon" />
            </li>

            <li className="menu-item">
              <div className="menu-link">
                <Briefcase size={18} />
                <span>Reports</span>
              </div>
              <ChevronRight size={14} className="arrow-icon" />
            </li>

            <li className="menu-item">
              <div className="menu-link">
                <Headphones size={18} />
                <span>Customer Support</span>
              </div>
            </li>
          </ul>
        </div>

        {/* --- SECTION 2: USER CONTROL --- */}
        <div className="menu-group">
          <p className="menu-label">USER CONTROL</p>
          <ul className="menu-list">
            <li className="menu-item">
              <div className="menu-link">
                <Settings size={18} />
                <span>User Settings</span>
              </div>
              <ChevronRight size={14} className="arrow-icon" />
            </li>
            <li className="menu-item">
              <div className="menu-link">
                <Database size={18} />
                <span>Masters Settings</span>
              </div>
              <ChevronRight size={14} className="arrow-icon" />
            </li>
            <li className="menu-item">
              <div className="menu-link">
                <Users size={18} />
                <span>HRM</span>
              </div>
              <ChevronRight size={14} className="arrow-icon" />
            </li>
            <li className="menu-item">
              <div className="menu-link">
                <Box size={18} />
                <span>Assets Management</span>
              </div>
              <ChevronRight size={14} className="arrow-icon" />
            </li>
          </ul>
        </div>

        {/* --- SECTION 3: PARTICIPANTS --- */}
        <div className="menu-group">
          <p className="menu-label">PARTICIPANTS</p>
          <ul className="menu-list">
            <li className="menu-item">
              <div className="menu-link">
                <UserCheck size={18} />
                <span>Itinerary Customers</span>
              </div>
            </li>
            <li className="menu-item">
              <div className="menu-link">
                <Handshake size={18} />
                <span>Partners</span>
              </div>
            </li>
            <li className="menu-item">
              <div className="menu-link">
                <Truck size={18} />
                <span>Suppliers</span>
              </div>
              <ChevronRight size={14} className="arrow-icon" />
            </li>
          </ul>
        </div>

        {/* --- SECTION 4: MISCELLANEOUS --- */}
        <div className="menu-group">
           <p className="menu-label">MISCELLANEOUS</p>
        </div>

      </div>
    </aside>
  );
};

export default Sidebar;