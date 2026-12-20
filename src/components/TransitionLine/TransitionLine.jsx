import React, { useEffect, useState } from 'react';
import useDailyTheme from "@/hooks/useDailyTheme";

import "./TransitionLine.css";

function TransitionLine({ flip }) {
  const theme = useDailyTheme();

  return (
    <div className="transition-line__container">
      <div className={`transition-line__wrapper ${flip ? "flip" : ""}`}>
        <div className="left-ball"></div>
        <svg id="transition-line" fill="none" viewBox="-1 0 502 140" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 0V70H500V140" stroke={theme.color} strokeWidth="2"/> :
        </svg>
        <div className="right-ball"></div>
      </div>
    </div>
  );
}

export default TransitionLine;
