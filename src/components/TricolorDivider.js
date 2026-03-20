import React from 'react';
import './TricolorDivider.css';

function TricolorDivider() {
  return (
    <div className="tricolor-divider">
      <div className="tc-band tc-saffron-band" />
      <div className="tc-band tc-white-band" />
      <div className="tc-band tc-green-band" />
    </div>
  );
}

export default TricolorDivider;
