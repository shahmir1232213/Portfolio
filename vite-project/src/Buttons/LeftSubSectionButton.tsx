import React from 'react'
import './LeftSubSectionButton.css'

function LeftSubSectionButton({ text, color }) {
  return (
    <button className={color ? "LeftSubSectionButton color" : "LeftSubSectionButton"}>
      {text}
    </button>
  );
}

export default LeftSubSectionButton