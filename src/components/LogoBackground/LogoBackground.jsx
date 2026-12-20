import React from "react";
import useDailyTheme from "@/hooks/useDailyTheme";
import "./LogoBackground.css";

function LogoBackground() {
  const theme = useDailyTheme();

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         viewBox="0 0 190.06 400">

      <g fill="none" stroke-miterlimit="10" stroke="#fff">

        <path d="M181.63,50.66V12A11.51,11.51,0,0,0,170.12.5H131.79a11.53,11.53,0,0,0-8.06,3.29L99.12,27.91a11.5,11.5,0,0,1-16.11,0L58.4,3.79A11.51,11.51,0,0,0,50.34.5H12A11.51,11.51,0,0,0,.5,12V50.66A11.5,11.5,0,0,0,4,58.88l75.57,74.06a11.53,11.53,0,0,0,8.06,3.29h7a11.53,11.53,0,0,0,8.06-3.29l75.57-74.06A11.5,11.5,0,0,0,181.63,50.66Z"/>

        <path d="M11.23,110.22A6.28,6.28,0,0,0,.5,114.66v60.92a6.28,6.28,0,0,0,6.29,6.29H67.71a6.28,6.28,0,0,0,4.44-10.73Z"/>

        <path d="M171.2,110.47l-60.92,60.92a6.29,6.29,0,0,0,4.45,10.73h60.92a6.29,6.29,0,0,0,6.28-6.29V114.91A6.28,6.28,0,0,0,171.2,110.47Z"/>

      </g>

      <g fill="none"
         stroke="${theme.color}"
         stroke-miterlimit="10">

        <path d="M189.26,70V31.32A11.52,11.52,0,0,0,177.74,19.8H139.42a11.5,11.5,0,0,0-8.06,3.29L106.75,47.21a11.51,11.51,0,0,1-16.12,0L66,23.09A11.5,11.5,0,0,0,58,19.8H19.64A11.52,11.52,0,0,0,8.12,31.32V70a11.53,11.53,0,0,0,3.46,8.23l75.57,74.05a11.5,11.5,0,0,0,8.06,3.29h7a11.5,11.5,0,0,0,8.06-3.29L185.8,78.19A11.53,11.53,0,0,0,189.26,70Z"/>

        <path d="M18.85,129.52A6.29,6.29,0,0,0,8.12,134v60.92a6.29,6.29,0,0,0,6.29,6.28H75.33a6.29,6.29,0,0,0,4.45-10.73Z"/>

        <path d="M178.83,129.77l-60.92,60.92a6.28,6.28,0,0,0,4.44,10.73h60.92a6.29,6.29,0,0,0,6.29-6.29V134.21A6.28,6.28,0,0,0,178.83,129.77Z"/>

      </g>
    </svg>
  `;

  const backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

  return (
    <div className="logo-background">
      <div
        className="logo-background__left"
        style={{ backgroundImage }}
      />

      <div
        className="logo-background__right"
        style={{ backgroundImage }}
      />
    </div>
  );
}

export default LogoBackground;

