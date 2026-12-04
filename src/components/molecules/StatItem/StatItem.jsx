import React from 'react';
import './StatItem.css';

const StatItem = ({ icon: Icon, value, label, color = 'var(--primary-blue)' }) => {
  return (
    <div className="stat-item">
      {Icon && (
        <div className="stat-icon-wrap" style={{ background: `${color}15`, border: `1.5px solid ${color}30` }}>
          <Icon size={22} color={color} strokeWidth={2} />
        </div>
      )}
      <div>
        <span className="stat-number" style={{ color }}>{value}</span>
        <span className="stat-label">{label}</span>
      </div>
    </div>
  );
};

export default StatItem;
