import React, { useState, useEffect, useRef } from 'react';
import emailjs from "@emailjs/browser";
import validator from "@/utils/validator";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import HTMLTag from "@/components/HTMLTag/HTMLTag";
import Icon from "@/components/Icon";
import Button from "@/components/Button/Button";
import "./ContactSection.css";

function ContactSection() {
  const formRef = useRef();

  const serviceId = import.meta.env.VITE_SERVICE_ID,
    templateId = import.meta.env.VITE_TEMPLATE_ID,
    publicKey = import.meta.env.VITE_PUBLIC_KEY;

  const [contact, setContact] = useState({
    name: "",
    email: "",
    message: ""
  });

  const initialErrors = {};
  const [errors, setErrors] = useState(initialErrors);
  const [disabled, setDisabled] = useState(false);

  const sendEmail = () => {
    const btn = document.querySelector('.contact__form button');
    btn.textContent = "Sending...";

    emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
      .then((result) => {
        alert("Your email has been successfully sent!")

        setContact({
          name: "",
          email: "",
          message: ""
        });

        setDisabled(true);
        btn.textContent = "Sent";
      }, (error) => {
        alert('An error occurred')
        btn.textContent = "Send";
      });
  }

  const handleChange = (e) => {
    e.persist()
    setContact(values => ({...values, [e.target.name]: e.target.value}));
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors(validator.contactForm(contact));
  }

  useEffect(() => {
    if (errors !== initialErrors && Object.keys(errors).length === 0) {
      sendEmail();
    }
  }, [errors]);


  return (
    <div id="contact" className="contact">
      <div>
        <SectionTitle className="contact__title">Contact me</SectionTitle>
        <div className="contact__social-media--container">
          <HTMLTag name="div" className="social-media">
            <ul className="contact__social-media">
              <li className="instagram">
                <a href="https://instagram.com/ma.ckev?igsh=MTNuM2F5N3ViNTA5Ng==" className="link" target="_blank" rel="noreferrer">
                  <Icon name="instagram" size={30}/>
                  <svg width="0" height="0">
                    <defs>
                      <radialGradient id="instagram-gradient" r="150%" cx="30%" cy="107%">
                        <stop stopColor="#fdf497" offset="0" />
                        <stop stopColor="#fdf497" offset="0.05" />
                        <stop stopColor="#fd5949" offset="0.45" />
                        <stop stopColor="#d6249f" offset="0.6" />
                        <stop stopColor="#285AEB" offset="0.9" />
                      </radialGradient>
                    </defs>
                  </svg>
                </a>
              </li>
              <li className="github">
                <a href="https://github.com/Mackevv" className="link" target="_blank" rel="noreferrer">
                  <Icon name="github" size={30}/>
                </a>
              </li>
              <li className="linkedin">
                <a href="https://www.linkedin.com/in/kevin-mac%C3%A9-494303453/" className="link" target="_blank" rel="noreferrer">
                  <Icon name="linkedin" size={30} />
                </a>
              </li>
            </ul>
          </HTMLTag>
        </div>
      </div>
      <div className="contact__form">
        <HTMLTag name="form">
          <form ref={formRef} onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="name">Name</label>
              {errors.name && <div className="form-errors">{errors.name}</div>}
              <input type="text"
                     name="name"
                     placeholder="John Doe"
                     required
                     value={contact.name}
                     onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label htmlFor="email">Email</label>
              {errors.email && <div className="form-errors">{errors.email}</div>}
              <input
                type="email"
                name="email"
                placeholder="john@doe.com"
                required
                value={contact.email}
                onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label htmlFor="message">Message</label>
              {errors.message && <div className="form-errors">{errors.message}</div>}
              <textarea
                name="message"
                placeholder="Hello! I'm contacting you because..."
                required
                value={contact.message}
                onChange={handleChange}
              />
            </div>
            <Button btnType="submit" btnStyle="primary" disabled={disabled}>
              Send <Icon name="arrow" size={14} />
            </Button>
          </form>
        </HTMLTag>
      </div>
    </div>
  );
}

export default ContactSection;
