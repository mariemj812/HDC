"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import './Button.css';

const Button = ({ children, variant = 'primary', to, href, onClick, icon: Icon, className = '' }) => {
  const baseClassName = `btn btn-${variant} ${className}`;
  
  const content = (
    <>
      {children}
      {Icon && <Icon size={20} className="btn-icon" />}
    </>
  );

  const motionProps = {
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 }
  };

  if (to) {
    return (
      <Link href={to} className="btn-wrapper">
        <motion.div className={baseClassName} {...motionProps}>
          {content}
        </motion.div>
      </Link>
    );
  }

  if (href) {
    return (
      <motion.a href={href} className={baseClassName} onClick={onClick} {...motionProps}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button className={baseClassName} onClick={onClick} {...motionProps}>
      {content}
    </motion.button>
  );
};

export default Button;
