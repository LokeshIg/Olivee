import React, { useRef, useState } from 'react';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import './Contact.css';
import { FaEnvelope, FaMapMarkedAlt, FaPhoneAlt } from 'react-icons/fa';
import emailjs from 'emailjs-com';
import Footer from './Footer';

function Contact() {
  const form = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      'service_vsyqwcu',
      'template_ljb7r1c',
      form.current,
      'SKHHLQAqk00arzlBg'
    ).then(() => {
      setStatus("✅ Message sent successfully!");
      form.current.reset();
    }).catch((err) => {
      setStatus("❌ Failed to send the message.");
    });
  };

  return (
    <>
      <Navbar />

      <section className="contact-section">

        {/* Main container */}
        <div className="contact-main">

          {/* LEFT - FORM */}
          <div className="contact-form">
            <h2>Send Us a Message</h2>
            <p className="contact-subtext">
              Have a question or need support? 
              Fill the form below and our team will respond shortly.
            </p>

            <form ref={form} onSubmit={sendEmail}>

              <div className="form-group">
                <input type="text" name="name" required />
                <label>Your Name:</label>
              </div>

              <div className="form-group">
                <input type="email" name="email" required />
                <label>Your Email:</label>
              </div>

              <div className="form-group">
                <input type="tel" name="phone" required pattern="[0-9]{10}" />
                <label>Your Phone Number:</label>
              </div>

              <div className="form-group">
                <textarea name="query" rows={5} required></textarea>
                <label>Your Query:</label>
              </div>

              <button type="submit" className="btn-send">Send Message</button>

              {status && <p className="status-message">{status}</p>}
            </form>
          </div>

          {/* RIGHT - INFO PANEL */}
          <div className="contact-info">
            <h3>Contact Information</h3>

            <div className="info-box">
              <FaPhoneAlt className="info-icon" />
              <div>
                <h4>Phone</h4>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="info-box">
              <FaEnvelope className="info-icon" />
              <div>
                <h4>Email</h4>
                <p>support@olivefashion.com</p>
              </div>
            </div>

            <div className="info-box">
              <FaMapMarkedAlt className="info-icon" />
              <div>
                <h4>Store Address</h4>
                <p>OLIVE Fashion Store, Chennai, Tamil Nadu</p>
              </div>
            </div>

            <h3>Business Hours</h3>
            <p>Monday – Saturday</p>
            <p>10:00 AM – 6:00 PM</p>

            <h3>Follow Us</h3>
            <p>Instagram | Facebook | Twitter</p>
          </div>
        </div>

      </section>

      <Footer />
    </>
  );
}

export default Contact;
