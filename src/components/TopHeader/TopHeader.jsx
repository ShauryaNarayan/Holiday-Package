
import { Bell, Grip, Heart, ChevronDown } from 'lucide-react';
import './TopHeader.css';

const TopHeader = () => {
  return (
    <div className="top-header">
      
      {/* Notification Icons */}
      <div className="header-icons">
        <button className="icon-btn">
          <Grip size={20} color="#6b7280" />
        </button>
        
        <button className="icon-btn">
          <Heart size={20} color="#6b7280" />
          <span className="icon-badge">1</span>
        </button>

        <button className="icon-btn">
          <Bell size={20} color="#6b7280" />
          <span className="icon-badge red">15</span>
        </button>
      </div>

      {/* User Profile */}
      <div className="user-profile-top">
        <img 
          src="https://i.pravatar.cc/150?img=11" 
          alt="User" 
          className="profile-avatar" 
        />
        <span className="profile-name">Girish Kumar</span>
        <ChevronDown size={16} color="#6b7280" />
      </div>

    </div>
  );
};

export default TopHeader;