import React, { useEffect } from 'react';
import useWindowResize from "@/hooks/useWindowResize";
import useDailyTheme from "@/hooks/useDailyTheme";
import HTMLTag from "@/components/HTMLTag/HTMLTag";
import "./HeroSection.css";
import Logo from '@/assets/logo.svg?react'

function HeroSection() {
  const width = useWindowResize(window.innerWidth);
  const theme = useDailyTheme();

  return (
    <div 
      className="hero__container"
      style={{ backgroundImage: `url("${theme.image}")` }}
    >
      <div className="hero">
        <div className="hero__text">
          <HTMLTag name="h1" className="hero-title">
            <h1 className="hero-title">
              Hello,<br/>
              My name is <strong>Macé Kevin</strong>
            </h1>
          </HTMLTag>
          <br/>
          <HTMLTag name="p">
            <p>
              Computer science students learning about <strong>systems, hardware architecture </strong>
              & <strong>robotics</strong> enthusiast
            </p>
          </HTMLTag>
        </div>
        {
          width <= 1185 ? "" :
          <div className="hero__logo-container">
            <div className="hero__logo">
              <Logo />
            </div>
            <div className="inside-spin">
              <div className="inside-arc inside-arc-left"></div>
              <div className="inside-arc inside-arc-right"></div>

              <div className="inside-ball inside-ball-left__start">
                <div></div>
              </div>
              <div className="inside-ball inside-ball-left__end">
                <div></div>
              </div>
              <div className="inside-ball inside-ball-right__start">
                <div></div>
              </div>
              <div className="inside-ball inside-ball-right__end">
                <div></div>
              </div>
            </div>
            <div className="outside-spin">
              <div className="outside-arc"></div>

              <div className="outside-ball outside-ball__start">
                <div></div>
              </div>
              <div className="outside-ball outside-ball__end">
                <div></div>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  );
}

export default HeroSection;
