"use client";

import React from 'react';
import { motion } from 'framer-motion';
import './Badge.css';

const Badge = ({ icon: Icon, text, delay = 0, className = '' }) => {
  return (
    <motion.div 
      className={`badge glass ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      {Icon && <Icon size={16} className="badge-icon text-secondary" />}
      <span>{text}</span>
    </motion.div>
  );
};

export default Badge;
