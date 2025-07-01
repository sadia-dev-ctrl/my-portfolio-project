import React, { useState } from "react";
import axios from "axios";
import { BsInfoCircleFill } from "react-icons/bs";
import PageHeaderContent from "../../components/pageHeaderContent";
import { Animate } from "react-simple-animate";
import './styles.scss';

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", description: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/api/contact", formData);
      console.log(response.data);
      setStatus("✅ Message sent successfully!");
      setFormData({ name: "", email: "", description: "" });  // clear form
    } catch (error) {
      console.error("❌ Submit failed:", error);
      setStatus("❌ Failed to send message.");
    }
  };

  return (
    <section id="contact" className="contact">
      <PageHeaderContent headerText="My Contact" icon={<BsInfoCircleFill size={40} />} />
      <div className="contact__content">
        <Animate play duration={1} delay={0} start={{ transform: "translateX(-200px)" }} end={{ transform: "translateX(0px)" }}>
          <h3 className="contact__content__header-text">Let's Talk</h3>
        </Animate>
        <Animate play duration={1} delay={0} start={{ transform: "translateX(200px)" }} end={{ transform: "translateX(0px)" }}>
          <form onSubmit={handleSubmit} className="contact__content__form">
            <div className="contact__content__form__controlswrapper">
              <div>
                <input required type="text" name="name" value={formData.name} onChange={handleChange} className="inputName" />
                <label htmlFor="name" className="nameLabel">Name</label>
              </div>
              <div>
                <input required type="email" name="email" value={formData.email} onChange={handleChange} className="inputEmail" />
                <label htmlFor="email" className="emailLabel">Email</label>
              </div>
              <div>
                <textarea required name="description" value={formData.description} onChange={handleChange} className="inputDescription" rows={5} />
                <label htmlFor="description" className="descriptionLabel">Description</label>
              </div>
            </div>
            <button type="submit">Submit</button>
            {status && <p style={{ marginTop: "10px", fontWeight: "600", color: "var(--yellow-theme-sub-text-color)" }}>{status}</p>}
          </form>
        </Animate>
      </div>
    </section>
  );
}
