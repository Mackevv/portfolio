import React from 'react';
import HTMLTag from "@/components/HTMLTag/HTMLTag";
import Icon from "@/components/Icon";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <HTMLTag name="footer">
        <div className="footer-email">
          <a href="#contact" className="link">
            <Icon name="share" size={18} /> By email
          </a>
        </div>
        <div className="footer-legal">
          2022 &copy; Website designed and built by Kevin Macé
        </div>
        <div className="footer-social-media">
          <a href="https://instagram.com/ma.ckev?igsh=MTNuM2F5N3ViNTA5Ng==" className="link" target="_blank" rel="noreferrer">
            <Icon name="instagram" size={20} />
          </a>
          <a href="https://github.com/Mackevv" className="link" target="_blank" rel="noreferrer">
            <Icon name="github" size={20} />
          </a>
          <a href="https://www.linkedin.com/in/kevin-mac%C3%A9-494303453/" className="link" target="_blank" rel="noreferrer">
            <Icon name="linkedin" size={20} />
          </a>
        </div>
        <div className="footer-credits">
          Background images credit <a href="https://x.com/cha_hanare" className="link">@cha_hanare</a>
        </div>
      </HTMLTag>
    </footer>
  );
}

export default Footer;
