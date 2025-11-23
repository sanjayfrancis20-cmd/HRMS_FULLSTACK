import React from 'react';

const AnimatedCard = ({ title, subtitle, children, right }) => {
  return (
    <section className="card">
      <div className="card-header">
        <div>
          <div className="card-title">{title}</div>
          {subtitle && <div className="card-subtitle">{subtitle}</div>}
        </div>
        {right && <div>{right}</div>}
      </div>
      {children}
    </section>
  );
};

export default AnimatedCard;
